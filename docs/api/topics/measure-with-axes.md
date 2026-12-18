# Measure with axes

The `measure` query (*Analysis queries*) also works with axes. The model takes each pick's geometry from the kernel's descriptions, places it by its occurrence (*Measure in the design*) and works out the rest itself:

- **Axis.** A selection with an axis gets `axis`: `{"origin": [x, y, z], "direction": [dx, dy, dz]}` in the design's coordinates, the direction a unit vector. Planar faces, straight edges, vertices, spheres and bodies have none.
- **Angle.** `between.angle` is the kernel's where it has one (two planar faces' normals 0 to π, straight edges, a straight edge and a planar face, as before); otherwise for every pair with a normal (a planar face, a datum plane), a direction (a straight edge) or an axis: two axes or an axis and an edge 0 to π/2, an axis against a plane 0 to π/2 from the plane. Null when either has none (a vertex, a body, a sphere).
- **Axis distance.** With an axis on one side at least, `axis_distance` (mm) and `axis_points` (`[on a, on b]`): another axis or a straight edge's line — parallel within 1e-6 rad: their distance, from `a`'s axis point (or its foot on `a`'s axis) across; skew: the common perpendicular's length and ends; meeting: 0 and the point twice; a vertex, a construction point or a sphere's centre: the perpendicular distance from the axis and the foot; a plane parallel to the axis: the offset, from the axis point to its foot on the plane; a plane across the axis: no distance (its `angle` tells). The closest `distance` stays (between the surfaces of two cylinders, not their axes).
- **Centre distance.** Two circles or arcs: `center_distance`, the distance of their centres.
- **Text.** The text form (`mitcad-cli analysis`, `mitcad-cli measure`) adds `axis through [..] along [..]` to a selection's line and `Axis distance: <d> mm, from [..] to [..]` and `Centre distance: <d> mm`.

The app shows the axes and draws them (*Actions and tools*).
