# `constraint_set`

Assembly constraints hold geometry of one occurrence against geometry of another, each taking away only some motions, and are solved together with the joints.

A feature definition of type `constraint_set` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Assembly constraints](../topics/assembly-constraints.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `constraint_set` |  |  |  |  | (named `Constraint<n>`): `rows`, one or more. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "rows": [
      {
        "a": {
          "geometry": {
            "body": "F4.b0",
            "edge": "E{F4:bottom|F4:side0}"
          },
          "occurrence": "O2"
        },
        "b": {
          "geometry": {
            "body": "F2.b0",
            "edge": "E{F2:end(r{…})|F3:side0}"
          },
          "occurrence": "O1"
        },
        "offset": -10,
        "type": "insert"
      },
      {
        "a": {
          "geometry": {
            "body": "F6.b0",
            "face": "F6:start(r{…})"
          },
          "occurrence": "O3"
        },
        "b": {
          "geometry": {
            "body": "F2.b0",
            "face": "F2:end(r{…})"
          },
          "occurrence": "O1"
        },
        "limits": {
          "max": "10 mm",
          "min": 0,
          "rest": 2
        },
        "type": "align"
      }
    ],
    "type": "constraint_set"
  }
}
```

## In the reference

Assembly constraints hold geometry of one occurrence against geometry of another, each taking away only some motions, and are solved together with the joints. A `constraint_set` feature holds rows, each one constraint; one row is a constraint, several are solved together.

```json
{"type": "constraint_set", "rows": [
  {"type": "insert", "offset": -10,
   "a": {"occurrence": "O2", "geometry": {"body": "F4.b0", "edge": "E{F4:bottom|F4:side0}"}},
   "b": {"occurrence": "O1", "geometry": {"body": "F2.b0", "edge": "E{F2:end(r{…})|F3:side0}"}}},
  {"type": "align", "limits": {"min": 0, "max": "10 mm", "rest": 2},
   "a": {"occurrence": "O3", "geometry": {"body": "F6.b0", "face": "F6:start(r{…})"}},
   "b": {"occurrence": "O1", "geometry": {"body": "F2.b0", "face": "F2:end(r{…})"}}}]}
