# `measured_parameter`

A timeline feature that keeps one value of what Measure measures in a read-only parameter of its own (kind `reference`), set at its place in the timeline, so that the features after it use the value…

A feature definition of type `measured_parameter` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › measured_parameter](../topics/feature-definitions.md#measured_parameter).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "cmd": "add_feature",
    "def": {
      "parameter": "total_length1 = 389.149 mm",
      "picks": [
        {
          "geometry": {
            "body": "F2.b0",
            "edge": "E{F2:end(r{…})|F2:side(c1[c4,c2])}"
          }
        },
        {
          "geometry": {
            "body": "F4.b0",
            "edge": "E{…}"
          },
          "occurrence": "O1"
        }
      ],
      "type": "measured_parameter",
      "value": "total_length"
    }
  }
}
```

## In the reference

A timeline feature that keeps one value of what Measure measures in a read-only parameter of its own (kind `reference`), set at its place in the timeline, so that the features after it use the value by name and it follows when the measured geometry changes. As a bound length's value, the value belongs to a place in the timeline, not to the marker as an annotation's dimension does. The application's Make Parameter… in Measure adds it (app/COMMANDS.md, "Make Parameter from Measure").

```json
{"cmd": "add_feature", "def": {"type": "measured_parameter",
  "parameter": "total_length1 = 389.149 mm", "value": "total_length",
  "picks": [{"geometry": {"body": "F2.b0", "edge": "E{F2:end(r{…})|F2:side(c1[c4,c2])}"}},
            {"geometry": {"body": "F4.b0", "edge": "E{…}"}, "occurrence": "O1"}]}}
```

- **`parameter`**: the feature's own parameter. A new one is given as `name = value` (or a plain value, which names it `d<n>`); the value is only its start, the recompute sets the measured one. Edits name it (`"total_length1"`, as the `feature` query's `def` gives it); another parameter is refused (`parameter: a measured parameter sets a parameter of its own; …`), and a new value for it is refused as for any reference. Its unit is the document's length unit, its square or cube for an area or a volume, its angle unit for an angle; an edit to a value of another kind (an area instead of a length) gives it the unit of the new kind.
- **`value`**: `length` (one edge), `total_length` (the edges' lengths added), `area` (one face, or a body's surface area), `total_area` (the faces' areas added), `volume` (one body), `diameter` and `radius` (a round edge or face), and between `picks` and `second`: `distance` (across two parallel planes, planar faces or construction planes; between anything else the closest distance, as Measure's main Distance), `minimum_distance`, `angle` (of two planes' normals, 0 to π; of two lines or axes, or a line and a plane, the acute one; kept in radians as every angle of the model, shown in the angle unit), and Measure's Main Distance's other two ([Measure with axes](../topics/measure.md#measure-with-axes)): `axis_distance` (an axis on one side at least: a cylindrical, conical or toroidal face, a circle or an arc, a construction or origin axis; its distance from the other side's axis, straight edge, point or parallel plane, the `measure` query's `axis_distance`) and `maximum_distance` (two cylindrical faces or circular edges with parallel axes: their farthest points across the axes, the query's `max_distance`, only where both points lie on the picks). Of one face or several (Measure's rows of Selection 1's faces): `boundary_length` (their boundary: the edges that bound one face of the picks alone, an edge two picked faces share, a bend's tangent line between them and a seam left out), `outer_boundary` (its outer loop: the longest of the loops on the faces' outer wires) and `inner_boundary` (the other loops, the holes', added); faces of several bodies or placements each body placement's boundary, added. Of one face (Measure's Total boundary length, Outer and Inner of the face) the same three as the `measure` query gives them for it ([Boundary lengths of a face](../topics/measure.md#boundary-lengths-of-a-face): `boundary_length`, `outer_boundary_length`, `inner_boundary_length`; on a curved face the rims that run all the way round are outer); a face without holes is all outer, its `inner_boundary` 0. Of one point: `x`, `y` and `z`, the X, Y or Z of a vertex, a construction point or the origin in the feature's component's coordinates (the design's for the root), signed, the `measure` query's `point`. Between `picks` and `second`: `dx`, `dy` and `dz`, the second point's X, Y or Z minus the first's, of the points the distance is measured between, as Measure's Δx, Δy and Δz: by default the `measure` query's `main_points` (across two parallel planes their gap's points, else the closest ones); with **`along`** `"axis_distance"` the axis distance's points (`axis_points`), with `"maximum_distance"` the farthest points (`max_points`), as Measure's Main Distance chose them. `along` is refused on any other value (`along: … is measured without the points of a distance; …`). Of one sheet-metal body ([A sheet body's Flat Pattern boundary](../topics/measure.md#a-sheet-bodys-flat-pattern-boundary)): `flat_total`, `flat_outer` and `flat_inner`, its Flat Pattern's boundary length, outer and inner, the `measure` query's `boundary_length`, `outer_boundary_length` and `inner_boundary_length`. Every one of these is a length. Of a wing, with `wing` in place of picks, the values under [A wing's values](../topics/feature-definitions.md#a-wings-values).
- **`wing`**: the Wing or the Wing Structure whose value is kept, a feature before this one in the same component; only for a wing's values, which take no `picks`, `second` or `along`.
- **`picks`** (Measure's Selection 1) and **`second`** (Selection 2, only for `distance`, `minimum_distance`, `angle`, `axis_distance`, `maximum_distance`, `dx`, `dy` and `dz`): each `{"geometry", "occurrence"}`, the geometry a face, an edge, a vertex, a body, a construction plane, axis or point or an origin datum ([References to geometry](../topics/references-to-geometry.md)), the occurrence path from the feature's component to the component it is of (empty: the feature's own), placed through the placements at this point of the timeline. A sketch curve or point, a fixed plane or a mount frame is refused, so is a pick twice, a second pick where the value takes none, and several picks for a value of one pick (`length`, `area`, `volume`, `diameter`, `radius`, the `flat_` ones, `x`, `y`, `z`); a pick other than a face for a boundary of faces (`the body has no boundary length: pick faces`), other than a body for a Flat Pattern's (`the face has no Flat Pattern outer boundary length: pick a sheet-metal body`), and other than a vertex, a construction point or the origin for a coordinate (`the face has no X coordinate: pick a vertex, a construction point or the origin`).
- **Measuring.** As the `measure` query measures (the kernel's `measure` and `measure_between`): a pick's sizes on its body's own shape when a rigid motion places it, two picks in one frame. A face or edge a sketch change renamed is found as other features find theirs. The axis distance and the maximum distance are worked out as the `measure` query works them out (the same axes, points and checks), each pick placed in the feature's coordinates. A pick whose body is gone, or that does not give the value (`the face has no length`; `the picks have no axis distance: …`, `the picks have no maximum distance: …`), fails the feature; the parameter keeps its last value and the features that use it keep using that value, as a bound length's. A boundary of faces is worked out from the kernel's `face_set_edges` (the faces' edges, the faces each lies between, its vertices, its length and whether it lies on a face's outer wire), the edges joined into loops where they share a vertex, as Measure's rows work it out. A Flat Pattern's boundary is the body's sheet at this point of the timeline developed with the settings a new Flat Pattern item gets (the blank's sizes are the same with any fixed panel, x axis or side), its loops measured as the Flat Pattern DXF cuts them; a body that is no sheet there (`the body is not a sheet-metal body at this point of the timeline: …`) or whose Flat Pattern cannot be developed (`the Flat Pattern of the body cannot be developed: <the Flat Pattern's reason>`) fails the feature and the parameter keeps its last value.
- **Order.** The value is known only after the feature: a feature before it that uses the name, directly or through other parameters' expressions, is refused with the parameter, the feature and the user named (`total_length1 is what MeasuredParameter1 measures: Extrude1, before MeasuredParameter1 in the timeline, cannot use it (through parameter d3); only features after MeasuredParameter1 can`), as for driven dimensions. Renaming and Where Used… work as for every parameter.
- **Assemblies.** Its picks' occurrence paths follow the operations that change occurrences (Replace Component, moving features between components, copies of occurrences), as a bound length's. Added while a sub-component is active, the feature is in that component's timeline and its paths lead from there: none for the component's own bodies, `"O2"` for a body of the component its occurrence O2 places in it; a path from the root (`"O1/O2"`, as the view picks it) leads nowhere from the sub-component and fails the feature (`… is placed in Root, not in …`). The application makes Measure's paths relative before it adds the feature (app/COMMANDS.md, "Make Parameter from Measure").
- **Undo.** Adding it is one undo step; Undo takes the feature and its parameter away.

