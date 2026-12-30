# `drafting_boundary`

Makes the boundary of the area around each point, one undo step: the smallest area closed by lines, arcs, circles, polylines, ellipses and splines (regions too) that holds the point, as Hatch finds it, and with islands the islands bordering it, each loop a closed polyline (arcs as bulges, elliptical and spline pieces as arcs within 0.01 mm) or a region of its own, on the current layer with the current properties. A point outside every closed area is refused.

A command of [2D drafting › Drafting regions › `drafting_boundary`](../topics/2d-drafting.md#drafting_boundary). Run as `{"cmd": "drafting_boundary", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `points` | array of array of number |  |  | yes | Points inside the areas, in the space's unit |
| `islands` | boolean |  |  | no | Whether the islands bordering each area make boundaries too; true when left out |
| `object_type` | one of `polyline`, `region` |  |  | no | What each loop becomes; polyline when left out |
| `sheet` | integer |  |  | no | A sheet (from 0): its paper space; left out, the model space |

## Example

```json
{
  "cmd": "drafting_boundary",
  "drawing": "D1",
  "points": [
    [
      50,
      30
    ]
  ]
}
```

```json
{
  "cmd": "drafting_boundary",
  "drawing": "D1",
  "islands": false,
  "object_type": "region",
  "points": [
    [
      50,
      30
    ]
  ]
}
```

## Result

drawing, handles (the objects made).

## Refusals and errors

- Refused, nothing changed: no point, a point outside every closed area (Hatch's words).
- A point outside every closed area is refused.

## In the reference

```json
{"cmd": "drafting_boundary", "drawing": "D1", "points": [[50, 30]],
 "object_type": "region"}
```

For each point (in the model space, or `sheet`'s paper space) the smallest area closed by lines, arcs, circles, polylines, ellipses, splines and regions that holds it, as Hatch finds it, and with `islands` (true by default) the islands bordering it: each loop becomes a closed polyline (`object_type` `polyline`, the default: arcs as bulges, a whole circle as two, elliptical and spline pieces as arcs no farther than 0.01 mm) or a region of its own (`region`), counter-clockwise, on the current layer with the current properties. One undo step (`Boundary in Drawing1`). Refused, nothing changed: no point, a point outside every closed area (Hatch's words). Answer: `drawing`, `handles`.
