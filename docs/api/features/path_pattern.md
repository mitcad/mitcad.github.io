# `path_pattern`

Copies placed along a path, with the fields of [Patterns](../topics/feature-definitions.md#patterns):

A feature definition of type `path_pattern` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › Patterns › path_pattern](../topics/feature-definitions.md#path_pattern).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `path` |  |  |  |  | one sketch curve (`{"sketch": "F9", "curve": "c1"}` or `{"type": "sketch_curve", "sketch": …, "curve": …}`), a chain of sketch lines and arcs (`{"sketch": "F9", "curves": ["c1", "c2"]}`) or a body's… |
| `quantity`, `distance` |  |  |  |  | (an arc length), `distance_type` `spacing` or `extent`; `to_object` is refused (`a pattern on a path is spaced or spread over an extent, not patterned to an object`). |
| `start` | value | mm |  | no | (0…1): where the original sits on the path, as a fraction of its length. |
| `flip` |  |  |  |  | the copies go against the path (as a negative distance does). |
| `along_path` |  |  |  |  | each copy also turns as the path's tangent turns between the original's place and its own. |
| `symmetric`, `combine` |  |  |  |  | (also with `features`), `inner_elements`, `cell_names`: as in [Patterns](../topics/feature-definitions.md#patterns). |
| `path_occurrence` |  |  |  |  | a path on another occurrence, for patterns of components. |
| `distance_step`, `size_step`, `param_steps` |  |  |  |  | along the path: [Pattern increments, boundary and overrides](../topics/feature-definitions.md#pattern-increments-boundary-and-overrides). |
| `start` | value | mm |  |  | the path's point at Start Point (`start_point`'s nearest point, else `start` times the path's length); `start_length` the same as a length along the path from its start (mm). |
| `direction` |  |  |  |  | the unit tangent there the way the copies go (against the path with `flip` or a negative distance). |
| `points` |  |  |  |  | the path's point of each element, by number as `elements` (element 0 at `start`): element i's transform takes `start` there. |
| `length`, `closed` | value | mm |  |  | the path's length (mm) and whether it closes on itself (the run then goes round it again). |
| `bend` | value | mm |  |  | `{"distance": mm, "point": [x, y, z]}`, where the path, going the run's way from `start`, has first turned by more than a tenth of a degree (within one round of a closed path, up to the end of an… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "along_path": true,
    "distance": 15,
    "distance_type": "spacing",
    "flip": false,
    "objects": {
      "features": [
        "F4"
      ],
      "type": "features"
    },
    "path": {
      "curves": [
        "c1",
        "c2"
      ],
      "sketch": "F9"
    },
    "quantity": 5,
    "start": 0,
    "type": "path_pattern"
  }
}
```

## In the reference

```json
{"type": "path_pattern", "objects": {"type": "features", "features": ["F4"]},
 "path": {"sketch": "F9", "curves": ["c1", "c2"]}, "quantity": 5, "distance": 15,
 "distance_type": "spacing", "start": 0, "flip": false, "along_path": true}
```

Copies placed along a path, with the fields of [Patterns](../topics/feature-definitions.md#patterns):

- `path`: one sketch curve (`{"sketch": "F9", "curve": "c1"}` or `{"type": "sketch_curve", "sketch": …, "curve": …}`), a chain of sketch lines and arcs (`{"sketch": "F9", "curves": ["c1", "c2"]}`) or a body's edges (`{"body": "F2.b0", "edges": ["E{…}", …]}`); Intersection Curves and 3D sketch curves are paths too.
  - A chain of sketch curves is joined end to end as a sweep's path ([Paths](../topics/references-to-geometry.md#paths): from the free end of the first listed curve); distances are arc lengths along the whole chain. Before the start and past the end the first and the last curve go on (straight, or around their circle); a closed chain (its last curve ends where the first starts, from the first listed curve's start) goes round again instead. Ellipses and splines in a chain are refused.
  - A body's edges, in any order, are joined end to end as a sweep's path of edges is (open, or closed when the last ends where the first starts) and measured along their exact curves, as an Intersection Curve is. `tangent_chain` (default true; saved only when false) also takes the edges joined to each listed one through smooth joints (the `tangent_chains` query's chains, what a fillet with a tangent chain rounds together): one bottom edge of a box with rounded vertical edges brings its whole bottom outline; the chain stops at sharp corners, past which further edges are listed one by one. The edges keep their topological names, so the pattern follows the body's edits; an edge that is gone is an error placed at the edge (`an edge no longer exists after …`).
- `quantity`, `distance` (an arc length), `distance_type` `spacing` or `extent`; `to_object` is refused (`a pattern on a path is spaced or spread over an extent, not patterned to an object`).
- `start` (0…1): where the original sits on the path, as a fraction of its length. `start_point` (optional, `[x, y, z]` mm) gives that place as a point instead: the path's point nearest to it (the `.f3d` import passes the patterned objects' centre, which the file keeps). A path of edges starts at the start of its first listed edge and runs that edge's way.
- `flip`: the copies go against the path (as a negative distance does).
- `along_path`: each copy also turns as the path's tangent turns between the original's place and its own. Along a chain of sketch curves it turns about the sketch's normal through the original's place (at a vertex between two curves the first curve's tangent counts). Along an Intersection Curve, a 3D sketch's curves or a body's edges a copy turns by the shortest rotation between the path's tangents at Start Point and at its place; where the two are opposite (within a micro-radian: copies coming back along the other straight run of a rounded outline) the rotation is the half turn about the axis the path turns about between them (the normal of an outline lying in a plane).
- Each copy is the original moved, and with `along_path` turned, as the path's point at Start Point moves along the path to the element's place. A run that ends before the path's first bend therefore moves its copies in a straight row, as far beside the path as the original is.
- `symmetric`, `combine` (also with `features`), `inner_elements`, `cell_names`: as in [Patterns](../topics/feature-definitions.md#patterns). With `cell_names` a copy before the original is named by its step, `<pattern>:copyn<steps>.0(…)`, while the copies after it keep `inst<step>` ([Copies of a grid named by their cells](../topics/feature-definitions.md#copies-of-a-grid-named-by-their-cells)).
- `path_occurrence`: a path on another occurrence, for patterns of components.
- `distance_step`, `size_step` and `param_steps` along the path: [Pattern increments, boundary and overrides](../topics/feature-definitions.md#pattern-increments-boundary-and-overrides).

```json
{"type": "path_pattern", "objects": {"type": "features", "features": ["F5"]},
 "path": {"type": "sketch_curve", "sketch": "F1", "curve": "c1"},
 "quantity": 2, "distance": 15, "distance_type": "spacing", "inner_elements": [1]}
```

**Its run in the preview.** The `preview` of a path pattern reports `path_run`, where its copies run along the path, also when its copies failed; it is kept with the result in the result store:

```json
{"path_run": {"start": [10, 0, 20], "direction": [-1, 0, 0], "start_length": 10,
  "length": 142.832, "closed": true, "points": [[10, 0, 20], [6, 0, 20], "…"],
  "end": [36.832, 0, 20], "bend": {"distance": 10.017, "point": [-0.017, 0, 20]}}}
```

- `start`: the path's point at Start Point (`start_point`'s nearest point, else `start` times the path's length); `start_length` the same as a length along the path from its start (mm).
- `direction`: the unit tangent there the way the copies go (against the path with `flip` or a negative distance).
- `points`: the path's point of each element, by number as `elements` (element 0 at `start`): element i's transform takes `start` there. `end`: the point of the element farthest the run's way (`start` with one element); `back`: a symmetric run's other end, left out when no element goes back.
- `length` and `closed`: the path's length (mm) and whether it closes on itself (the run then goes round it again).
- `bend`: `{"distance": mm, "point": [x, y, z]}`, where the path, going the run's way from `start`, has first turned by more than a tenth of a degree (within one round of a closed path, up to the end of an open one); left out when it goes on straight.
