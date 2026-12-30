# `interference`

Finds bodies that pass through each other and their shared volume, per occurrence; with motion (a joint's range or a motion study): first contact, ranges, least clearance. Lists uncomputed pairs and accepted overlaps (grown: more than accepted); fitting threads are no interference (kind thread).

A query of [Interference](../topics/interference.md). Asked as `{"query": "interference", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  | `all` | no | (default all; each a body uid, every placement of the body, or `{"body", "occurrence"}`, the body where that occurrence path places it, by ids or names), or `name` (a kept interference check: its… |
| `min_volume` | value | mm³ | `1e-6` | no | (mm³, default 1e-6) |
| `threads` |  |  |  |  | (whether mating threads are recognised, [Interference of threaded joints](../topics/interference-of-threaded-joints.md); left out: as the kept check has it, else true) |
| `motion` |  |  |  |  | with its own fields (checked while the design moves: [Interference over a motion](../topics/interference-over-a-motion.md)) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "interference"
}
```

```json
{
  "motion": {
    "joint": "Hinge"
  },
  "query": "interference"
}
```

```json
{
  "clearance": 0.5,
  "motion": {
    "from": 0,
    "joint": "Rail",
    "to": "120 mm"
  },
  "query": "interference"
}
```

## Result

`bodies` (count of the placements checked), `pairs`: `a`, `b` (body uids), `names`, `volume`, and where a component places either body `occurrences` (the two paths by ids, `""` for a root body) and `occurrence_names` (the same by names), and unless `threads` is false `kind`, `excused_volume`, `remaining_volume` and, where there are any, `threads` and `diagnostics`; `accepted`, only when the design has [accepted overlaps](../topics/accepted-overlaps.md); `uncomputed` (the same fields without `volume`), only when there are [pairs whose overlap could not be computed](../topics/pairs-without-a-computed-overlap.md); `warning` (text for an agent) when there are such pairs, or when no `bodies` were given and the design's bodies make more than 1000 pairs

## In the reference

The `interference` query, a kept interference check and the `analysis_shape` request `interference` check each body where the design places it, as `measure` and `assembly_path` do: a body of a component is moved by its occurrence's transform (nested occurrences' translations and rotations, a flexed joint's position) before the pairs are checked, so moving an occurrence moves its bodies in the check. A component placed twice is two bodies to check, also against each other: two placements of one body can overlap, also in a design with a single body definition. Overlap volumes are integrated as [How volumes and areas are computed](../topics/physical-properties.md#how-volumes-and-areas-are-computed) says.

- **The whole design.** An `interference` query without `bodies` over more than 1000 pairs (about 45 bodies; about 100 bodies, 4950 pairs, took 159 s) answers with `warning`, which names the bodies and pairs checked and asks for `bodies` next time; the check itself is the same (`interference_warning`).

`analysis_shape` `interference` takes `a` and `b` as uids or `{"body", "occurrence"}` (a uid: its component's only placement) and gives their overlap in the design's coordinates, which the application draws as it is.

## Also described in

- [Long live queries as model jobs](../topics/long-live-queries-as-model-jobs.md)
- [Scripts](../topics/scripts.md)
- [Measure](../topics/measure.md)
- [Physical Properties › How volumes and areas are computed](../topics/physical-properties.md#how-volumes-and-areas-are-computed)
- [Analyses](../topics/analyses.md)
- [Section Analysis › The section query and the shapes](../topics/section-analysis.md#the-section-query-and-the-shapes)
- [Interference](../topics/interference.md)
- [Interference › Kept interference checks](../topics/interference.md#kept-interference-checks)
- [Interference of threaded joints](../topics/interference-of-threaded-joints.md)
- [Interference over a motion](../topics/interference-over-a-motion.md)
- [Accepted overlaps](../topics/accepted-overlaps.md)
- [Feature definitions › Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)
- [Feature definitions › Pattern increments, boundary and overrides](../topics/feature-definitions.md#pattern-increments-boundary-and-overrides)
- [Feature definitions › hole](../topics/feature-definitions.md#hole)
- [Assembly paths](../topics/assembly-paths.md)
- [Interference checks](../topics/interference-checks.md)
- [Interference checks › Interference at the design's places](../topics/interference-checks.md#interference-at-the-designs-places)
- [Interference checks › Interference checks kept as analyses](../topics/interference-checks.md#interference-checks-kept-as-analyses)
- [Pairs without a computed overlap](../topics/pairs-without-a-computed-overlap.md)
- [Component links in copies and moves](../topics/component-links-in-copies-and-moves.md)
