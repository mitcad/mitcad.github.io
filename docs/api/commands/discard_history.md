# `discard_history`

Discard History: the bodies a component's timeline leaves become bodies of one new base feature and the sketches, construction geometry and modeling features that made them are removed; what refers to the bodies follows them. Linked and library components are refused; BUILD parts and sheet metal bodies keep their features. With flatten, the bodies of the visible occurrences inside become the component's own and those occurrences go. One undo step; the discard_history query tells what it would do first.

A command of [Discard History](../topics/discard-history.md). Run as `{"cmd": "discard_history", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | no | The component by uid (C3) or name; empty or left out: the design's root |
| `flatten` | boolean |  | `false` | no | Also take in the bodies of every visible occurrence inside, placed as they are now |
| `one_body_per_component` | boolean |  | `false` | no | With flatten: each placed component's bodies as one body |

## Example

```json
{
  "cmd": "discard_history",
  "component": "Part"
}
```

```json
{
  "cmd": "discard_history",
  "flatten": true,
  "one_body_per_component": true
}
```

## Result

the plan carried out (counts, lost, left_alone).

the plan it carried out: the query's fields without `blocked`; one undo step `Discard History of <name>`

## Refusals and errors

- Linked and library components are refused; BUILD parts and sheet metal bodies keep their features.

## In the reference

```json
{"cmd": "discard_history", "component": "Bracket"}
{"cmd": "discard_history", "flatten": true, "one_body_per_component": true}
{"query": "discard_history", "component": "C3", "flatten": false}
→ {"component": "C3", "name": "Bracket", "features": 4, "sketches": 1, "construction": 2,
   "assembly_features": 0, "suppressed": 0, "after_marker": 0, "new_bodies": 6,
   "kept_bodies": 1, "components": 0, "occurrences": 0, "sheet_bodies": 0,
   "build_parts": 0, "kept_components": 0,
   "lost": "Removed: features (4), sketches (1) and construction planes, axes and points (2). Bodies without history: made now (6), kept as they are (1).",
   "left_alone": null, "blocked": null}
```

## Also described in

- [Discard History](../topics/discard-history.md)
- [Queries](../topics/queries.md)
- [Directions of a moved body](../topics/directions-of-a-moved-body.md)
- [Component links in copies and moves](../topics/component-links-in-copies-and-moves.md)
- [Simulation studies in copies and moves](../topics/simulation-studies-in-copies-and-moves.md)
