# `sketch3d.add_constraint`

Adds a relation.

A command of [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md). Run as `{"cmd": "sketch3d.add_constraint", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `constraint` | object |  |  | yes | A relation as in the definition, without id: coincident, fix, attach, align, point_on, midpoint, tangent, equal, normal_align, on_sketch_plane, parallel, perpendicular, symmetric, concentric, curvature, on_plane; model_reference {"command": "sketch3d.add_constraint"} gives their fields |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |

## Example

```json
{
  "cmd": "sketch3d.add_constraint",
  "constraint": {
    "a": "p1",
    "b": "p4",
    "type": "coincident"
  },
  "sketch": "F1"
}
```

## Result

made.

`made` the relation (the On Sketch Plane relation it joined); in-plane relations are a converted sketch's only and refused

## Refusals and errors

- `made` the relation (the On Sketch Plane relation it joined); in-plane relations are a converted sketch's only and refused

## In the reference

Curves: `line` (`start`, `end`), `arc` (`center`, `start`, `end`, `normal`, `plane` {`axis`, `sense`} for a plane-bound one), `circle` (`center`, `radius`, `normal`, `plane`), `spline` (`degree`, `control`, `weights`, `knots`), `fitted_spline` (`points`, `closed`, `ends`, `tangents`: the end tangents C'(t) [start, end] the last solve left at a free or tangent end, null at another; the next solve starts from them, so a dragged handle stays), and a converted sketch's `ellipse`, `elliptical_arc` and `reference`; each with `construction` when it is one. Relations as `sketch3d.add_constraint` takes them, with `id` (and a Fix's `at`, a tangency's `sense`); a converted sketch's `in_plane` and `in_plane_fixed`. Dimensions as `sketch3d.add_dimension` takes them, with `id` and, when driving, `value` (the parameter's name); a driven one with `reference` (its reference parameter's name).

**Editing** in the application (app/COMMANDS.md "3D sketch editing") sends these commands as an API client would: a relation or a dimension added from the selection (`sketch3d.add_constraint`, `sketch3d.add_dimension` without `value`: at what it measures; several alignments merged into one step), `sketch3d.set_dimension` and `sketch3d.set_driven` from the list, `sketch3d.remove` of a relation, a dimension or the selection (`dependents` once the user takes them), `sketch3d.fix`, `sketch3d.detach`, `sketch3d.attach` and `sketch3d.replace_reference` with a source picked in the view, and `sketch3d.drag` with `preview` while a point, a curve (its points by one offset) or a tangent handle is dragged, without it on release.

## Also described in

- [Constraints and dimensions on control polygon segments](../topics/constraints-and-dimensions-on-control-polygon-segments.md)
- [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md)
- [3D sketches: `spatial_sketch` and `sketch3d` › 3D relations and dimensions](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#3d-relations-and-dimensions)
- [3D sketches: `spatial_sketch` and `sketch3d` › Linked references of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#linked-references-of-3d-sketches)
- [3D sketches: `spatial_sketch` and `sketch3d` › Points on faces of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#points-on-faces-of-3d-sketches)
- [3D sketches: `spatial_sketch` and `sketch3d` › Shapes and lines on a rotated plane of 3D sketches](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#shapes-and-lines-on-a-rotated-plane-of-3d-sketches)
