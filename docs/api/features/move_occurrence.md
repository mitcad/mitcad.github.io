# `move_occurrence`

`transform`: `{"type": "free", "matrix": [[r00, r01, r02, tx], [r10, …], [r20, …]]}` (a rotation and a translation), `translate_xyz` (`x`, `y`, `z`), `translate_along` (`axis`, `distance`), `rotate`…

A feature definition of type `move_occurrence` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › move, align, scale](../topics/feature-definitions.md#move-align-scale).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "occurrences": [
      "O2"
    ],
    "transform": {
      "from": {
        "body": "F2.b0",
        "vertex": "V{…}"
      },
      "from_occurrence": "O2",
      "to": {
        "body": "F2.b0",
        "vertex": "V{…}"
      },
      "to_occurrence": "O1",
      "type": "point_to_point"
    },
    "type": "move_occurrence"
  }
}
```

## In the reference

```json
{"type": "move", "bodies": ["F2.b0"], "copy": false,
 "transform": {"type": "translate_xyz", "x": 10, "y": 5, "z": 0}}
```

`transform`: `{"type": "free", "matrix": [[r00, r01, r02, tx], [r10, …], [r20, …]]}` (a rotation and a translation), `translate_xyz` (`x`, `y`, `z`), `translate_along` (`axis`, `distance`), `rotate` (`axis`, `angle`, right-handed), `point_to_point` (`from`, `to`, optional `along`), `point_to_position` (`point`, `x`, `y`, `z`). A moved body keeps its id and face names; with `copy` the moved copies are new bodies `<move>.b<j>` with faces `<move>:inst1(<face>)` (a copy that does not move is a copy and paste). A rotation and a translation (a `move` or an `align`) place the body as a location on its own shape: its faces keep their geometry and the display meshes they have, so the view meshes nothing again; the body before the move is not changed. A mirror or a scale makes a transformed copy.

**Point to Point along one axis**: `point_to_point` takes `along`, `all` (the default, left out of the definition: the whole motion, as before), `x`, `y` or `z`, the axes of the move's component (the component that holds the moved bodies; a `move_occurrence`'s the parent of the moved occurrences). With an axis the move keeps only that component of `to - from`, the others exactly 0: a cylinder taken from a vertex or its round bottom edge (the circle's centre) to a block's top corner with `"along": "z"` is lowered or raised onto the top's level without moving sideways, and several bodies moved to one face's level stay where they are in X and Y. A copy follows the same rule; `move_face` takes it alike. Another word is refused when the definition is read. A preview's `motion` still reports the points as resolved (the app keeps the axis itself).

```json
{"type": "move", "bodies": ["F2.b0"],
 "transform": {"type": "point_to_point", "along": "z",
   "from": {"body": "F2.b0", "edge": "E{F2:bottom|F2:side0}"},
   "to": {"body": "F1.b0", "vertex": "V{F1:side1|F1:side2|F1:top}"}}}
```

A point or an axis may be geometry of another component, picked where an occurrence shows it: `from_occurrence`, `to_occurrence`, `point_occurrence` or `axis_occurrence` beside the reference is that occurrence's absolute path from the root (`"O1/O4"`; `""` the root), as `pattern_at_points` gives its points' occurrences. `move`, `move_occurrence` and `move_face` take them alike:

```json
{"type": "move_occurrence", "occurrences": ["O2"],
 "transform": {"type": "point_to_point",
   "from": {"body": "F2.b0", "vertex": "V{…}"}, "from_occurrence": "O2",
   "to": {"body": "F2.b0", "vertex": "V{…}"}, "to_occurrence": "O1"}}
```

The reference is resolved in the component the path ends in (a vertex of its body, a sketch point or construction point of it), placed where the occurrence puts it at the feature's point of the timeline, and taken into the coordinates of the feature's component through the occurrence of that component the first of the move's paths (`from_occurrence`, `to_occurrence`, `point_occurrence`, `axis_occurrence`, in that order) passes through, else through its first occurrence. A part moved in a parent component used twice, with its point picked through the second occurrence of the parent (`"from_occurrence": "O7/O3"`, O7 that occurrence), so lands on the picked target where that occurrence shows it; the parent's other occurrences show the same new placement in the parent, wherever that puts the part there. When none of the paths passes through an occurrence of the feature's component (both points of Point to Point picked at the root level), a `move_occurrence`'s `parent_occurrence` gives that occurrence: the absolute path of the occurrence of the feature's component (the moved occurrences' parent) they were picked through. Move/Copy writes it when that component is used more than once; a path that does not end in an occurrence of the feature's component (moved or deleted since) is not used, and the first occurrence is:

```json
{"type": "move_occurrence", "occurrences": ["O3"], "parent_occurrence": "O7",
 "transform": {"type": "point_to_point",
   "from": {"body": "F1.b0", "vertex": "V{…}"}, "from_occurrence": "",
   "to": {"body": "F2.b0", "vertex": "V{…}"}, "to_occurrence": ""}}
```

A root-level point or axis (`""`) of a move that works in a deeper component (a part picked inside a sub-assembly moves in its parent) is written with the root path, so that it is read in the design's coordinates; without a path it would be read as geometry of the move's own component. So two copies of one component are told apart, and the move follows when either occurrence moves later. A point on an occurrence the feature itself moves is where it was before this motion. Sketches and construction geometry must be in the component the path ends in (`Sketch1 is in B, not in Root`); a path that leads nowhere fails the feature. Without an occurrence a reference is in the feature's component's coordinates, as in earlier versions (and a body of another component fails the feature: `body F2.b0 (from Extrude1) belongs to Part; …`); definitions are written back without the fields they did not have. Moving an occurrence a path runs through to another parent is refused.

```json
{"type": "align", "bodies": ["F2.b0"],
 "from": {"type": "plane", "plane": {"body": "F2.b0", "face": "F2:start(…)"}},
 "to": {"type": "plane", "plane": "xy"}, "flip": false, "angle": 0}
```

`from` and `to` are `{"type": "point", "point": …}`, `{"type": "axis", "axis": …}` or `{"type": "plane", "plane": …}`: a point goes onto a point, line or plane (onto a plane along the plane's normal only, so it does not move sideways; along one axis to a point or an edge: Point to Point's `along`); an axis onto an axis (direction and line; circle centres meet); a plane onto a plane with the normals opposite (faces against each other) and origins together (a face's middle). `flip` turns the moved geometry over; `angle` turns about the target axis or normal.

```json
{"type": "scale", "bodies": ["F2.b0"], "point": "origin",
 "scale": {"type": "uniform", "factor": 2}}
```

`scale`: `{"type": "uniform", "factor"}` or `{"type": "non_uniform", "x", "y", "z"}` along the model axes; factors greater than zero. A non-uniform scale turns faces into B-splines (names stay).
