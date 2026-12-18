# `construction_plane`

Named `Plane1`, `Axis1`, `Point1`; they make no bodies.

A feature definition of type `construction_plane` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › construction_plane, construction_axis, construction_point](../topics/feature-definitions.md#construction_plane-construction_axis-construction_point).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "definition": {
      "distance": 10,
      "plane": "xy",
      "type": "offset"
    },
    "type": "construction_plane"
  }
}
```

## In the reference

```json
{"type": "construction_plane", "definition": {"type": "offset", "plane": "xy", "distance": 10}}
```

Named `Plane1`, `Axis1`, `Point1`; they make no bodies. Their result is a datum, which follows parameter edits and is cached like a body.

A construction plane may take the faces, edges and vertices its definition names from bodies of other components: `"links": {"F2.b0": {"source": "O1", "target": ""}}` (an `OccurrenceLink` per body, as an extrusion's `object_links`, Geometry of other components) reads the body in its component and moves it into the plane's coordinates by the occurrences' placements at the plane's point of the timeline, so that a midplane between faces of two components lies where the design places them and follows when they move. Without a link another component's body is out of reach and the plane fails.

Construction axes and points take the same `links`: an axis through an edge of another component, a point at its vertex, an axis or point on its face are read in that component and moved into the axis's or point's coordinates by the placements, so that they lie where the design shows the geometry and follow when its occurrence moves. The application's Construct commands send a link for each face, edge or vertex picked in an occurrence of another component than the one the datum is made in (the active one, or an edited datum's own), with `target` the occurrence the view shows that component at, so the other component does not have to be activated.

A construction plane, axis or point of another component is made in that component's coordinates, so without a link a construction feature that names one in its definition (`"plane": "F5"`) is refused, as any feature using another component's sketch or construction geometry (F6: "Plane1 is in Motor; a feature of Frame cannot use it"). `"datum_links": {"F5": {"source": "O1", "target": "O2"}}` (an `OccurrenceLink` per datum feature) lets it through and moves the datum into the plane's, axis's or point's coordinates by the placements, as `links` moves a body, so that an offset plane from another component's plane or an axis through its axis lies where the design shows it and follows when its occurrence moves. A link whose source occurrence shows another component than the datum's is refused ("Plane1 is in Motor, not in Frame, where the link O2 leads"; at recompute, after later edits, the feature fails). The application's Construct commands send a link for each construction datum of another component than the one the new datum is made in. The links follow reparenting, copies and moves as `links` do and count as references for the design policy.

A sketch of another component named in the definition (a sketch line, point or path, `{"sketch": "F3", "curve": "c1"}`) is likewise made in its own component's coordinates and refused without a link (F6). `datum_links` takes a link keyed by the sketch too (`"datum_links": {"F3": {"source": "O1", "target": "O2"}}`): it lets the sketch through, and the sketch's frame is moved by the placements, its curves and points with it, so an axis along another component's sketch line, a point at its sketch point or a plane along its sketch curve lies where the design shows that sketch. A link whose source shows another component than the sketch's is refused as for a datum. The Construct commands send a link for each sketch of another component.

| Feature | `definition.type` | Fields | Result |
|---|---|---|---|
| plane | `offset` | `plane`, `distance` | the plane moved along its normal |
| plane | `angle` | `line`, `angle`, `plane` | through the line, the plane turned about the line (right-handed) |
| plane | `tangent` | `face` (cylinder or cone), `angle`, `plane`, `offset` (optional) | touching the face where the plane's normal, turned about the axis, leaves it; `offset` (mm, slot `definition.offset`; missing is 0) moves it along its normal: positive away from the face, negative into it |
| plane | `midplane` | `plane1`, `plane2` | halfway (parallel: the first's normal) or the bisector with normal n1 - n2 |
| plane | `two_edges` | `line1`, `line2` | lines in one plane; normal d1 × d2 |
| plane | `three_points` | `point1`, `point2`, `point3` | normal (p2 - p1) × (p3 - p1), x along p2 - p1 |
| plane | `edge_and_point` | `line`, `point` | normal d × (p - o) |
| plane | `tangent_at_point` | `face` (a face, or a plane: an origin plane, a construction plane or a fixed plane, which stands for a planar face), `point`, `offset` (optional) | tangent where the face is nearest to the point; `offset` as for `tangent`, along the face's outward normal (on a plane: that plane through the point's projection onto it, its normal the plane's normal, and `offset` along that normal) |
| plane | `along_path` | `path`, `distance`, `physical` | normal to the path at a fraction (slot `definition.fraction`, unitless) or with `physical` at a length in mm (slot `definition.distance`); a path is edges, a sketch curve, a fixed line or `{"sketch": "F1", "curves": ["c1", "c2"]}`, two or more lines and arcs of a sketch joined end to end, running from the free end of the first listed curve (the first curve's own direction round a closed chain); a corner takes the tangent of the curve before it |
| plane | `normal_at_point` | `path`, `point` | normal to the path where it is nearest to the point |
| plane | `fixed` | `origin`, `x_axis`, `y_axis` (numbers) | a non-parametric plane (`setByPlane` in .f3d designs, the importer's fallback) |
| plane | `offset_through_point` | `plane`, `point` | parallel to the plane through the point (the plane's frame moved along its normal) |
| plane | `flange_wall` | `origin`, `x_axis`, `y_axis` (numbers) | the wall of the sheet-metal flange whose profile sketch lies on it, worked out again at every recompute ("A flange's profile sketch"); the numbers until a flange names such a sketch |
| plane | `perpendicular_at_point` | `face` (a face or a plane, as for `tangent_at_point`; on a plane: through the point's projection onto it, containing its normal), `point`, `angle` (optional), `reference` (optional) | square to the face where it is nearest to the point: through that face point, containing the face's outward normal there (its `y_axis`), its `x_axis` along the reference direction projected onto the face's tangent plane at the point and turned about the normal by `angle` (radians, right-handed; slot `definition.angle`, missing is 0); the normal is x × y. `reference` is an axis, a straight or circular edge, a sketch line or a face of revolution (its line's direction) or a plane or planar face (its normal); without one, the first of the origin axes X, Y, Z that is not along the normal. A reference along the normal is refused. Planar, cylindrical, conical, spherical, toroidal and free-form faces |
| axis | `circular_face` | `face` (cylinder, cone, torus) | its axis (along its largest component) |
| axis | `perpendicular_at_point` | `face` (a face or a plane, as for `normal_to_face_at_point`), `point` | the face normal at the face point nearest to the point (on a plane: through the point's projection onto it, along its normal) |
| axis | `normal_to_face_at_point` | `face` (a face, or a plane: an origin plane, a construction plane or a fixed plane, which stands for a planar face), `point` | through the point, along that normal |
| axis | `two_planes` | `plane1`, `plane2` | their intersection, along n1 × n2 |
| axis | `two_points` | `point1`, `point2` | from the first to the second |
| axis | `edge` | `edge` (a line) | along the edge |
| axis | `fixed` | `origin`, `direction` | a non-parametric axis |
| point | `point` | `point` | a vertex or another point |
| point | `two_edges` | `line1`, `line2` | where the lines (extended) meet |
| point | `three_planes` | `plane1`, `plane2`, `plane3` | their common point |
| point | `center` | `entity` (circle edge, sphere or torus face) | its centre |
| point | `edge_and_plane` | `line`, `plane` | where the line meets the plane |
| point | `along_path` | `path`, `distance`, `physical` | as the plane along a path |
| point | `fixed` | `point` | a non-parametric point |
| point | `face_offset` | `at` (a placement's face form) or `face` with `near`, `offset` | a base on a plane or a face moved `offset` along the normal there |
| point | `coordinates` | `frame`, `x`, `y`, `z` | along the axes of the component's origin or a frame |

An edge is a line where it runs straight, whatever curve the kernel stores it as: a B-spline or Bezier edge whose poles lie within 1e-6 mm of the segment between its ends is a line to `line`, `line1`, `line2` and `edge` (the kernel's `edge_geometry`), as a planar spline face is a plane to `plane`. The straight edges and planar walls of a sheet body with a bend (a Fold, a Convert to Sheet Metal with bends) are such splines, so datums on them work as on a solid's and follow the sheet when it changes (each datum on a converted plate, a converted channel and a folded sheet, within 1e-6 mm, after the plate's length and the fold's angle change too).

A face that is not flat (a bend's surfaces, the side of a bend whose boundary is not square to the bend line) stays refused: `face … is not planar (bspline)`.

The walls of holes in a sheet body with a bend are such B-spline cylinders and their rims B-spline circles once a sheet feature (a Hole, a Flange) has rebuilt the body, also where the hole was cut by Sketch + Extrude Cut.

Fractions and lengths beyond a path's ends continue straight along the end tangent. A plane's frame (`x_axis`, `y_axis`) is what a sketch on it uses: offsets and angles move the reference frame; other planes take the model X axis projected onto them (Y when X is along the normal). Inputs that do not fit (parallel lines, collinear points, lines that pass each other) fail the feature with a message. The `preview` of a construction feature adds its `datum`.
