# `sketch_surface`

Gives a sketch's points on the face it lies on, front and back, for the view and the pointer.

A query of [Sketch commands › Sketches on cylindrical and conical faces](../topics/sketch-commands.md#sketches-on-cylindrical-and-conical-faces). Asked as `{"query": "sketch_surface", …}`.

## Fields

The reference's text below describes its fields.

## Example

The reference has no example of it.

## Refusals and errors

- `upright` is ignored (the sketch is upright on the face); a `frame`, a `placement` (`offset`, `x`, `y`, `angle`, `flip`) and a plane of another component (`occurrence`) are refused.
- A face that is neither cylindrical nor conical fails the sketch, its place the face.
- Thin walls (`an extrusion of a sketch on a curved face has no thin walls`), `wrap`, `direction` and another start are refused, each in its own words.
- **Emboss** without a `face` raises or sinks them on the sketch's face (`depth`, `mode`, `taper_angle`, and `along_axis`, `around_angle`, `rotation_angle` moving them on the face, as on a wrap); a `face`, `projection` or `direction` of its own is refused.
- A `direction` is refused.
- Other features that take a sketch's profiles (Revolve, Sweep's profile, Loft, Patch, Hole, ...) and those that grow from its curves in their plane (ribs, webs, thin walls, surface extrusions) refuse a developed sketch: its profiles and curves lie in no plane.

## In the reference

It is a normal 2D sketch for the solver, its tools, constraints and dimensions; its coordinates are the face's *developed* coordinates:

