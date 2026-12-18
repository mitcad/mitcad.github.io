# Setback distances per corner of a Fillet and a Chamfer

A `fillet` and a `chamfer` take `setbacks`: the corners where the feature should stop its roundings or bevels at a distance of the user's own, instead of the distance the geometry works out. Each entry has exactly two fields, a vertex of the body and a distance in millimetres:

```json
{"type": "fillet", "body": "F2.b0",
 "sets": [{"faces": ["F2:end(r1)", "F2:side(c1)"], "size": {"type": "constant", "radius": 3}}],
 "rolling_ball_corners": false,
 "setbacks": [{"vertex": "V{F2:end(r1)|F2:side(c1)|F2:side(c2)}", "distance": 8}]}
```

- **Which corners.** A fillet lists corners that it sets back: with setback corners (`rolling_ball_corners: false`), or with a curvature continuous (`"continuity": "curvature"`) set. A chamfer lists them with `"corner": "blend"`. Each corner is a vertex where three or more of the feature's edges meet. A corner that is not listed keeps its worked-out distance: for a setback corner, 1.5 times the largest radius there; for a G2 corner, its own distance, with the cap and the sharing of an edge's length between its two ends; for a blend corner, twice the bevel. A listed corner never shortens an unlisted one. An empty or missing list builds exactly what the feature built before the field existed, and is not written to the file.
- **The distance** is a slot, `setbacks[i].distance` (a length), after the feature's other slots. It takes a literal, a parameter or an expression like `sb + 3.5 mm`; parameter changes recompute the feature. At a setback or blend corner, the roundings or bevels end on the plane at that distance from the vertex, square to the corner's axis, so they are cut 8 mm from the vertex along each edge of a box's corner. At a G2 corner, the distance moves the roundings' end planes, and the patch stays curvature continuous.
- **Refused commands.** These leave the document unchanged:
  - a distance that is zero, negative or not finite (literal, or a parameter's value);
  - a vertex listed twice;
  - another field in an entry;
  - a fillet with Rolling Ball corners and no G2 set, or a chamfer whose corner is not `blend` ("the fillet sets no corner back: listed setbacks need the Setback corner type or a curvature continuous (G2) set", "the chamfer sets no corner back: listed setbacks need the Blend corner type").
- **Refused by the geometry.** These checks need the geometry. A creation or an edit that lists the setback is refused with the document unchanged (section "Setback Corners refused by the geometry with nothing changed" below); a parameter change that makes a listed setback fail fails the feature. The message says what is wrong in words. The detail names the vertex and, where relevant, the edge, and the places highlight them. All checks run before any rounding is changed:
  - a vertex that is not on the body, or where the feature sets no corner back;
  - a setback shorter than the roundings or bevels reach ("the setback at a corner is too small: the roundings meet each other farther from the vertex", for a G2 corner "…where the roundings reach past the setback");
  - an edge or a rounding at the corner shorter than the setback;
  - the setbacks at an edge's two ends that leave none of it between them;
  - a patch, a solid or a continuity check that fails.
- The list is the same whatever is listed, and it is also kept when the feature then fails, so a corner whose automatic setback cannot be built still shows a starting distance. Without such corners the key is left out.
- **Copies.** Pattern and mirror copies of a fillet or chamfer map the listed vertices to the copy's, as they map its edges.
