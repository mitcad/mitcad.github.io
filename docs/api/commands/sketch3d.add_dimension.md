# `sketch3d.add_dimension`

Adds a dimension, driving or driven.

A command of [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md). Run as `{"cmd": "sketch3d.add_dimension", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dimension` | object |  |  | yes | What it measures, as in the definition without id and value |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `driven` | boolean |  | `false` | no | Only measures (takes no value) |
| `value` | number or string | mm or rad |  | no | Its value; left out: what it measures now: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "cmd": "sketch3d.add_dimension",
  "dimension": {
    "line": "c3",
    "type": "length"
  },
  "sketch": "F1",
  "value": 40
}
```

## Result

made.

`made` the dimension; a driving one's value is a parameter owned by the sketch, or the named parameter given

## In the reference

Curves: `line` (`start`, `end`), `arc` (`center`, `start`, `end`, `normal`, `plane` {`axis`, `sense`} for a plane-bound one), `circle` (`center`, `radius`, `normal`, `plane`), `spline` (`degree`, `control`, `weights`, `knots`), `fitted_spline` (`points`, `closed`, `ends`, `tangents`: the end tangents C'(t) [start, end] the last solve left at a free or tangent end, null at another; the next solve starts from them, so a dragged handle stays), and a converted sketch's `ellipse`, `elliptical_arc` and `reference`; each with `construction` when it is one. Relations as `sketch3d.add_constraint` takes them, with `id` (and a Fix's `at`, a tangency's `sense`); a converted sketch's `in_plane` and `in_plane_fixed`. Dimensions as `sketch3d.add_dimension` takes them, with `id` and, when driving, `value` (the parameter's name); a driven one with `reference` (its reference parameter's name).

**The drawing tools** of the application (app/COMMANDS.md "3D sketch drawing tools") send these commands as an API client would: a Line's typed Offsets as `offsets` (a field not typed `null`, a typed 0 kept as a driving 0), Axis and Length as `axis`, `sense` and `length`, Keep Axis as `axis` and `sense`, Keep Plane as `normal_axis` and `normal_sense`, a snap's source as `start_source`, `end_source` or `source`; what a curve's command does not take follows it in the same undo step, merged with `merge_undo` (`Add Line in 3DSketch1`): an attachment of a spline point or an arc's centre (`sketch3d.attach`), a relation of a new point with the sketch's own curve (`point_on`, `midpoint`), an offset typed for an arc's or a spline's point (`sketch3d.add_dimension` of type `offset` from the point before it). No command is only the tools'.

**Editing** in the application (app/COMMANDS.md "3D sketch editing") sends these commands as an API client would: a relation or a dimension added from the selection (`sketch3d.add_constraint`, `sketch3d.add_dimension` without `value`: at what it measures; several alignments merged into one step), `sketch3d.set_dimension` and `sketch3d.set_driven` from the list, `sketch3d.remove` of a relation, a dimension or the selection (`dependents` once the user takes them), `sketch3d.fix`, `sketch3d.detach`, `sketch3d.attach` and `sketch3d.replace_reference` with a source picked in the view, and `sketch3d.drag` with `preview` while a point, a curve (its points by one offset) or a tangent handle is dragged, without it on release.

## Also described in

- [Constraints and dimensions on control polygon segments](../topics/constraints-and-dimensions-on-control-polygon-segments.md)
- [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md)
- [3D sketches: `spatial_sketch` and `sketch3d` › 3D relations and dimensions](../topics/3d-sketches-spatial_sketch-and-sketch3d.md#3d-relations-and-dimensions)
