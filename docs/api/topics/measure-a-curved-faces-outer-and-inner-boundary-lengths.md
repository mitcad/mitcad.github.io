# Measure: a curved face's Outer and Inner boundary lengths

GitHub mitcad/. The `measure` query's `outer_boundary_length` and `inner_boundary_length` (*Measure: a planar face's Outer and Inner boundary lengths*) are also given for a single curved face with holes: cylindrical, conical, spherical, toroidal and free-form (spline) faces. The field names, their units (mm) and the rules are the same: each edge once, seams and degenerated edges left out, so the two add up to `boundary_length`.

Each loop is followed in the surface's parameters, each edge moved by whole periods to go on where the one before it ended:

- a loop that ends whole periods from where it began runs round the surface and goes through: **outer** (both rims of a full cylindrical band or a cone's frustum, the ends of a ring's segment, a ring round a sphere's pole);
- a loop that closes on itself is **outer** when the face lies inside it (the outline of a trimmed wall, the reported case) and **inner** when the face lies outside it (the rim of a cutout), as the face's own orientation runs its loops.

A closed surface bounded only by cutouts (a ball or a ring with holes drilled into it) has `outer_boundary_length` 0. A face without holes (a band, a whole ball) has neither field, nor has a curved face whose boundary does not close into loops (an edge inside the face). Planar faces, bodies, edges and several faces are unchanged.

```json
{"query": "measure", "a": {"body": "F1.b0", "face": "F1:side0"}}
→ {"a": {"kind": "face", "boundary_length": 316.104…,
         "outer_boundary_length": 237.079…, "inner_boundary_length": 79.025…, …}}
```
