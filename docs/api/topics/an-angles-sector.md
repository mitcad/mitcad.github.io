# An angle's sector

Part of *Annotations on drawing views* (commands-2.md). Two lines make four sectors at their crossing: an angle dimension measures one of them, kept in the annotation as `reverse_a` and `reverse_b` (each left out when false): its rays from the crossing run towards each pick's far end, the first reversed (away from it, along the line's extension past the crossing) with `reverse_a`, the second with `reverse_b`. Its value, arc (ISO) or broken arc with the level value (ASME), arrows, extension lines and run-on all follow the sector. An angle without the fields (every drawing saved before) measures towards both far ends, as before.

```json
{"cmd": "add_drawing_annotation", "drawing": "D1", "view": 1, "type": "angle", "picks": [[150, 165], [158, 163]], "at": [166, 163]}
{"cmd": "add_drawing_annotation", "drawing": "D1", "view": 1, "type": "angle", "picks": [[150, 165], [158, 163]], "reverse_a": true}
{"cmd": "edit_drawing_annotation", "drawing": "D1", "annotation": 3, "supplementary": true}
{"cmd": "edit_drawing_annotation", "drawing": "D1", "annotation": 3, "reverse_a": false, "reverse_b": true}
```

- `add_drawing_annotation`: the placing click `at` chooses the sector it is in, as the sketch's angle dimension does (`at − corner = s·r1 + t·r2` with the far ends' rays, a ray reversed where its factor is negative). `reverse_a`/`reverse_b` given set it instead. On another type they are refused ("only an angle dimension measures another corner of its lines").
- `edit_drawing_annotation`: `reverse_a`/`reverse_b` set either ray; `"supplementary": true` (Flip to Supplementary Angle) reverses one ray, so the value becomes 180° less: of the two sectors beside it, the one whose middle lies nearer the value as drawn (its text offset along the arc); where both are as near, the ray already reversed, else the first, so a second flip of a value left where it was gives the first sector back. Not with `reverse_a` or `reverse_b`. A `move` (a drag) and an `at` keep the sector.
- `drawing_snap` of an `add_drawing_annotation` of an angle (its preview) answers the sector the click would measure: `corner` (sheet), `rays` (unit, sheet) and `reverse_a`/`reverse_b`.
- An angle's picks may also be an edge extension's line of the same view, `"drawn": {"kind": "extension_line", "extension": <id>}` on one of its edges (the edge's line as far as the extension runs it: one edge from its length before its start to past its end, two from the edge's far end to 2 mm past their crossing), and a straight line drawn in the view, `"drawn": {"kind": "view_line", "line": <id>}` on the body and the edge or face of one of the line's points' references (a line none of whose points refers to the model is not offered). Both are found again on every draw, so the angle follows the model; any other annotation refuses them. `drawing_pick` answers them with `drawn_line` (`edge_extension`, `line`) and the line drawn thin.
- A model angle shown on a drawing is laid out from the directions its annotation keeps (`layout_angle`), the far ends of its rays: unchanged.
