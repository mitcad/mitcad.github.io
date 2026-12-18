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
- **`value`**: `length` (one edge), `total_length` (the edges' lengths added), `area` (one face, or a body's surface area), `total_area` (the faces' areas added), `volume` (one body), `diameter` and `radius` (a round edge or face), and between `picks` and `second`: `distance` (across two parallel planes, planar faces or construction planes; between anything else the closest distance, as Measure's main Distance), `minimum_distance` and `angle` (of two planes' normals, 0 to π; of two lines or axes, or a line and a plane, the acute one; kept in radians as every angle of the model, shown in the angle unit).
- **`picks`** (Measure's Selection 1) and **`second`** (Selection 2, only for `distance`, `minimum_distance` and `angle`): each `{"geometry", "occurrence"}`, the geometry a face, an edge, a vertex, a body, a construction plane, axis or point or an origin datum ([References to geometry](../topics/references-to-geometry.md)), the occurrence path from the feature's component to the component it is of (empty: the feature's own), placed through the placements at this point of the timeline. A sketch curve or point, a fixed plane or a mount frame is refused, so is a pick twice, a second pick where the value takes none, and several picks for a value of one pick (`length`, `area`, `volume`, `diameter`, `radius`).
- **Measuring.** As the `measure` query measures (the kernel's `measure` and `measure_between`): a pick's sizes on its body's own shape when a rigid motion places it, two picks in one frame. A face or edge a sketch change renamed is found as other features find theirs. A pick whose body is gone, or that does not give the value (`the face has no length`), fails the feature; the parameter keeps its last value and the features that use it keep using that value, as a bound length's.
- **Order.** The value is known only after the feature: a feature before it that uses the name, directly or through other parameters' expressions, is refused with the parameter, the feature and the user named (`total_length1 is what MeasuredParameter1 measures: Extrude1, before MeasuredParameter1 in the timeline, cannot use it (through parameter d3); only features after MeasuredParameter1 can`), as for driven dimensions. Renaming and Where Used… work as for every parameter.
- **Assemblies.** Its picks' occurrence paths follow the operations that change occurrences (Replace Component, moving features between components, copies of occurrences), as a bound length's. Added while a sub-component is active, the feature is in that component's timeline and its paths lead from there: none for the component's own bodies, `"O2"` for a body of the component its occurrence O2 places in it; a path from the root (`"O1/O2"`, as the view picks it) leads nowhere from the sub-component and fails the feature (`… is placed in Root, not in …`). The application makes Measure's paths relative before it adds the feature (app/COMMANDS.md, "Make Parameter from Measure").
- **Undo.** Adding it is one undo step; Undo takes the feature and its parameter away.
