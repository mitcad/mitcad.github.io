# Surface Loft to a point from curves or edges; sketches on general cones and cylinders

**Curve sections and a point.** A surface `loft` whose sections are `{"curves": …}` (sketch curves, planar or of a 3D sketch, or chains of body edges, free edges too) takes a `{"point": …}` section (a vertex, a sketch point, a construction point, the origin) as its first or last section. `check` refuses a point in the middle ("section N: a point can only be the first or the last section"), a point in a `closed` loft ("section N: a closed loft has no point sections") and profiles or faces beside curves ("a loft of curve sections has only curve sections, and points first or last").

**Sketches on general cones and cylinders.** A sketch's `{"face", "body", "developed": {…}}` plane also takes a face that is neither a cylinder nor a cone of revolution but unrolls flat, of a solid or a surface body:

- a general cone: straight lines through one apex (a loft from an arc to a point);
- a general cylinder: parallel straight lines (an extruded open curve).

The development itself is the model's: the length along the curve across the lines, kept by the unrolling, and the distance along the lines. Its frame is the face's tangent plane at the middle, `y` along the face's line there (away from the apex, or along the lines counted towards +Z, else +Y, else +X), `x` across it; `developed.angle` is unused. The refusals:

- a flat face: "the sketch's face is flat, neither cylindrical nor conical: sketch on it as on a plane";
- a face that bends in two directions (a sphere, a torus, a free-form face): "the sketch's face bends in two directions, so it cannot be unrolled flat: …";
- straight lines that twist: "the sketch's face is made of straight lines but twists along them, so it cannot be unrolled flat";
- a kernel without `face_rulings`: "the sketch's face is neither cylindrical nor conical", as before.

The `sketch` and `sketch_surface` queries' `surface` has `kind` `general_cone` or `general_cylinder`, `axis` the face's line at the origin, `radius` the face's size and a `lattice`: `{"from": [x, y], "to": [x, y], "count": n, "points": […], "normals": […]}`, `n` by `n` sketch points from `from` to `to`, row by row along `x`, with their points on the face and outward normals, which the view draws between. The rays and the curves' polylines are the model's exact map.

Features on such a sketch:

- Extrude and Emboss raise or sink the profiles along the face's normals (the regions' loops as 3D curves on the face, the top on the face's offset surface, the walls between). A taper and Emboss's offsets work there too ([Tapers, Emboss offsets and decals on general cones and cylinders](../topics/tapers-emboss-offsets-and-decals-on-general-cones-and-cylinders.md)).
- Split Face cuts the face with bands built from the curves moved along the face's normals to both sides.
- Sweep and Pipe take the curves as 3D curves on the face, as on a cylinder.

Decals lie on them too.
