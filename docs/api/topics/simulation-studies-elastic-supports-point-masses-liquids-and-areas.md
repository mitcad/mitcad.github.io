# Simulation studies: elastic supports, point masses, liquids and areas

```json
{"cmd": "add_simulation_study", "name": "Rack", "bodies": ["F1.b0"],
 "supports": [{"name": "Feet", "faces": ["F1:bottom"], "type": "elastic",
               "stiffness": 2000, "along": "all"}],
 "loads": [{"name": "Motor", "faces": ["F1:top"], "type": "point_mass",
            "point": [50, 10, 40], "mass": 1.5, "inertia": [900, 900, 400]},
           {"name": "Weight", "type": "gravity"},
           {"name": "Water", "faces": ["F1:side0"], "type": "pressure", "pressure": 0,
            "liquid": {"density": 1, "surface": {"body": "F1.b0", "face": "F1:top"}}},
           {"name": "Foot", "type": "force", "force": [0, 0, -90],
            "area": {"sketch": "F3", "regions": ["r{c1}"]}}]}
```

- **`elastic`** (a support; faces only): `stiffness`, over all its faces together in N/mm, or with `per_area` true per area in N/mm³; `along` `normal` (default: along the faces' normal only) or `all` (alike in every direction). It pushes and pulls. It holds a body in the check for free motions in the directions it has stiffness, and its reaction is listed with the other supports'. Static, thermal stress, modal, buckling and nonlinear studies.
- **`point_mass`** (a load; faces only): `mass` (kg) at `point` (mm, in the design or in its `frame`, a coordinate system), carried onto the faces as a `remote` load is; `inertia` (kg·mm² about the three axes through the point, left out: none). Every `gravity` and `rotation` load pulls it, and it counts in a modal study's mass. It adds no stiffness. It belongs to every load case: a load case that lists it is refused. As a study's only load it is a problem of the check; with other loads but no gravity and no rotation, a note.
- **`liquid`** of a `pressure`: `density` (g/cm³, default 1) and either `surface` (a planar face or a plane, with `occurrence` when its component is placed more than once) or `height` (mm above the design's origin, against gravity). The liquid's pressure is ρ g times the depth below the surface, nothing above it; `pressure` (MPa) is that of the gas on it in a closed tank and acts on the whole faces, above the surface too. Gravity is the study's first `gravity` load's, standard gravity along -Z without one. A surface that is not square to gravity is refused. Other gravity loads and the load cases' factors for gravity do not change the liquid, which is a note.
- **`area`** of a `force` or a `pressure`: `sketch` (its uid), `regions` (its profiles' region keys) and `occurrence` when the sketch's component is placed more than once. The load acts inside the profiles only, integrated over the part of each surface triangle inside them, so the force keeps its size and its moment on any mesh. `faces` may be left out: the faces the area lies on, within `contact_tolerance`, are found. The mesh is finer on the area unless the study gives those faces a local size. The area follows its sketch, and a changed sketch makes the results out of date. An area that lies on none of the faces is refused. In place of `sketch` and `regions` an area may have an `outline`, which a load keeps when its sketch goes with its component's features ([below](../topics/simulation-studies-in-copies-and-moves.md)): `origin`, `x_axis` and `y_axis` of its plane and `loops`, the closed boundaries (holes among them), each its curves in order as a sketch profile's segments (`{"type": "circle", "center": [40, 30], "radius": 8}`), in the coordinates of the component `occurrence` places, or the design's. It follows that occurrence and no sketch.
- **Refusals** of an area or a liquid come when a load is given or changed. When the design leaves one later (its sketch moved off the face, its surface tilted), `simulation_check` lists it as a problem, and the study can still be edited.
- **Beams and shells** take point masses. An elastic support, a liquid or an area on one is refused in words. **Topology studies and infill optimization** take liquids and areas, and refuse elastic supports and point masses.
- **`simulation_glyphs`**: a glyph the view hatches has `hatched` true (a pressure's faces, a load's area: its `triangles` are the area's own). A point mass has its center in `points`, lines to the faces that carry it in `segments`, and an arrow for its weight when the study has gravity.
- **The report** names each one's values in its unit system.
