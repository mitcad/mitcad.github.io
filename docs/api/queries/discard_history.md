# `discard_history`

Tells what discard_history of a component or the design would remove, how much of that is suppressed or after the timeline marker, which bodies become base-feature bodies, what it leaves alone, and why it cannot run when that is so. Nothing changes.

A query of [Discard History](../topics/discard-history.md). Asked as `{"query": "discard_history", …}`.

## Fields

as the command's

## Example

```json
{
  "component": "C3",
  "flatten": false,
  "query": "discard_history"
}
```

## Result

`component`, `name`, `features`, `sketches`, `construction`, `assembly_features`, `suppressed`, `after_marker`, `new_bodies`, `kept_bodies`, `components`, `occurrences`, `sheet_bodies`, `build_parts`, `kept_components` (counts), `lost` (what goes, in words), `left_alone` (in words, or null), `blocked` (why the command cannot run, in words, or null); changes nothing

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
