# `drafting_snap`

Gives where a click at a point lands in a drawing's model space or a sheet's paper space: the object snap (endpoint, intersection, …) or the guide (polar, ortho, tracking, grid) that holds it, with the hint the view shows, from the entities near the point and the running command's base point.

A query of [2D drafting › Snaps and tracking › `drafting_snap`](../topics/2d-drafting.md#drafting_snap). Asked as `{"query": "drafting_snap", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "aperture": 2.5,
  "at": [
    70.4,
    100.4
  ],
  "drawing": "D1",
  "query": "drafting_snap",
  "sheet": 0,
  "time": 12.75
}
```

## In the reference

```json
{"query": "drafting_snap", "drawing": "D1", "sheet": 0, "at": [70.4, 100.4],
 "aperture": 2.5, "time": 12.75}
```

- `drawing`; `sheet` (from 0): that sheet's paper space, left out the model space; `at`: the pointer in the space's unit; `aperture`: how far an object snap reaches, in the space's unit (the view: 10 pixels).
- `time` (seconds, any clock that only goes forward): the pointer's clock; resting on a snap point acquires it for tracking. Left out, nothing is acquired or released.
- `base`, `snap` and `tracking` (the step's base point, an override and temporary tracking points) are read from the command line while a command runs on that drawing and space; given, they replace them.
- `sheet_snaps` (default false; the application sends it on a sheet): the point also snaps to what the sheet's views show of the model, as the sheet's Line does (`drawing_pick` with `"want": "snap"` and `"quadrants": true`), within the aperture: an edge's end (`endpoint`), a straight edge's middle (`midpoint`), a circle's or an arc's `center` and its `quadrant`s, whichever snaps run, while the object snaps are on; with an override the nearest of its kind, though a point of another kind is nearer. The nearer of such a point and the space's own object snap holds; the answer's `view` is the view it is of. Where no object snap holds and the drawing's Snap to Grid is on (`snap_grid`, `grid` of `edit_drawing`), the point lands on the sheet's grid (`guide` `grid`), before polar tracking and tracking; with ortho it slides along its axis onto the grid.
- `free` (default false): placed freely, as with Shift or Alt held: no running snap, no tracking and no grid; ortho and a typed override hold.
- `except`: handles of the space not snapped to (those a drag moves).
- `running_changes` (default none): object snaps turned on or off over the drawing's running ones for this query alone, by name (`{"midpoint": true, "center": false}`): the application's Object snap menu, whose choices are not saved. A kind left out runs as the drawing has it. With `sheet_snaps` a kind turned off is not taken from a view either: the nearest view point of another kind holds. While `object_snaps` is off none of them runs, and an override still holds alone.
- Answer: `point` (where a click lands), `snap` (the object snap that holds) or `guide` (`polar`, `ortho`, `tracking`, `grid`; neither for a free point), `entities` (the handles it is on), `lines` (the guide, extension, parallel, perpendicular and tangent lines, `from` and `to`), `distance` and `angle` from the base point (radians), `hint` (in English, the guide's distance and angle in the drawing's formats: `Polar: 100.5000 < 0°`), `acquired` (the tracking points, `at` and `snap`) and `looked_at` (how many entities were tested).
- Only what is drawn is snapped to: not an invisible entity, one whose layer is off or frozen (in a block too), nor the reference a block is edited in place through. A locked layer's entities are snapped to.
- The acquired points are kept per drawing and space for the session, not saved.

## Also described in

- [2D drafting: live previews of the running command › `drafting_preview`](../topics/2d-drafting-live-previews-of-the-running-command.md#drafting_preview)
- [2D drafting: a dimension by clicking the line](../topics/2d-drafting-a-dimension-by-clicking-the-line.md)
