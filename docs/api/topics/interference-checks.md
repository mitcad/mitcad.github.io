# Interference checks

The `interference` query, an interference check kept in the document as an [analysis](../topics/analyses.md) and the `analysis_shape` request `interference` check bodies against each other for overlaps. Those names belong to the construction and measure topic (`construction-measure.md`); this section gives what they do in an assembly: where the bodies are placed, and the kept check.

## Interference where the design places the bodies

The `interference` query, a kept interference check and the `analysis_shape` request `interference` check each body where the design places it, as `measure` and `assembly_path` do: a body of a component is moved by its occurrence's transform (nested occurrences' translations and rotations, a flexed joint's position) before the pairs are checked, so moving an occurrence moves its bodies in the check. A component placed twice is two bodies to check, also against each other: two placements of one body can overlap, also in a design with a single body definition.

What the check takes:

- no `bodies`: every placement of every body at the marker, each where it is placed (a machined occurrence's pieces in place of the bodies they stand for);
- a body uid (`"F2.b0"`): every placement of that body; a body of a component placed nowhere is checked where it is made;
- `{"body": "F2.b0", "occurrence": "O1/O4"}`: that one placement (the path by ids or names, as `measure` takes it); an occurrence that does not place the body's component is refused, naming where it is placed.

A placement given twice (also once by its uid and once at an occurrence) is checked once by the query; a kept check refuses such a list (`the interference check lists a body more than once`). `bodies` in the answer counts the placements checked. Each pair keeps `a`, `b` (body uids), `names` and `volume`; where a component places either body it adds `occurrences` (the two paths from the root by ids, `""` for a root body) and `occurrence_names` (the same by names), which tell two placements of one body apart. A pair whose overlap could not be computed is not in `pairs`; the answer names it in `uncomputed` ([Pairs whose overlap could not be computed](../topics/pairs-whose-overlap-could-not-be-computed.md)). A design with only root bodies answers without `occurrences` and `occurrence_names`. The minimum volume counts as for any check, and a Cancel of the model job rejects it; where one rigid motion places every body checked (a design whose bodies are all in one placed component, or all in the root) the bodies are checked where they are made, without moved copies.

`analysis_shape` `interference` takes `a` and `b` as uids or `{"body", "occurrence"}` (a uid: its component's only placement) and gives their overlap in the design's coordinates, which the application draws as it is.

The application's Inspect › Interference sends each picked body with its occurrence, keeps it so in the check, shows each side of a pair with its occurrence's names, and draws each pair's overlap where the two placements meet.

## Interference checks kept as analyses

An interference check is the `interference` query's check kept as an [analysis](../topics/analyses.md), so that the same check runs again while the design changes: `"type": "interference"` (default names `Interference1`, `Interference2`, …) with `bodies`, the bodies checked against each other (each once: a plain body as its uid, a body picked at an occurrence as `{"body", "occurrence"}` by ids, as [Interference where the design places the bodies](../topics/interference-checks.md#interference-where-the-design-places-the-bodies) says). Without `bodies` (left out or empty) it checks every body at the timeline marker when it runs, so bodies added after it was kept are checked too. It changes no body and no feature. A design file whose check lists plain uids only reads as it is.

```json
{"type": "interference", "bodies": ["F2.b0", "F4.b0"]}
{"type": "interference", "bodies": [{"body": "F2.b0", "occurrence": "O1"}, {"body": "F2.b0", "occurrence": "O2"}]}
```

- **Not drawn.** It is not drawn in the view: `add_analysis` keeps it not shown and leaves the shown analysis shown; `edit_analysis` with `"visible": true` and `set_analysis_visible` showing it are refused in words (`an interference check is not shown in the view: open it to run it`); hiding it changes nothing. Its file form always has `"visible": false`; a file that leaves `visible` out loads it not shown, and a shown section after it stays shown.
- **Running it.** The `interference` query with `name` runs a kept check on its bodies and answers as for `bodies` given; with both `name` and `bodies` it is refused, as is a name that is no interference check.
- **Refused definitions.** Other fields of the definition, and a body listed twice, are refused in commands and in design files. `add_analysis` and `edit_analysis` refuse a body that is not there at the marker.
- **A body that is gone.** While a kept check's body is gone (deleted, or past the marker) the `analyses` query gives its `error` in words without the body's id (`one of its bodies is not in the design at the timeline marker: edit the check to choose its bodies again`, `2 of its bodies are not in the design at the timeline marker: …`), the query by its name is refused with the same words, and the check stays until it is edited or the body comes back (an undo). A body kept with its occurrence counts as gone, in the same words and in the same count, also while that occurrence does not place the body's component (the occurrence deleted, or placing another component).
- **Reparenting.** Moving an occurrence into another component (`reparent_occurrence`) rewrites the kept paths through it.

The application's Inspect › Interference ("Interference checks kept in the Analysis folder") keeps the check on OK and opens it from the Analysis folder to run it again.
