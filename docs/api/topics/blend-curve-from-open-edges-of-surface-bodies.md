# Blend Curve from open edges of surface bodies

```json
{"type": "blend_curve",
 "first": {"curve": {"body": "F2.b0", "free_edges": {"opening": {"faces": ["F2:side(c1)"]}, "at": [[10, 0, 10]]}},
           "end": "end", "continuity": "curvature"},
 "second": {"curve": {"body": "F4.b0", "free_edges": {"opening": {"faces": ["F4:side(c1)"]}, "at": [[50, 0, 10]]}},
            "end": "start"}}
```

- `curve` `{"body", "free_edges"}`: `free_edges` an `openings` entry of the surface features (`opening`, optional `faces`, `at`); its point (in the coordinates of the body's component, as the view names a free edge by its middle) picks the opening's edge nearest it, which must be one edge (an entry without a point: the opening's only edge). `end` is the edge's start or end in the direction of its curve, as for a named edge; either end may be a free edge, a named edge or a sketch curve.
- The edge is found again on every recompute, so the blend follows the surface when it changes; its end's point, direction outward and curvature vector come from its curve as a named edge's do. Reorient Design turns the point.
- `links`: a free edge of another component's body is linked as a named edge is; its point stays in that component's coordinates and is moved with the body.
- Failures, in words: an edge the surface no longer has where the end was picked (`the open edge of the blend's first end is no longer on its surface: pick the end again`, or `… second end …`), an entry that picks several edges (`the open edges of the blend's first end are several edges: pick one edge near the end to join`), a closed one (`a closed curve has no end to blend from: pick an open curve`).
- The `sketch_curve_ends` query takes such a `curve` too and answers where the edge starts and ends.
- The panel (`solid.blend_curve`, app/COMMANDS.md) takes an open edge picked in the view or selected before the command into *Curve 1* and *Curve 2*.

Blend Surface between two surfaces' open edges (the same report) needs no new form: its sides' `openings` entries with a point each pick single free edges; the panel's Whole Opening now starts off for Blend Surface, so that a click on an open edge takes that edge (app/COMMANDS.md).
