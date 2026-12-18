# `sheet_rip`

Rip cuts a slit `gap` wide (default the sheet's thickness, above 0) through the flat face `panel`, square to its surfaces.

A feature definition of type `sheet_rip` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › sheet_rip](../topics/feature-definitions.md#sheet_rip).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `face_extents` |  |  |  |  | along the straight sketch line `line` (`{sketch, curve}`, as Fold's) on one of the face's surfaces, across the face's whole extent; |
| `point_to_point` |  |  |  |  | between the line's two ends; an end on the face's outline (or off it) runs out through the outline, an end inside the material ends square there, so the rip opens only that part; |
| `single_point` |  |  |  |  | from a point of the face's straight boundary `edge`, square to the edge, across the face. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "sheet_rip", "body": "F3.b0", "panel": {"feature": "F6", "slot": 0},
 "mode": "face_extents", "line": {"sketch": "F9", "curve": "c1"}, "gap": 1}
{"type": "sheet_rip", "body": "F3.b0", "panel": {"feature": "F3", "slot": 0}, "mode": "single_point",
 "edge": {"panel": {"feature": "F3", "slot": 0}, "curve": {"type": "sketch", "sketch": "F2", "segment": "c2[c1,c3]"}},
 "offset": 0}
{"type": "sheet_rip", "body": "F22.b0", "panel": {"feature": "F22", "slot": 0}, "mode": "single_point",
 "edge": {"panel": {"feature": "F22", "slot": 0}, "curve": {"type": "sketch", "sketch": "F21", "segment": "c11[c10,c12]"}},
 "point": {"sketch": "F23", "point": "p1"}, "gap": 1}
{"type": "sheet_rip", "body": "F22.b0", "panel": {"feature": "F22", "slot": 0}, "mode": "single_point",
 "edge": {"panel": {"feature": "F22", "slot": 0}, "curve": {"type": "sketch", "sketch": "F21", "segment": "c11[c10,c12]"}},
 "at": 0.3}
```

## In the reference

Rip cuts a slit `gap` wide (default the sheet's thickness, above 0) through the flat face `panel`, square to its surfaces. Like Corner Seam it edits the flat faces' charts on any existing sheet; the bends are not touched.

```json
{"type": "sheet_rip", "body": "F3.b0", "panel": {"feature": "F6", "slot": 0},
 "mode": "face_extents", "line": {"sketch": "F9", "curve": "c1"}, "gap": 1}
{"type": "sheet_rip", "body": "F3.b0", "panel": {"feature": "F3", "slot": 0}, "mode": "single_point",
 "edge": {"panel": {"feature": "F3", "slot": 0}, "curve": {"type": "sketch", "sketch": "F2", "segment": "c2[c1,c3]"}},
 "offset": 0}
{"type": "sheet_rip", "body": "F22.b0", "panel": {"feature": "F22", "slot": 0}, "mode": "single_point",
 "edge": {"panel": {"feature": "F22", "slot": 0}, "curve": {"type": "sketch", "sketch": "F21", "segment": "c11[c10,c12]"}},
 "point": {"sketch": "F23", "point": "p1"}, "gap": 1}
{"type": "sheet_rip", "body": "F22.b0", "panel": {"feature": "F22", "slot": 0}, "mode": "single_point",
 "edge": {"panel": {"feature": "F22", "slot": 0}, "curve": {"type": "sketch", "sketch": "F21", "segment": "c11[c10,c12]"}},
 "at": 0.3}
```

Modes (`mode`):

- `face_extents`: along the straight sketch line `line` (`{sketch, curve}`, as Fold's) on one of the face's surfaces, across the face's whole extent;
- `point_to_point`: between the line's two ends; an end on the face's outline (or off it) runs out through the outline, an end inside the material ends square there, so the rip opens only that part;
- `single_point`: from a point of the face's straight boundary `edge`, square to the edge, across the face. The point is:
  - `point`: a vertex, a sketch point or a construction point (any point reference, [References to geometry](../topics/references-to-geometry.md)), taken square onto the edge's line in the face's plane; the rip runs through that place and follows it when the model changes;
  - `at`: a point picked on the edge itself, how far along the edge it lies, 0 at its start and 1 at its end as the face's outline runs, so it keeps its place on the edge when the edge changes length (`sheet_reference` on a wall picked with `at` answers it as `along`);
  - neither: the edge's middle. `offset` (mm) moves the rip along the edge from that point, positive towards the end the outline runs to.

Flat faces between the same two surfaces that the face touches (no port joins them) are ripped with it, each in its own chart, so a rip along the line where they meet leaves the gap between them. A Single Point rip runs across its face, so it parts the face; the sheet must stay one piece through other faces (a face with a hole ripped from the hole's edge parts only one strip). A rip on a closing flange's wall beside the wall its Open corner ends on (`corner: "open"`) cuts the closed section free there, and it then unfolds as an open one; the two sides of such a closed section only touch where its lid ends on the wall, with no seam, so a rip across its base would leave two pieces that touch, which the sheet refuses.

Refused when the definition is checked: `point` and `at` together (`starts from one point`), `at` outside 0 to 1, a point reference that names nothing or no point, and `point` or `at` on a rip along a sketch line. Refused in words when the rip is computed: a line that is not on a surface of the face, a point off its edge or so near an end that the rip would not fit, a rip that would cut into a bend or a registered seam of the face to the rest of the sheet, one that would remove a face whole or does not reach its material, and one that would cut the sheet in two (`the rip disconnects the sheet into 2 pieces`).

The panels: app/COMMANDS.md, the picked point.
