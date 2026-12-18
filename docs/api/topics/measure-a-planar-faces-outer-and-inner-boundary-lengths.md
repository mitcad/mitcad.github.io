# Measure: a planar face's Outer and Inner boundary lengths

The `measure` query's answer for a single planar face with at least one hole has, beside `boundary_length`, two optional numbers in mm: `outer_boundary_length`, the length of the face's outer boundary (its outer wire), and `inner_boundary_length`, the boundaries of all its holes (every other wire) added together. They follow `boundary_length`'s rules (each edge once; seams and degenerated edges left out; an edge that the outer wire shares with a hole counts as outer), so the two add up to `boundary_length`. A face that lies in a plane counts as planar, a flat spline face (an imported face, a sheet body's wall) too. A curved face with holes has the two as well, split by its loops on the surface (*Measure: a curved face's Outer and Inner boundary lengths*). A face without holes, an edge, a body and several faces have neither; `boundary_length` and every other field are as before. `mitcad-cli measure` prints them after the boundary length (`outer boundary length … mm, inner boundary length … mm`). Measure shows them as **Outer** and **Inner** under **Total boundary length** (*Measure: a planar face's Outer and Inner*).

```json
{"query": "measure", "a": {"body": "F1.b0", "face": "F1:top"}}
→ {"a": {"kind": "face", "area": 537.168…, "boundary_length": 137.699…,
         "outer_boundary_length": 100, "inner_boundary_length": 37.699…, …}}
```
