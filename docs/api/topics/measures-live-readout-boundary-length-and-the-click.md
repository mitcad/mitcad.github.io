# Measure's live readout: boundary length and the click

The `measure` query's answer for a single face also has `boundary_length`, in mm: the face's outer boundary and every hole's boundary added together, each edge once; a seam (where a closed surface such as a cylinder's meets itself) and a degenerated edge (a cone's apex) bound nothing and are left out. Measure shows it as **Total boundary length**. A face with holes, planar or curved, also has `outer_boundary_length` and `inner_boundary_length` (*Measure: a planar face's Outer and Inner boundary lengths*, *Measure: a curved face's Outer and Inner boundary lengths*). The circle's `sweep` (2π for a full circle) tells a trimmed arc from a full circle; its chord is `2 · radius · sin(sweep / 2)`.

The answer gives each such pick an `"at"` in the design's coordinates, placed as the pick is measured: by its occurrence and the explode view shown (`explode`). A datum is made where it is in the design, so its click is answered as given. Measure's callout of the last pick points there.

```json
{"query": "measure", "a": {"body": "F4.b0", "face": "F4:end(r{c1})", "occurrence": "O1/O2"},
 "a_at": [10, 5, 20]}
→ {"a": {"kind": "face", "area": 400, "boundary_length": 80, "at": [88, 35, 61], …}}
```
