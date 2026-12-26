# Interference

| Query | Fields | Result |
|---|---|---|
| `interference` | `bodies` (default all; each a body uid, every placement of the body, or `{"body", "occurrence"}`, the body where that occurrence path places it, by ids or names), or `name` (a kept interference check: its bodies, all when it has none), `min_volume` (mm³, default 1e-6), `threads` (whether mating threads are recognised, [Threaded joints in the interference check](../topics/threaded-joints-in-the-interference-check.md); left out: as the kept check has it, else true) | `bodies` (count of the placements checked), `pairs`: `a`, `b` (body uids), `names`, `volume`, and where a component places either body `occurrences` (the two paths by ids, `""` for a root body) and `occurrence_names` (the same by names), and unless `threads` is false `kind`, `excused_volume`, `remaining_volume` and, where there are any, `threads` and `diagnostics`; `uncomputed` (the same fields without `volume`), only when there are [pairs whose overlap could not be computed](../topics/pairs-whose-overlap-could-not-be-computed.md); `warning` (text for an agent) when there are such pairs, or when no `bodies` were given and the design's bodies make more than 1000 pairs |

The `interference` query, a kept interference check and the `analysis_shape` request `interference` check each body where the design places it, as `measure` and `assembly_path` do: a body of a component is moved by its occurrence's transform (nested occurrences' translations and rotations, a flexed joint's position) before the pairs are checked, so moving an occurrence moves its bodies in the check. A component placed twice is two bodies to check, also against each other: two placements of one body can overlap, also in a design with a single body definition. Overlap volumes are integrated as [How volumes and areas are computed](../topics/physical-properties.md#how-volumes-and-areas-are-computed) says.

What the check takes:

- no `bodies`: every placement of every body at the marker, each where it is placed (a machined occurrence's pieces in place of the bodies they stand for);
- a body uid (`"F2.b0"`): every placement of that body; a body of a component placed nowhere is checked where it is made;
- `{"body": "F2.b0", "occurrence": "O1/O4"}`: that one placement (the path by ids or names, as `measure` takes it); an occurrence that does not place the body's component is refused, naming where it is placed.

A placement given twice (also once by its uid and once at an occurrence) is checked once; a kept check refuses such a list ("lists a body more than once"). `bodies` in the answer counts the placements checked. Each pair keeps `a`, `b` (body uids), `names` and `volume`; where a component places either body it adds `occurrences` and `occurrence_names`, which tell two placements of one body apart; a design with only root bodies has neither. Where one rigid motion places every body checked (a design whose bodies are all in one placed component, or all in the root) the bodies are checked where they are made, without moved copies.

- **The whole design.** An `interference` query without `bodies` over more than 1000 pairs (about 45 bodies; about 100 bodies, 4950 pairs, took 159 s) answers with `warning`, which names the bodies and pairs checked and asks for `bodies` next time; the check itself is the same (`interference_warning`).
- **A model job.** It runs as a model job ([Long live queries as model jobs](../topics/long-live-queries-as-model-jobs.md)) and stops on the job's cancel before each pair and inside each pair's boolean. The application's Interference command (`inspect.interference`) runs its query as a model job too: the window draws meanwhile, the progress shows with its Cancel, and a cancel shows the inspection as canceled (also for Print Analysis' jobs), not as an error.

`analysis_shape` `interference` takes `a` and `b` as uids or `{"body", "occurrence"}` (a uid: its component's only placement) and gives their overlap in the design's coordinates, which the application draws as it is.

## Interference checks kept in the document

An interference check is the `interference` query's check kept as an [analysis](../topics/analyses.md), so that the same check runs again while the design changes: `"type": "interference"` (default names `Interference1`, `Interference2`, …) with `bodies`, the bodies checked against each other (uids, each once; a body picked at an occurrence as `{"body", "occurrence"}` by ids). Without `bodies` (left out or empty) it checks every body at the timeline marker when it runs, so bodies added after it was kept are checked too. `"threads": false` keeps it without the recognition of [mating threads](../topics/threaded-joints-in-the-interference-check.md); left out, as in the checks kept before it was there, they are recognised. It changes no body and no feature.

```json
{"type": "interference", "bodies": ["F2.b0", "F4.b0"]}
{"type": "interference", "bodies": [{"body": "F2.b0", "occurrence": "O1"}, {"body": "F2.b0", "occurrence": "O2"}]}
```

It is not drawn in the view: `add_analysis` keeps it not shown and leaves the shown analysis shown, `edit_analysis` with `"visible": true` and `set_analysis_visible` showing it are refused in words ("an interference check is not shown in the view: open it to run it"), hiding it changes nothing. Its file form always has `"visible": false`; a file that leaves `visible` out loads it not shown, and a shown section after it stays shown. A body picked at an occurrence is stored as `{"body", "occurrence"}` (ids), a plain body as its uid.

The `interference` query with `name` runs a kept check on its bodies and answers as for `bodies` given; with both `name` and `bodies` it is refused, as is a name that is no interference check. Other fields of the definition, and a body listed twice, are refused in commands and in design files. `add_analysis` and `edit_analysis` refuse a body that is not there at the marker. While a kept check's body is gone (deleted, or past the marker) the `analyses` query gives its `error` in words without the body's id ("one of its bodies is not in the design at the timeline marker: edit the check to choose its bodies again", "2 of its bodies …"), the query by its name is refused with the same words, and the check stays until it is edited or the body comes back (an undo). A body kept with its occurrence counts as gone, with the same words and in the same count, while that occurrence no longer places the body's component (deleted, or placing another component since). Moving an occurrence into another component (`reparent_occurrence`) takes the paths through it along.

The application's Inspect › Interference ("Interference checks kept in the Analysis folder") sends each picked body with its occurrence, keeps the check on OK, opens it from the Analysis folder to run it again, shows each side of a pair with its occurrence's names, and draws each pair's overlap where the two placements meet.
