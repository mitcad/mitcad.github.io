# Measure: a toroidal face's ring

The `measure` query (*Analysis queries*, *Measure with axes*) answers a toroidal face with `torus` besides its area and its `axis`:

```json
"torus": {"major_radius": 25, "tube_radius": 5, "outer_diameter": 60,
          "inner_diameter": 40}
```

- The values describe the face's supporting torus (its `Torus { major_radius, minor_radius }`), in mm in the design's sizes: `outer_diameter` is twice the sum of the major and the tube radius, `inner_diameter` twice their difference, as a drawing's silhouette circles of a torus seen along its axis are. A trimmed face (a fillet's or a rounding's part of a ring) or an imported one gives its whole ring; `tube_radius` is then the rounding's radius.
- A ring without an opening (its major radius not larger than its tube radius by more than 1e-7 mm) has no `inner_diameter`.
- A face placed by an occurrence keeps its sizes (a rigid motion or a mirror); a scaled placement is measured on the placed shape.
- Other picks (cylindrical faces, circular edges, spheres) have no `torus`; their `circle` and `axis` are as before. The text form adds `inner diameter`, `outer diameter` and `tube radius` to the face's line.

Measure's panel and the selection card show them as *Inner diameter*, *Outer diameter* and *Tube radius* in the design's length unit.
