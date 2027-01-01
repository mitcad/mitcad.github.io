# Measure

| Query | Fields | Result |
|---|---|---|
| `measure` | `a`, `b` (optional) selections ([Selections by names and as entities](../topics/measure.md#selections-by-names-and-as-entities)); `a_at`, `b_at` (optional, where a click hit each pick, [Where a pick was clicked](../topics/measure.md#where-a-pick-was-clicked)); `face_range` (optional, two faces, [Bounded face separation](../topics/measure.md#bounded-face-separation)); `explode` (optional, [Measure in an exploded view](../topics/measure.md#measure-in-an-exploded-view)) | `a`, `b`: `kind` and `volume`, `area`, `length`, `point`, `circle` {`center`, `axis`, `radius`, `sweep`}, `wall` {`diameter`, `radius`} of the cylindrical face a closed edge that is no circle goes round ([Measure in the design](../topics/measure.md#measure-in-the-design)), `axis` {`origin`, `direction`} ([Measure with axes](../topics/measure.md#measure-with-axes)), `plane` {`origin`, `normal`} of a planar face or a datum plane (the middle of the face on its plane, the normal out of the material), `line` {`origin`, `direction`} of a straight edge or sketch line (its start and the unit direction to its end), a face's `boundary_length`, `outer_boundary_length`, `inner_boundary_length` ([Boundary lengths of a face](../topics/measure.md#boundary-lengths-of-a-face)), a sheet body's `flat_pattern` ([A sheet body's Flat Pattern boundary](../topics/measure.md#a-sheet-bodys-flat-pattern-boundary)), a toroidal face's `torus` ([A toroidal face's ring](../topics/measure.md#a-toroidal-faces-ring)), `occurrence` (the path resolved, by ids, for a selection that gave one), `at` (for a pick with a click) as they apply; with `b` also `between`: `main` (`"offset"` or `"distance"`), `main_points` (the main dimension's two endpoints), `distance` (the finite shapes' minimum), `on_a`, `on_b`, `inside`, `angle` (null unless both have a normal, a direction or an axis), `offset` (only for two parallel planes, [Measure in the design](../topics/measure.md#measure-in-the-design)), `axis_distance`, `axis_points`, `center_distance`, `max_distance`, `max_points` (two round picks with parallel axes, their farthest points across the axes) ([Measure with axes](../topics/measure.md#measure-with-axes)), `maximum_distance` (with `face_range`) |

The distance between an extrusion's end face and a datum plane, and the area of the end face:

```json
{"query": "measure", "a": {"body": "F2.b0", "face": "F2:end(r{c1})"}, "b": {"datum": "xy"}}
```

- Units: mm, mm², mm³, radians.
- Volumes, areas and centres are integrated as [How volumes and areas are computed](../topics/physical-properties.md#how-volumes-and-areas-are-computed) says.
- Kernels without an analysis answer with an error (`the geometry kernel does not support …`).
- Two planar faces in parallel planes are measured from a few points of each (a point inside it, its vertices) whose foot on the other's plane lies in the other face: the gap of the planes, with that point and its foot as the closest points, instead of the general distance of every edge and vertex of the two faces; when no such point is found, the general distance. Measurement objects take the same way.
- The application's Measure and the selection card send each pick's occurrence and the explode view shown.

## Selections by names and as entities

A selection is one of:

- **Fields:** `{"body": "F2.b0"}` with an optional `"face"`, `"edge"` or `"vertex"`, or `"opening"` and `"at"` (one open edge, below), `{"datum": "F5"}` (a construction feature, or an origin datum), or `{"sketch": "F4", "curve": "c3"}` or `{"sketch": "F4", "point": "p1"}` (a sketch's curve or point, below), each with an optional `"occurrence"` ([Measure in the design](../topics/measure.md#measure-in-the-design));
- **an entity** as `ui_state` lists the selection (below);
- **text:** `"Body1"`, `"F2.b0"`, `"Body1/F2:end(r{c5})"`, `"xy"`, `"F5"`.

- **Occurrence paths by names.** `occurrence` is a path from the root by occurrence ids (`"O1/O4"`), by the occurrences' names as the `components` query gives them (`"Arm:1/Pin:2"`), or both mixed (`"O1/Pin:2"`); spaces around the `/` do not matter. A name matches in any case, and a component's name alone (`"Arm/Pin:2"`) matches its occurrence where that component is placed only once. The answer gives the path resolved, by ids: `a.occurrence` and `b.occurrence` (`"O1/O4"`) for each selection that gave one. A name that matches nothing where the path has got to is refused with the occurrences there (`invalid occurrence path “…”: there is no occurrence Block:9 in Assembly; its occurrences are O1/O2 (Assembly:1/Block:1), O1/O3 (Assembly:1/Block:2)`), and one that matches several likewise (`'Block' in Assembly is any of …`).
- **Errors name the placements.** A body or construction feature of a component placed more than once, without an occurrence, is refused with each path that places it and its names (`Plane1 is in a component placed 3 times: O1/O2 (Arm:1/Pin:1), O1/O3 (Arm:1/Pin:2), O1/O4 (Arm:1/Pin:3); give one as occurrence`). An occurrence that does not place it, a path through the wrong parent (`Pin:2 is placed in Arm, not in …`) and an occurrence that does not exist (`occurrence O9 does not exist`) are refused with the same list (`…; Plane1 is placed at O1/O2 (Arm:1/Pin:1), …`); a root body or datum given another occurrence: `… is in the root: give no occurrence, or ""`. At most ten paths are listed, then `… and n more; the instances query lists them`. [Measurement objects](../topics/measurement-objects.md)' picks are placed by the same code and refused with the same texts, and a body of Section Analysis's shapes (`section`, `clip`) given an occurrence that does not own it lists the paths that do.
- **Origin datums by name.** `datum` (and a text selection) takes the origin datums by id or name in any case: `"xy"`, `"XY"`, `"xz"`, `"yz"`, `"x"`, `"y"`, `"z"`, `"origin"`; with `occurrence` it is that occurrence's own origin datum. Anything else that is no construction feature is refused as `invalid datum top: a construction feature ("F5") or an origin datum ("xy", "xz", "yz", "x", "y", "z", "origin")`. The `datum` query takes them the same way.
- **The entity form.** A selection can be an entity as `ui_state` lists the selection and `ui_select` takes it: `kind`, `owner`, `name`, `occurrence` (its `geometry`, `reference` and `text` are taken and not used, so an entity can be passed on unchanged). `face`, `edge` and `vertex` are `{"body": owner, kind: name}`, `body` is `{"body": owner}`, `plane`, `axis` and `point` are `{"datum": owner}` (`name` empty), each with the entity's `occurrence`; so `{"kind": "point", "owner": "origin", "name": "", "occurrence": "O1/O3"}` is that occurrence's origin point. `sketch_curve` and `sketch_point` are `{"sketch": owner, "curve" | "point": name}`. Other kinds (profiles, components, sketches, features) are refused (`a sketch entity cannot be measured: …`), as is an entity that also gives `body`, `face`, `edge`, `vertex`, `datum`, `opening`, `at`, `sketch`, `curve` or `point`.
- **One open edge of a surface body.** An edge of one face only, on the open boundary of a surface body, has no name. It is given by the opening it lies on, as a definition names one (`faces`, the faces the opening's edges bound, and `index` among the openings along the same faces, 0 when left out), and a point `at`, in the coordinates of the body (its component's), that picks the opening's nearest edge: `{"body": "F2.b0", "opening": {"faces": ["F2:side(c1)"], "index": 1}, "at": [20, 0, 10]}`, with an optional `occurrence`. It is `a` or `b` as any edge is and answers as one: `kind` `"edge"`, `length`, a round one's `circle` and `axis`, and `between` with the distance, the angle and the rest. The entity form takes it as the view names it, `kind` `"edge"` and the `name` `{"at": [...], "opening": {...}}`. The exact edge is measured (a copy of that edge alone), and the body stays as it is. An opening the body does not have is refused (`the surface has no open edge where it was picked: pick the edge again`), and so is an `opening` without `at` or the other way round. A Measured Parameter and the annotations take named picks only.
- **A sketch's curve or point.** `{"sketch": "F4", "curve": "c3"}` or `{"sketch": "F4", "point": "p1"}`, with an optional `occurrence`, is `a` or `b` as any other pick, where the sketch as last solved has it: a curve answers as an edge, a point as a vertex, and `between` has the distance, the angle, `axis_distance` and `center_distance` as for a body's edges and vertices. The exact curve is measured. A curve or point the sketch does not have is refused (`Sketch1 has no solved c99`). The selection card shows a pair of sketch picks from it.

## Measure in the design

The `measure` query measures every selection where the design shows it, as Section Analysis cuts each occurrence (`world`):

- **Occurrence.** A selection given as fields takes an optional `occurrence`: the path of occurrences from the root that places its body or datum (`"O1/O4"`; `""` or none for the root). The body is placed by that path's transform (the body is not changed): a selection alone, and two of one placement, are measured on the body as it is and their points, circles and closest points moved by the transform when it is a rigid motion; otherwise, and for two placed apart, on a moved copy. A datum is placed likewise (a construction feature's datum is in its component's coordinates; an origin datum with an occurrence is that occurrence's origin). The path can also name the occurrences (`"Arm:1/Pin:2"`, [Selections by names and as entities](../topics/measure.md#selections-by-names-and-as-entities)). Without `occurrence`, a body or construction feature of a component placed exactly once is placed there; one placed more than once is refused with the paths that place it (`body F4.b0 is in a component placed 2 times: O1/O2 (Assembly:1/Block:1), O3/O2 (Assembly:2/Block:1); give one as occurrence`), and an occurrence that does not place it as well (`occurrence O1 does not place body F4.b0; body F4.b0 is placed at O1/O2 (Assembly:1/Block:1), …`). Text selections (`"Body1/…"`, `"F5"`) take the only placement the same way. The root's bodies and datums are measured without a copy.
- **Design coordinates.** `point`, `circle.center` and `circle.axis` of each selection and `between`'s `on_a`, `on_b`, `main_points`, `distance` and `angle` are in the design's coordinates; lengths, areas and volumes do not change with the placement.
- **Round items stored as splines.** An edge within 1e-6 mm of a circle and a face within 1e-6 mm of a cylinder or a sphere have the `circle` of the exact one, whatever curve or surface the kernel stores them as (the walls and rims of holes in a rebuilt sheet body, some imported ones); a spline edge's `sweep` is the angle between its ends, 2π where they meet. So a measurement's `diameter` and `radius` and a Measured Parameter's take them too. A curve farther from a circle has no `circle`: the line where a hole leaves a curved face or a slanted plane is in general none.
- **A rim that is no circle.** A closed edge that is neither straight nor a circle and goes once all the way round the only cylindrical face beside it has that face's size as `wall` {`diameter`, `radius`}, beside its `length`: how wide the hole is (a face stored as a spline counts within 1e-6 mm of a cylinder). The values are the face's own, nothing is fitted to the edge. They are not in `circle`, so that no reader takes the edge for a circle: it has no centre, no axis, no `center_distance` or `axis_distance`, and no Measurement or Measured Parameter of a diameter. An edge between two cylindrical faces (crossing holes) has its `length` alone, as which diameter is meant is not known; so has one that closes beside the axis or is one of several pieces of a rim.
- **Offset.** When both selections are planes — planar faces (the face's plane as the kernel gives it) or datum planes — and their normals are parallel or opposite within 1e-6 rad (the assembly constraints' tolerance), `between` also has `offset`: the distance between the two planes along the normal, in mm and never negative. The closest `distance` stays: it is longer than the offset when the faces do not overlap across the normal. Planes that are not parallel, and bodies, edges and vertices, have no `offset`.
- **Main result.** `between.main` is `"offset"` for these parallel planar pairs, otherwise `"distance"`. `distance` and `on_a`/`on_b` are always the finite shapes' closest-point measurement. `main_points: [[x,y,z], [x,y,z]]` gives the main dimension's endpoints in design coordinates. For a plane gap they are perpendicular to the planes: the closest common projection when minimum and gap agree within 1e-6 mm, otherwise the first face's middle (or datum origin) and its foot on the second plane. `mitcad-cli measure` and text analysis label the selected value `Distance: … mm (main: offset|distance)` and add `Minimum distance` only when it differs by more than 1e-6 mm; the text output keeps the Offset line.
- **The app.** Measure sends each pick's occurrence, labels the main value **Distance**, adds **Minimum distance** immediately below only when distinct, and draws the line between `main_points`. The selection card sends the occurrence too.

A side placement's Offset is measured this way: a profile placed on the side of an upright one from end A or end B with Offset 100 (a typed `100` is 100 mm) has its face nearer that end 100 from the end's plane, and from the middle its middle 100 past the target's middle, at every turn (*Side placements*; a tilted part's Offset is to its foot's long point, *Tilt*).

## Measure in an exploded view

The `measure` query takes `"explode": {"name": <view>, "time": <seconds>}` (no `time`: every step done; [Exploded views](../topics/exploded-views.md)): each pick is measured where the view shows it, a body by its occurrence's explode motion (or its own, a body of the view's component), a datum with its occurrence; distances, angles, axes, planes and points are in the design's coordinates as shown. What the view does not move is measured where the design has it. A view that is not there is refused (`there is no explode view Gone`). The application's Measure and selection card send the view shown (app/COMMANDS.md "Exploded views").

## Measure with axes

The model takes each pick's geometry from the kernel's descriptions, places it by its occurrence ([Measure in the design](../topics/measure.md#measure-in-the-design)) and works out the rest itself (which the measured parameter shares):

- **Axis.** A selection with an axis gets `axis`: `{"origin": [x, y, z], "direction": [dx, dy, dz]}` in the design's coordinates, the direction a unit vector. Planar faces, straight edges, vertices, spheres and bodies have none.
- **Angle.** `between.angle` is the kernel's where it has one (two planar faces' normals 0 to π, straight edges, a straight edge and a planar face); otherwise for every pair with a normal (a planar face, a datum plane), a direction (a straight edge) or an axis: two axes or an axis and an edge 0 to π/2, an axis against a plane 0 to π/2 from the plane. Null when either has none (a vertex, a body, a sphere).
- **Axis distance.** With an axis on one side at least, `axis_distance` (mm) and `axis_points` (`[on a, on b]`): another axis or a straight edge's line — parallel within 1e-6 rad: their distance, from `a`'s axis point (or its foot on `a`'s axis) across; skew: the common perpendicular's length and ends; meeting: 0 and the point twice; a vertex, a construction point or a sphere's centre: the perpendicular distance from the axis and the foot; a plane parallel to the axis: the offset, from the axis point to its foot on the plane; a plane across the axis: no distance (its `angle` tells). The closest `distance` stays (between the surfaces of two cylinders, not their axes).
- **Centre distance.** Two circles or arcs: `center_distance`, the distance of their centres.
- **Maximum distance.** Two round picks (each a cylindrical face, or a circle or an arc) whose axes are parallel within 1e-6 rad: `max_distance` (mm) and `max_points` (`[on a, on b]`), their farthest points across the axes: in a cross-section square to the axes, each point beyond its own axis away from the other on the line through both axes, so that `max_distance` is the axis distance and both radii. The cross-section is a circle's plane (two circles must lie in one plane within 1e-5 mm), else the one through `a`'s axis point, where `axis_points` measures; coaxial picks are measured along a fixed direction square to the axis. Given only where both points lie on the picks (within 1e-5 mm of the face, the kernel's nearest point of every piece of its name; within an arc's sweep): a partial face or an arc that does not reach there, a cone, a torus, an axis, skew axes or circles in different planes get none, nothing approximated. Not the face range's `maximum_distance` (the largest gap of two planar faces, [Bounded face separation](../topics/measure.md#bounded-face-separation)). The main distance stays `main`'s; the application's Measure can show this one or the axis distance as its main row (*Measure: Main Distance*).
- **Text.** The text form (`mitcad-cli analysis`, `mitcad-cli measure`) adds `axis through [..] along [..]` to a selection's line and `Axis distance: <d> mm, from [..] to [..]`, `Centre distance: <d> mm` and `Maximum distance: <d> mm, from [..] to [..]`.

The app shows the axes and draws them (*Actions and tools*).

## Boundary lengths of a face

The answer for a single face has `boundary_length`, in mm: the face's outer boundary and every hole's boundary added together, each edge once; a seam (where a closed surface such as a cylinder's meets itself) and a degenerated edge (a cone's apex) bound nothing and are left out. Measure shows it as **Total boundary length**. The circle's `sweep` (2π for a full circle) tells a trimmed arc from a full circle; its chord is `2 · radius · sin(sweep / 2)`.

A single face with at least one hole, planar or curved (cylindrical, conical, spherical, toroidal and free-form faces), also has two numbers in mm: `outer_boundary_length`, the length of the face's outer boundary, and `inner_boundary_length`, the boundaries of all its holes added together. They follow `boundary_length`'s rules (each edge once; seams and degenerated edges left out; an edge that the outer boundary shares with a hole counts as outer), so the two add up to `boundary_length`. A face without holes (a band, a whole ball), an edge, a body and several faces have neither.

- **A planar face** (a face that lies in a plane, a flat spline face too: an imported face, a sheet body's wall): the outer boundary is its outer wire, the holes every other wire.
- **A curved face**: the wires do not tell the outline from the holes (a hole that crosses the surface's seam shares a wire with the band's rims), so the face's boundary is traced into closed loops: each wire's edges in the order the face runs them, cut where an edge bounds nothing (a seam, a pole), the pieces joined end to start again (the two halves of a hole across a seam make one loop). Each loop is followed in the surface's parameters, each edge moved by whole periods to go on where the one before it ended:
  - a loop that ends whole periods from where it began runs round the surface and goes through: **outer** (both rims of a full cylindrical band or a cone's frustum, the ends of a ring's segment, a ring round a sphere's pole);
  - a loop that closes on itself is **outer** when the face lies inside it (the outline of a trimmed wall) and **inner** when the face lies outside it (the rim of a cutout), as the face's own orientation runs its loops. A closed surface bounded only by cutouts (a ball or a ring with holes drilled into it) has `outer_boundary_length` 0. A curved face whose boundary does not close into loops (an edge inside the face) has neither field.

`mitcad-cli measure` prints them after the boundary length (`outer boundary length … mm, inner boundary length … mm`). Measure shows them as **Outer** and **Inner** under **Total boundary length** (*Measure: a planar face's Outer and Inner*).

```json
{"query": "measure", "a": {"body": "F1.b0", "face": "F1:top"}}
→ {"a": {"kind": "face", "area": 537.168…, "boundary_length": 137.699…,
         "outer_boundary_length": 100, "inner_boundary_length": 37.699…, …}}
{"query": "measure", "a": {"body": "F1.b0", "face": "F1:side0"}}
→ {"a": {"kind": "face", "boundary_length": 316.104…,
         "outer_boundary_length": 237.079…, "inner_boundary_length": 79.025…, …}}
```

## A sheet body's Flat Pattern boundary

The answer for a whole body (`{"body": …}`, its entity form `{"kind": "body", …}` or its name) that is a sheet-metal body at the marker has `flat_pattern`, the lengths of its developed blank's boundary in mm:

- `outer_boundary_length`: the outer contour of the blank (of each piece of material, added together): the outer cutting perimeter;
- `inner_boundary_length`: its holes and cut-outs added together;
- `boundary_length`: the two added.

They are the lengths of the contours the Flat Pattern DXF cuts (`CUT_OUTER` and `CUT_INNER`), read from the developed outline the developed solid (`flat_pattern_shape`) is made of: each region's first contour is outer, its others inner, consecutive pieces of one line or circle joined, a Tear's slit closed across its mouth and counted once as its cut line, as the drawing writes it. Bend lines, tangent lines, facet lines, beads and forms are no boundary. Lines, arcs and circles are exact; an ellipse or spline contour is measured along the curve. The pattern is developed with the Flat Pattern item's settings, or, for a sheet without an item, with those a new item gets, as an export takes them. A sheet whose Flat Pattern cannot be developed has `flat_pattern` with `refusal`, the Flat Pattern's own words why (*the Flat Pattern of Bracket is invalid: …*), and `detail`, the agent's text with the ids, where it says more. A body that is no sheet, a face, an edge, a vertex and a datum have no `flat_pattern`. On a folded part an edge across a bend is an arc of the inner or outer skin, whose length is not the bend's developed length: only these values are the blank's.

```json
{"query": "measure", "a": {"body": "F3.b0"}}
→ {"a": {"kind": "body", "volume": …, "area": …,
         "flat_pattern": {"outer_boundary_length": 382.619…,
                          "inner_boundary_length": 31.415…,
                          "boundary_length": 414.035…}}}
```

Measure shows them under Bodies as the group **Body 1: Flat Pattern** with **Total boundary length**, **Outer** and **Inner** (*Measure: face sets with Tangent Chain and a sheet's Flat Pattern*).

## A toroidal face's ring

A toroidal face has `torus` besides its area and its `axis`:

```json
"torus": {"major_radius": 25, "tube_radius": 5, "outer_diameter": 60,
          "inner_diameter": 40}
```

- The values describe the face's supporting torus (its `Torus { major_radius, minor_radius }`), in mm in the design's sizes: `outer_diameter` is twice the sum of the major and the tube radius, `inner_diameter` twice their difference, as a drawing's silhouette circles of a torus seen along its axis are. A trimmed face (a fillet's or a rounding's part of a ring) or an imported one gives its whole ring; `tube_radius` is then the rounding's radius.
- A ring without an opening (its major radius not larger than its tube radius by more than 1e-7 mm) has no `inner_diameter`.
- A face placed by an occurrence keeps its sizes (a rigid motion or a mirror); a scaled placement is measured on the placed shape.
- Other picks (cylindrical faces, circular edges, spheres) have no `torus`. The text form adds `inner diameter`, `outer diameter` and `tube radius` to the face's line.

Measure's panel and the selection card show them as *Inner diameter*, *Outer diameter* and *Tube radius* in the design's length unit.

## Where a pick was clicked

The answer gives each such pick an `"at"` in the design's coordinates, placed as the pick is measured: by its occurrence and the explode view shown (`explode`). A datum is made where it is in the design, so its click is answered as given. Measure's callout of the last pick points there.

```json
{"query": "measure", "a": {"body": "F4.b0", "face": "F4:end(r{c1})", "occurrence": "O1/O2"},
 "a_at": [10, 5, 20]}
→ {"a": {"kind": "face", "area": 400, "boundary_length": 80, "at": [88, 35, 61], …}}
```

## Bounded face separation

The query accepts optional `"face_range": true` with two face selections `a` and `b`. Without it the result has no maximum. With it, `between.maximum_distance` is either the exact **symmetric Hausdorff distance**, in mm, or `null` when that maximum is unavailable. This is the largest nearest-face gap in either direction: `max(max(p in A) min(q in B) |p-q|, max(q in B) min(p in A) |p-q|)`. It is not the largest distance between an arbitrary pair of points. Matching parallel plates therefore have the same minimum and maximum, without including a plate's diagonal.

The maximum is given for two bounded convex planar polygon faces, each having one closed wire of straight edges and no holes. Distance to a convex face is convex, so a polygon's vertices contain its maximum. Curved, concave, holed or unresolved/multi-piece faces return `null` for this optional maximum; no sampled or supporting-plane substitute is used. The ordinary exact `between.distance` and closest points remain available even when the maximum is unavailable. Missing `b` and non-face selections are refused.

Both faces are resolved with their occurrence placements, just as the ordinary measure query. Supporting planes that intersect outside the selected faces do not turn the bounded minimum into zero; touching or intersecting bounded faces do have minimum zero. `offset` means perpendicular separation of parallel supporting planes. The idle selection card requests this query automatically for exactly two faces, and without `face_range` for any other two picks.

The selection UI test covers both Qt layouts, unchanged picks after a placement edit, document units, unavailable maxima, one-face selection and clearing.