#### A wing's values

```json
{"cmd": "add_feature", "def": {"type": "measured_parameter",
  "parameter": "wingspan1 = 0", "value": "wingspan", "wing": "F1"}}
{"cmd": "add_feature", "def": {"type": "measured_parameter",
  "parameter": "structure_mass1 = 0", "value": "structure_mass", "wing": "F2"}}
```

| `value` | What it is | Unit |
|---|---|---|
| `wingspan` | the projected span with the wingtips, of the halves the wing has: from end to end with both, from the root to the end with one | length |
| `planform_area` | the panels seen from above, without the wingtips and as if no section were turned, of the halves the wing has | area |
| `aspect_ratio` | the whole wing's: the span of both halves' panels squared by their area, without the wingtips; the same for one half and for both | none |
| `mean_aerodynamic_chord` | the integral of the chord squared along the span by that of the chord, over the panels, without the wingtips | length |
| `rib_count` | the ribs of the halves that have the structure; the root's rib that both halves share is one | none |
| `spar_length` | the axes of all spars together, of the halves that have the structure | length |
| `structure_volume` | the structure's bodies | volume |
| `structure_mass` | the same by their materials, a plain number of kilograms: expressions have no unit of mass | none |
| `center_of_gravity_x`, `center_of_gravity_y`, `center_of_gravity_z` | of the same bodies, in the coordinates of the wing's component | length |

The first four are given for a Wing and for a Wing Structure, whose wing they are of; the others for a Wing Structure only (`a wing alone has no rib count: choose a Wing Structure`).

The bodies are those of the structure at the feature's place in the timeline, each once: a hole that a feature before it cuts counts, a body it took is gone. Neither the wing the structure is made in nor stock or outlines for the workshop are among them, and one half is not doubled for the other. A body's material is its own, else the one the structure gives it, else its component's default, the design's, else steel. Setting a material makes the values that count it anew, and the features that use them. A structure without mass has no center of gravity: the feature fails in words and its parameter keeps its last value.

The order is that of every measured parameter: the wing, the structure and whatever else is before it cannot use the value, directly or through other parameters (`wingspan1 is what MeasuredParameter1 measures: Wing1, before MeasuredParameter1 in the timeline, cannot use it; only features after MeasuredParameter1 can`), so nothing depends on itself. The application makes them with Inspect › Wing Parameter.
