# `drafting_snap_settings`

Sets a drawing's snaps in one undo step: whether the running object snaps are on and which run, object snap tracking, polar tracking and its increment angle, ortho, and snapping to the grid with its spacing. They hold in the drawing's model space and its sheets' paper spaces, for clicks in the view and the drafting_snap query. Fields left out keep theirs.

A command of [2D drafting › Snaps and tracking › `drafting_snap_settings`](../topics/2d-drafting.md#drafting_snap_settings). Run as `{"cmd": "drafting_snap_settings", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `grid` | array of number |  |  | no | The grid's spacing along x and y, in the space's unit |
| `grid_snap` | boolean |  |  | no | Snap to the grid where nothing else holds |
| `object_snaps` | boolean |  |  | no | The running object snaps are on |
| `ortho` | boolean |  |  | no | Ortho: points held to the axes through the base point |
| `polar` | boolean |  |  | no | Polar tracking from the base point |
| `polar_angle` | number | rad |  | no | The polar increment angle, radians |
| `running` | array of one of `endpoint`, `midpoint`, `center`, `node`, `quadrant`, `intersection`, `apparent_intersection`, `extension`, `insertion`, `perpendicular`, `tangent`, `nearest`, `parallel`, `origin` |  |  | no | The running object snaps |
| `tracking` | boolean |  |  | no | Object snap tracking: points acquired by resting on them send horizontal and vertical paths |

## Example

```json
{
  "cmd": "drafting_snap_settings",
  "drawing": "D1",
  "polar_angle": 0.5235987755982988,
  "running": [
    "endpoint",
    "midpoint",
    "intersection"
  ]
}
```

## Result

drawing, snaps.

## Refusals and errors

- One undo step, `Change the snaps of Drawing1`; refused, with nothing changed, for a polar angle or a grid spacing out of range.

## In the reference

```json
{"cmd": "drafting_snap_settings", "drawing": "D1",
 "running": ["endpoint", "midpoint", "intersection"], "polar_angle": 0.5235987755982988}
```

- `drawing`: by id or name. Each field given replaces the drawing's: `object_snaps` (the running snaps on or off), `running` (the snap names above), `tracking`, `polar`, `polar_angle` (radians, above 0 and at most a turn), `ortho`, `grid_snap`, `grid` (`[x, y]`, above 0). Defaults: object snaps on with `endpoint`, `center`, `intersection`, `extension` and `origin`; a drawing saved with settings of its own keeps its running list; tracking and polar on at 90°; ortho and grid snap off; grid 10 by 10.
- The settings are the drawing's, saved with it (not written to DXF).
- One undo step, `Change the snaps of Drawing1`; refused, with nothing changed, for a polar angle or a grid spacing out of range.
- Answer: `drawing`, `snaps` (all the settings). The `drawing` query gives them too, as `drafting_snaps` (the defaults for a drawing without drafting).
