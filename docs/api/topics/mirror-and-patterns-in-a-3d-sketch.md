# Mirror and patterns in a 3D sketch

A 3D sketch has Mirror, Rectangular Pattern and Circular Pattern of its own points and curves, with the transforms of the body commands: a reflection across a plane; moves along one to three directions with a spacing or an extent and a count each; turns about an axis with a total angle and a count, and again about a second axis. The copies are editable points and curves of the sketch, which other relations, dimensions and features use like any other; every solve binds each copy to its original, so the copies follow every edit of the originals and of the pattern's distances and angles (parameters of the sketch) and add no degrees of freedom.

```
{"cmd": "sketch3d.mirror", "sketch": "F1", "entities": ["c1", "c2", "p7"],
 "plane": {"frame": "x"}}
{"cmd": "sketch3d.rectangular_pattern", "sketch": "F1", "entities": ["c1"],
 "directions": [{"along": {"reference": "z"}, "count": 3, "distance": "10 mm"},
                {"along": {"frame": "x"}, "count": 2, "distance": "40 mm", "extent": true}]}
{"cmd": "sketch3d.circular_pattern", "sketch": "F1", "entities": ["c3"],
 "axes": [{"axis": {"reference": {"body": "F2.b0", "edge": "E{…}"}}, "count": 6, "angle": "360 deg"},
          {"axis": {"frame": "x"}, "count": 3, "angle": "90 deg", "symmetric": true}]}
→ {"pattern": "k9", "entities": [...], "points": [...], "curves": [...],
   "constraints": ["k9"], "parameters": [...], "status": {...}}
{"cmd": "sketch3d.edit_pattern", "sketch": "F1", "pattern": "k9",
 "directions": [{"along": {"reference": "z"}, "count": 5},
                {"along": {"frame": "x"}, "count": 2, "distance": "-25 mm"}]}
```

| Command | Fields | Result |
|---|---|---|
| `sketch3d.mirror` | `sketch`; `entities` (points and lines, arcs, circles and splines, `p<n>`, `c<n>`: a curve's points go with it); `plane` (below; the sketch's YZ plane, `{"frame": "x"}`, when left out) | one undo step `Mirror in 3DSketch1`; `pattern` (its id `k<n>`), and the edit's `entities`, `points`, `curves`, `constraints`, `dimensions`, `parameters` and `status` |
| `sketch3d.rectangular_pattern` | `sketch`; `entities`; `directions`: one to three of {`along` (below; the sketch's X, Y and Z axis for the first, second and third when left out), `count` (instances along it, the originals' included), `distance` (value: the spacing, or with `extent` true the distance from the first instance to the last; negative against the direction), `extent`, `symmetric` (the originals in the middle of an odd count)} | as `sketch3d.mirror`'s, `Rectangular Pattern in 3DSketch1` |
| `sketch3d.circular_pattern` | `sketch`; `entities`; `axes`: one or two of {`axis` (below; the sketch's Z axis for the first when left out; the second is needed), `count`, `angle` (value: the total angle; a full turn spreads the instances evenly, a smaller one puts the last at the angle; a full turn when left out), `symmetric`} | as `sketch3d.mirror`'s, `Circular Pattern in 3DSketch1` |
| `sketch3d.edit_pattern` | `sketch`; `pattern` (`k<n>`); a Mirror's `plane`, or a rectangular pattern's `directions`, or a circular pattern's `axes`, as they are to be (a `distance` or `angle` left out keeps its parameter; nothing given changes nothing) | one undo step `Edit Pattern in 3DSketch1`: instances that stay keep their copies and ids, new ones get theirs, those gone take theirs with them |

A plane, direction or axis is `{"frame": "x"}`, `"y"` or `"z"` (the sketch's own axis through its origin; for a mirror the plane through its origin square to that axis: `z` the sketch plane, `x` its YZ, `y` its ZX plane), or `{"reference": …}`: a reference of the sketch's component as the body commands take it ("References to geometry"): an origin plane or axis (`"yz"`, `"z"`, the design's, which a tilted sketch's own are not), a construction plane or axis (`"F5"`), a planar face or an edge (`{"body", "face"}`, `{"body", "edge"}`: a straight edge, or a circular edge's axis), a face of revolution's axis, another sketch's line (`{"sketch", "curve"}`). It is checked as the body patterns check theirs and found in the sketch's frame at every evaluation; a curve of the sketch itself is refused, since its solve moves it.

- **Copies.** A reflection turns an arc's sense: its copy runs from the image of the original's end to the image of its start about the image of its normal. Copies of arcs and circles have free normals (the image of a frame axis is no frame axis in general); a circle's copy keeps its original's radius and the image of its normal; an open fit-point spline's copy has free ends held at the images of the original's end tangents, so a tangency or a dragged tangent of the original carries over. Points the originals share are shared in each copy. Ellipses, elliptical arcs, texts and reference curves are refused in words.
- **Bindings.** The solver's `Image` (a copy point the image of its original under the instance's rigid map, three linear rows; an arc copy's end two, across its radius), `ImageNormal` and `ImageTangent` relations, owned by the pattern; each solve starts the copies at the images of their originals, so a copy stays on its original's branch.
- **Deleting.** Deleting an original deletes its copies; deleting a copy takes it out of its instance, also when the pattern is edited later (below); `sketch3d.remove` of the pattern's `k<n>` removes the pattern and leaves its copies, unbound.
- **Convert to 2D.** A 3D sketch in its sketch plane converts with its patterns' copies as geometry of the 2D sketch, no longer bound; a note says so for each.

The definition keeps them in `patterns` of the `spatial_sketch` (`{"id": "k9", "type": "rectangular_pattern", "directions": [...], "originals": ["c1"], "copies": [...]}`); older files have none.
