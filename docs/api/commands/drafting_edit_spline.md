# `drafting_edit_spline`

Makes one change of a 2D drafting spline (Edit Spline), one undo step. A spline through fit points has its control points worked out again from its fit points, end tangents, fit tolerance and kinks after each fit data change; a control point change drops its fit data. edit: close, open, join (objects meeting its ends joined into it and erased), add_fit (at, after index or before it), delete_fit (index), kink (a corner at the spline's point nearest at), move_fit (index to at), purge_fit (fit data dropped, the shape kept), tangents (start_tangent, end_tangent; left out: free of bend), tolerance (value), to_fit (fit points at its knots, the shape kept), add_control (at the spline's point nearest at, the shape kept), delete_control (index), elevate_order (value: the new order, the shape kept), move_control (index to at), weight (index, value), reverse, to_polyline (value: segments per knot span, 0 to 99; the spline's handle becomes the polyline's). Read the spline back with drafting_properties or drafting_query (fit, control, knots, weights, start_tangent, end_tangent, fit_tolerance, kinks).

A command of [2D drafting › Edit Spline › `drafting_edit_spline`](../topics/2d-drafting.md#drafting_edit_spline). Run as `{"cmd": "drafting_edit_spline", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `edit` | one of `close`, `open`, `join`, `add_fit`, `delete_fit`, `kink`, `move_fit`, `purge_fit`, `tangents`, `tolerance`, `to_fit`, `add_control`, `delete_control`, `elevate_order`, `move_control`, `weight`, `reverse`, `to_polyline` |  |  | yes | The change |
| `spline` | string |  |  | yes | The spline, by its handle |
| `at` | array of number |  |  | no | A point in the space's coordinates: the new fit point, a point near the spline (kink, add_control) or where the point moves to |
| `before` | boolean |  |  | no | add_fit: before index (default: after it) |
| `end_tangent` | array of number |  |  | no | tangents: the direction at the end (left out: free of bend) |
| `index` | integer |  |  | no | A fit point (add_fit, delete_fit, move_fit) or control point (delete_control, move_control, weight), from 0 |
| `objects` | array of string |  |  | no | join: the lines, arcs, open polylines and open splines, by their handles |
| `sheet` | integer |  |  | no | A sheet (from 0): the spline is in its paper space; left out, in the model space |
| `start_tangent` | array of number |  |  | no | tangents: the direction at the start (left out: free of bend) |
| `value` | number |  |  | no | tolerance: the fit tolerance (0: through the fit points); weight: above 0; elevate_order: the new order; to_polyline: the precision, 0 to 99 |

## Example

```json
{
  "at": [
    10,
    12
  ],
  "cmd": "drafting_edit_spline",
  "drawing": "D1",
  "edit": "move_fit",
  "index": 1,
  "spline": "2A"
}
```

```json
{
  "cmd": "drafting_edit_spline",
  "drawing": "D1",
  "edit": "close",
  "spline": "2A"
}
```

```json
{
  "cmd": "drafting_edit_spline",
  "drawing": "D1",
  "edit": "to_polyline",
  "spline": "2A",
  "value": 8
}
```

## Result

drawing, handle, type (SPLINE or LWPOLYLINE), joined, edit.

## Refusals and errors

- Refused in words, nothing changed: no such spline or point, too few points left, a tolerance below 0, a weight not above 0, an order not above the spline's, objects that do not meet its ends, a direction of no length.

## In the reference

```json
{"cmd": "drafting_edit_spline", "drawing": "D1", "spline": "2A",
 "edit": "move_fit", "index": 1, "at": [10, 12]}
```

Makes one change of the spline `spline` (in the model space, or `sheet`'s paper space), one undo step named by it (`Edit Spline: Move fit point`). `edit` and its fields:

| `edit` | Fields | What it does |
|---|---|---|
| `close`, `open` |  | A fit spline fitted again closed or open; a spline of control points closed periodic of them (its first `degree` points wrapped round, uniform knots), opened to the clamped spline of them again (a closed clamped one loses the span that closes it). |
| `join` | `objects` | Lines, arcs, open polylines and open splines meeting its ends (within 0.000 001 of the size) become part of it, one spline of their highest degree with a corner at each joint, and are erased; its fit data goes. |
| `add_fit` | `index`, `at`, `before` | A fit point after the fit point `index` (before it with `before`). |
| `delete_fit` | `index` | A fit point deleted (two stay, three on a closed spline). |
| `kink` | `at` | A corner at the spline's point nearest `at`: that fit point, or a new one there. |
| `move_fit` | `index`, `at` | A fit point moved. |
| `purge_fit` |  | The fit data dropped, the control points kept: the shape stays. |
| `tangents` | `start_tangent`, `end_tangent` | The directions at the ends (a closed spline's at its first point); one left out: free of bend. |
| `tolerance` | `value` | The fit tolerance (0: through the fit points). |
| `to_fit` |  | A spline of control points given fit points at its knots, its corners as kinks and its end directions, its control points kept: the shape stays. |
| `add_control` | `at` | A control point at the spline's point nearest `at` (a knot inserted): the shape stays. |
| `delete_control` | `index` | A control point and a knot removed (`degree + 1` stay). |
| `elevate_order` | `value` | The order (degree + 1) raised to `value`, 26 at most: the shape stays. |
| `move_control` | `index`, `at` | A control point moved (a closed spline's twin with it). |
| `weight` | `index`, `value` | A control point's weight, above 0 (all 1: none kept). |
| `reverse` |  | The spline run the other way: the same shape; its fit points, kinks and tangents reversed. |
| `to_polyline` | `value` | The spline replaced by an `LWPOLYLINE` through points along it, each knot span divided into `value` (0 to 99; 0 as 1) steps, closed when the spline is; it keeps the spline's handle and properties. |

The fit data edits (`add_fit`, `delete_fit`, `kink`, `move_fit`, `purge_fit`, `tangents`, `tolerance`) need fit points; `to_fit` a spline without them. Refused in words, nothing changed: no such spline or point, too few points left, a tolerance below 0, a weight not above 0, an order not above the spline's, objects that do not meet its ends, a direction of no length. Answer: `drawing`, `handle`, `type` (`SPLINE`, or `LWPOLYLINE` after `to_polyline`), `joined` (the handles `join` erased), `edit`.

**DXF.** A spline is written with its fit points, `fit_tolerance` (44, when above 0) and tangents (12 and 13) besides its control data, and read back the same; its kinks are read from its knots.

**On the command line** (`drafting_command_line`): **Edit Spline** (`splinedit`, alias `SPE`) asks `Select a spline` (a spline selected before it is taken), then `Spline option` with Close or Open, Join, Fit data (a spline with fit points), Edit vertex, Method (Fit or CV: the spline given fit points at its knots or its fit data purged, its shape kept), Convert to polyline (`Precision (0 to 99)`, 10 by Enter; the command ends), Reverse, Undo (the command's last edit taken back) and Exit (Enter). Fit data's options: Add, Close or Open, Delete, Kink, Move, Purge, Tangents, Tolerance, Exit; Edit vertex's: Add, Delete, Elevate order, Move, Weight, Exit. The whole command is one undo step (`Edit Spline in the model space of Drawing1`).