- **A cylinder:** x is the length around the face at its radius (the arc length), y the distance along its axis. A line along y is a line along the face, a line along x a circle (an arc) around it, a slanted line a helix; lengths and angles on the face are the sketch's.
- **A cone:** its development, the cone unrolled flat about its apex (lengths and angles on the face are the sketch's): y runs along the generator under the sketch's origin, the apex lies on the sketch's y axis, a line through the apex is a generator and an arc about it a circle around the cone.

`plane` in `sketch.create` (and `sketch.redefine_plane`) takes `{"face": "F2:side(c1)", "body": "F2.b0", "developed": {"angle": 0.5}}` (`body` optional, `angle` radians, default 0) for a cylindrical or conical face of the bodies before the sketch:

- **Where the sketch lies** is found again from the face at every evaluation, so it follows the face's radius, length, place and angle as a sketch on a planar face follows its face. The sketch's y axis runs along the face's axis, counted towards the design's +Z (else +Y, else +X, as Emboss's Along Axis counts); its origin is at the face's low end along that direction (a cone's at its other end when the low end is the apex), at `angle` about the axis from the reference direction across it (the design's X axis across the axis, else its Y axis), turned right-handed about the sketch's y axis. Its x axis runs to the right as the face is seen from outside the material (from the axis for a bore's wall), so a text reads the right way on the face.
- `upright` is ignored (the sketch is upright on the face); a `frame`, a `placement` (`offset`, `x`, `y`, `angle`, `flip`) and a plane of another component (`occurrence`) are refused. A face that is neither cylindrical nor conical fails the sketch, its place the face.
- The `sketch` query has `surface` (null on a plane): `kind` (`cylinder`, `cone`), `axis` (`origin`, `direction`: a cylinder's at the sketch's y = 0 and along its y axis, a cone's at its apex where its radius grows), `radius` (a cone's at the sketch's origin), `half_angle` and `apex` (a cone), `internal` (the material outside: a bore's wall) and `frame`, the *carrier plane*: the sketch's frame (the query's `frame` too) is a plane parallel to the axis through the sketch's origin, the face's outward normal its normal; a sketch point is wrapped from it onto the face as Emboss wraps a sketch (the `emboss` section). The `profiles` query's regions and the sketch's own geometry are in these flat coordinates.
- **Projections** (`sketch.project`, linked or not) of edges and faces are their developments in the sketch: each point of the curve goes to the sketch point of the face's point nearest to it (the angle followed along the curve). A circle around a cylinder's axis, a helix on it and a line along it are lines; other curves are B-splines through their points (within 1e-7 of the radius); a point a point.
- **Body geometry** (`plane_geometry`): the face is the sketch's plane. The edges and vertices on it (within 1e-5 of the body's size: its end circles, straight edges along it) are listed as in the plane, as the developments `sketch.project` makes of them; with `out_of_plane` the others are listed developed too, with their heights above the face (Out of the plane). An edge or vertex with a point on a cylinder's axis has no development and is left out. `sketch.project` adds the developments themselves, as the evaluation then follows them; it used to add the projections along the carrier plane's normal, so that a curve whose development is another kind of curve (a cone's end circle, a spline) kept that projection with a warning.

**`sketch_surface` query** (`{"query": "sketch_surface", "sketch": "F3", …}`): a sketch's points on its face and back, for the view and the pointer. A sketch on a plane answers the same way on its plane (`kind` `plane`).

| Field | Meaning |
|---|---|
| `points` | sketch points `[[u, v], …]`: answered `points`, each `{"at": [x, y, z], "normal": […]}` (the face's outward normal there) |
| `rays` | `[{"origin": […], "direction": […]}, …]`: answered `rays`, each `{"hit": true, "point": [u, v], "at": […], "normal": […], "distance": d}` for the nearest place ahead where the ray meets the (unbounded) cylinder or cone (a cone's other nappe left out), else `{"hit": false}`: the pointer's place in the sketch |
| `near` | model points `[[x, y, z], …]`: answered `near`, each the sketch point of the face's point nearest to it, null on the axis: snaps to body vertices and edges |
| `around` | a sketch point `[u, v]` (default the origin): rays and model points are taken on the turn of the face nearest to it, so that a pointer going on past the far side keeps going on in the sketch |
| `curves` | true: answered `curves`, each of the sketch's curves `{"id": "c3", "polyline": [[x, y, z], …], "length": L}` on the face (pieces at most `segment` mm, default 0.5) with its length on the face; `only` (`["c3", …]`) limits them |

Always answered: `surface` (as in the `sketch` query; on a plane `{"kind": "plane", "frame": …}`).

**Features of the sketch:**

- **Extrude** raises a developed sketch's profiles out of the material by its distance along the face's normals, or sinks them into it with `flip` or a negative distance, as Emboss wraps them (faces named as an emboss's: `side(<segment>)`, `start(<region>)` on the face, `end(<region>)`): a distance extent from the face (its `taper` tilting the walls from the normals as an emboss's `taper_angle` does), with its operation (`join`, `cut`, `new_body`, ...). Join and Cut work on their bodies as a planar sketch's do: `participants` (the bodies of its own component; all of them when empty), and a Cut's `cut_scope` (the targets it cuts, in other components too, [Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)) when it has one; a Join's or a New Body's dormant `cut_scope` does nothing. Thin walls (`an extrusion of a sketch on a curved face has no thin walls`), `wrap`, `direction` and another start are refused, each in its own words.
- **Emboss** without a `face` raises or sinks them on the sketch's face (`depth`, `mode`, `taper_angle`, and `along_axis`, `around_angle`, `rotation_angle` moving them on the face, as on a wrap); a `face`, `projection` or `direction` of its own is refused.
- **Split Face** with the sketch's curves (`"tool": {"sketch": "F3", "curves": ["c5"]}`; every curve but construction curves when the list is empty) splits the face along them: each curve is laid onto the face and ruled a little along its normals both ways (a surface body of bands `<feature>:band(<curve>)`), which cuts the face. A line once around a cylinder is a closed ring; open curves must cross the face. A `direction` is refused. A closed region across the face's seam (where its surface closes) is one face: the split's pieces on either side of the seam are joined again (for every tool), unless a cut runs along the seam.
- **Paths** (Sweep, Pipe, a sweep's guide rail, Helix, ...) and curves of the sketch taken into other sketches (`sketch.project` of a sketch's curve or point) are the curves on the face: lines along a cylinder's axis or a cone's generator, circles and arcs around the axis, helices, and B-splines through the points of other curves (within 1e-7 of the radius).
- Other features that take a sketch's profiles (Revolve, Sweep's profile, Loft, Patch, Hole, ...) and those that grow from its curves in their plane (ribs, webs, thin walls, surface extrusions) refuse a developed sketch: its profiles and curves lie in no plane.

## Also described in

- [Surface Loft to a point from curves or edges; sketches on general cones and cylinders](../topics/surface-loft-to-a-point-from-curves-or-edges-sketches-on-general-cones-and-cylinders.md)
