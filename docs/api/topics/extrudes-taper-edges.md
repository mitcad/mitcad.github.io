# Extrude's Taper Edges

GitHub mitcad/. An `extrude` may lean only the walls of picked profile edges, each set of them by the side's `taper` or by an angle of its own, every other wall straight:

```json
"taper_edges": {
  "side1": [{"curves": ["c1"]}, {"curves": ["c3"], "taper": "-2 deg"}],
  "side2": [{"edges": ["E{F2:end(r{…})|F2:side(c1[c4,c2])}"], "taper": "5 deg"}]
}
```

- `side1`: side one's sets; a `symmetric` extent, and `through_all` with `both_sides`, lean side two's walls by the same sets (mirrored). `side2`: side two's own sets, only with `two_sides`. A side without its key leans all its walls by its `taper`, as before; no `taper_edges` is the extrusion as before.
- A set holds `curves` (names of curves of the profiles' sketch, `c3`: each wall swept from a piece of the curve; a thin extrusion's walls on both sides of it) or `edges` (edges of the `profile_face`'s body, found again after upstream changes as other edge picks are, which must bound the face), and an optional `taper` (an expression, radians as the side's). Without one the set leans by the side's `taper` (0 when the side has none). The angle is signed as `taper`: positive moves the wall away from the material as it runs away from the start.
- Refused by the check: an extrusion that is a surface, a wrap, a profile of `curves` or `profile_curves`; `curves` with a `profile_face` or `edges` with sketch `profiles`; a side whose sets hold no edge; a curve in two sets; `side2` without `two_sides`. Its angle in Where Used is "edge taper" ("edge taper of side 2").
- On evaluation a picked curve that bounds none of the profiles, an edge that is gone (with the edges it may have meant) or does not bound the face fails the feature in words; the stored picks stay as they are.
- A leaned wall of an ellipse or a spline, a draft that fails and leaned walls that cross the walls beside them are refused in words.