```

- `constraint_set` (named `Constraint<n>`): `rows`, one or more. A row has `type`, `a` and `b` (references as [joint origins](../topics/joints.md#kinds-and-frames): an occurrence path from the feature's component and geometry of the component it ends in, a `frame_override` allowed), and per type `offset` (a length), `angle`, `flip`, `limits` (`min`, `max`, `rest`), `lock_rotation`, and for a center `a2` and `b2` (on a's and b's occurrence) and `parallel` (Center between two faces, held parallel). `a` and `b` must be on different occurrences, at most one the component's own geometry. Fields a type does not take are refused (`row 1 (align): lock_rotation is for insert rows`).
- **References.** Each resolves to a frame as a joint origin does, and a kind: a point (a vertex, sketch or construction point, a sphere's centre for an align), a plane (a planar face, a plane; z its outward normal), an axis (a straight edge, an axis, a cone or torus), a circle (a circular edge, a sketch circle or arc; z the outward normal of a planar face the edge bounds, else the axis), a cylinder (its axis and radius) or a sphere (centre and radius).

| Type | References | Holds |
|---|---|---|
| `align` | plane (or circle) and plane | a's plane `offset` above b's along b's normal, normals facing; `flip`: the same way |
| `align` | two points | coincident; at a distance with an `offset` |
| `align` | two axes, cylinders or circles | concentric (axes along each other, either way); `offset` apart |
| `align` | a point and a plane, a point and an axis, an axis and a plane | the point on the plane or the axis (`offset` off it), the axis in the plane (`offset` above it) |
| `angle` | planes or axes | the angle between the normals or axes, 0 to 180°; 0 and 180° are parallel; `flip` measures from a's reversed normal |
| `center` | a (and a2); b, or b and b2 | a's point (the middle of a's and a2's) on the plane midway between b and b2 (parallel planar faces); with b alone on b's normal through its middle (a cylinder: on its axis); `parallel`: a also held parallel to b |
| `tangent` | planes, cylinders, spheres | touching from outside: a plane on a plane facing, a cylinder lying on a plane, cylinders side by side (axes the sum of the radii apart), spheres; `flip`: inside (the other side of the plane, the difference of the radii) |
| `insert` | circle, circle | the centres together, a's plane `offset` along b's normal, the planes facing (a pin's bottom rim into a hole's top rim); `flip`: the same way |
| `insert_axis` | circle, a cylinder (a hole) or circle | a's centre on b's axis, the axes along each other, the depth free |

- **Values.** An align's offset and an angle's angle are values (parameters and expressions; `rows.0.offset`, `rows.0.angle`). With `limits` (min or max given; an angle row's are angles, `rows.0.limits.min_angle`) the value is free between them, held at `rest` when given, instead of fixed (offset and angle are then refused). Angles are between 0 and 180°; min ≤ rest ≤ max.
- **Lock rotation.** An insert (either) with `lock_rotation` also holds the turn about the axis: a's x axis at `angle` about b's z axis from b's x axis. The application records the turn where the picks are (the `constraint_row` query's `twist`); without `angle` it is 0.
- **Recompute.** At its point of the timeline the rows are solved with the joints and constraints in effect before it in the same component that share moving units with them, exactly as a joint is ([What recompute does](../topics/joints.md#what-recompute-does)): constraints place their free side first by the smallest motion that makes each row hold, join nothing, and leave the rest to the iteration; a row whose sides cannot move only holds or fails (`row 1 (align): neither side can move (Pin:1 is grounded, and Plate:1 is grounded) and the constraint does not hold`, with the occurrences' places). Contradictions name rows: `over-constrained: Joint1 and Constraint2 row 1 (align) cannot all hold`, a value at its rest `(at its offset)`. Constraint rows count in the degrees of freedom, `redundant` and `conflicting` (by the set's uid; an align of faces with an axis insert repeats the axes' direction: redundant, it holds) and hold while dragging (`joint_drag`, `drag_occurrence`: a value between limits moves with the drag and goes back to its rest value at the next recompute).
- Like joints, sets are never written to the result store, are deleted with an occurrence they name (`delete_occurrence`), follow copies of components and are saved as features.

| Command | Fields | Result |
|---|---|---|
| `add_constraint_set` | `rows` (as above; occurrences also by names from the component, `Pin:1`), `name`, `component` (the active one when left out) | `uid`, `name`, `parameters`, `state`, `solved` |

| Query | Fields | Result |
|---|---|---|
| `joints` |  | also `constraints`: every constraint set in timeline order: `uid`, `name`, `type`, `component`, `rows` (`row` from 1, `type`, `a` and `b` {`occurrence`, `path`}, `holds` at the marker, `value` of a row with limits, `moved_off_by`: the uid of the later feature that moved a row that held off it, Constraint rows a later Move moves off), `status`, `error`, `state` (`placed`, `satisfied`, or the status), `moved`, `solved` (every row holds) |
| `constraint_row` | `a`, `b` (references; `occurrence` from `component`, uids or names), `a2`, `b2`, `type` (optional), `parallel` (a center's, default false), `component` (the active one when left out) | `kinds` {`a`, `b`: `point`, `plane`, `axis`, `circle`, `cylinder`, `sphere`}, `types` (those the references fit, the likeliest first: two circles an insert, a circle and a cylinder an axis insert, a cylinder or sphere with a plane, or spheres, a tangent, else an align), `type` (the first), `measures` (in the component at the marker: `offset` a's origin above b's plane or a points' distance, `angle` between the z axes, `twist` a's x axis about b's z); with `type`: `fits` and `error`, and `reference` (`a`, `a2`, `b` or `b2`) when a center's error is about one reference |

The `.f3d` import brings the file's assembly relationships in as constraint sets (*Assembly relationships* in the import notes).

Not yet: a tangent's contact passing to the second body's other faces ("all faces"), cones and tori in tangents, symmetry and motion constraints.
