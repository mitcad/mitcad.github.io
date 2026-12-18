# A tangent fillet set's tangency weight

A fillet set without curvature continuity (`continuity` left out or `tangent`) whose size is `constant` or `chord_length` takes a `tangency_weight` (0.1 to 2, unitless, a parameter slot as for G2 sets) too:

```json
{"cmd": "add_feature", "def": {"type": "fillet", "body": "F2.b0", "sets": [
  {"edges": ["E{…}"], "size": {"type": "constant", "radius": 2},
   "tangency_weight": 2}]}}
```

At 1 (or left out) the set is the rolling ball's circular rounding, as before. Otherwise its cross-section, in every plane across the edge, is the conic from the rolling ball's contact point on one face to that on the other, tangent to both faces: the rational quadratic whose poles are the two contact points and the corner where the faces' tangents meet, its middle weight the weight times sin(phi / 2), phi the angle at that corner (sin(phi / 2) alone is the circular arc). Above 1 it bulges towards the corner (on a right angle edge of radius r, weight 2 crosses the bisector 0.293 r from the edge's corner, the circle 0.414 r), below 1 towards the chord. The contact lines are the circular rounding's. It is the cross-section of the weighted tangent roundings stored in `.f3d` designs, which the import gives this way (a design's three blends of weight 2: each section the degree-raised conic to 1e-5).

Such a set is built as asymmetric and G2 sets are: a chamfer at the contact distance whose bevels are replaced by surfaces through the cross-sections (`section_curve`). Refused in words: with a variable or spline radius (`unsupported: a tangency weight other than 1 on a fillet of variable radius`), where its chain meets other rounded edges at a corner where every edge is rounded (`unsupported: fillets with a tangency weight other than 1 that meet other rounded edges at a corner`), a weight outside 0.1 to 2, and without Tangent Chain where a selected edge runs smoothly into one not selected. An asymmetric set and a full round take no weight (an asymmetric set's conic is that of weight 1 whatever it says).
