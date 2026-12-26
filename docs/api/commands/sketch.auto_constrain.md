# `sketch.auto_constrain`

Auto Constrain: adds the relations the geometry has within the tolerances (joined ends, points on curves, tangents, horizontal and vertical, parallel, perpendicular, equal, concentric, symmetric, the origin and axes), then driving dimensions with the current values for what is left free.

A command of [Auto Constrain of a sketch](../topics/auto-constrain-of-a-sketch.md). Run as `{"cmd": "sketch.auto_constrain", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `angle_tolerance` | number | ° |  | no | How far from level, square or parallel a direction may be (degrees, less than 45; 0.5 when left out) |
| `dimensions` | boolean | ° | `true` | no | Phase 2: dimensions for the degrees of freedom left |
| `entities` | array of string |  |  | no | The curves and points to constrain (c3, p4); the whole sketch when left out |
| `length_tolerance` | number | mm |  | no | How far apart two places may be and still count as one, and how far a point may move (mm; 0.01 when left out) |
| `relations` | boolean |  | `true` | no | Phase 1: the relations the geometry has |

## Example

```json
{
  "cmd": "sketch.auto_constrain",
  "sketch": "F1"
}
```

```json
{
  "cmd": "sketch.auto_constrain",
  "dimensions": false,
  "entities": [
    "c3",
    "c4"
  ],
  "length_tolerance": 0.05,
  "sketch": "F1"
}
```

## Result

the editing commands' fields, added (by type), relations, joined, dof, summary.

Notes: the editing commands' fields, and `added` (how many of each constraint and dimension type, `{"coincident": 4, "horizontal": 2, "length": 2}`), `relations` (constraints added plus ends joined), `joined` (curve ends that became one point), `dof` (the sketch's degrees of freedom afterwards) and `summary` (`"8 constraints, 4 dimensions; the sketch is fully constrained"`, or `"…; 4 degrees of freedom left"`)

## Refusals and errors

- Refused: `relations` and `dimensions` both false ("sketch.auto_constrain needs relations, dimensions or both"), a length tolerance not greater than zero, an angle tolerance not between zero and 45 degrees.

## In the reference

`sketch.auto_constrain` makes a sketch that exists (an imported DXF, a sketch drawn without inference, one whose constraints were deleted) fully constrained in one edit: first the relations its geometry already has, then driving dimensions for the degrees of freedom still free. One undo step, `Auto Constrain <sketch>`.

```json
{"cmd": "sketch.auto_constrain", "sketch": "F1"}
{"cmd": "sketch.auto_constrain", "sketch": "F1", "entities": ["c3", "c4", "c5"], "dimensions": false, "length_tolerance": 0.05}
```

Refused: `relations` and `dimensions` both false ("sketch.auto_constrain needs relations, dimensions or both"), a length tolerance not greater than zero, an angle tolerance not between zero and 45 degrees.

## Also described in

- [Auto Constrain of a sketch](../topics/auto-constrain-of-a-sketch.md)
