# `sheet_corner_seam`

Two sheet-metal features that work on an existing sheet, made by any Sheet Parts command or by Convert to Sheet Metal.

A feature definition of type `sheet_corner_seam` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Corner Seam and Rip](../topics/corner-seam-and-rip.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `seam` | value | ° | `symmetric` | no | (default `symmetric`): `symmetric`, neither wall runs over the other and each ends the gap short of the other wall's inside surface; `overlap`, the first wall runs on over the second's end to its… |
| `gap` | value | mm | `the sheet's thickness` | no | (mm, not negative; default the sheet's thickness). |
| `extend` | boolean |  | `false` | no | (default false, Extend Corner): each wall first runs on, its picked end swept towards the corner's line square to it in the wall's plane, past the seam, and is then cut back to it. |
| `face_extents` |  |  |  |  | along the straight sketch line `line` (`{sketch, curve}`, as Fold's) on one of the face's surfaces, across the face's whole extent; |
| `point_to_point` |  |  |  |  | between the line's two ends; an end on the face's outline (or off it) runs out through the outline, an end inside the material ends square there, so the rip opens only that part; |
| `single_point` | value | mm |  |  | from a point of the face's straight boundary `edge` (its middle, or `offset` mm along it from the middle, positive towards the end the outline runs to), square to the edge, across the face; a picked… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F3.b0",
    "edges": [
      {
        "curve": {
          "feature": "F4",
          "slot": 52,
          "type": "generated"
        },
        "panel": {
          "feature": "F4",
          "slot": 0
        }
      },
      {
        "curve": {
          "feature": "F7",
          "slot": 50,
          "type": "generated"
        },
        "panel": {
          "feature": "F7",
          "slot": 0
        }
      }
    ],
    "extend": true,
    "gap": 0.5,
    "seam": "overlap",
    "type": "sheet_corner_seam"
  }
}
```

## In the reference

Two sheet-metal features that work on an existing sheet, made by any Sheet Parts command or by Convert to Sheet Metal. Both edit the flat faces' material (their charts), as Sheet Cut to a plane does: the walls are cut square to their surfaces, the bends are not touched, the body stays one sheet, and the Flat Pattern, Unfold and later features see the new outlines (sheet-metal.md).

```json
{"type": "sheet_corner_seam", "body": "F3.b0",
 "edges": [{"panel": {"feature": "F4", "slot": 0}, "curve": {"type": "generated", "feature": "F4", "slot": 52}},
           {"panel": {"feature": "F7", "slot": 0}, "curve": {"type": "generated", "feature": "F7", "slot": 50}}],
 "seam": "overlap", "gap": 0.5, "extend": true}
```

**Corner Seam** (`sheet_corner_seam`) joins two flat walls that meet, or nearly meet, at a corner. `edges` names one straight boundary of each wall (the form Flange's `boundary` takes, from `sheet_reference`): the ends of the two walls that face each other, the first wall first. The corner's line is where the planes of the walls' outside surfaces (each wall's surface away from the other wall) meet.

- `seam` (default `symmetric`): `symmetric`, neither wall runs over the other and each ends the gap short of the other wall's inside surface; `overlap`, the first wall runs on over the second's end to its outside surface and the second ends the gap short of the first's inside surface; `reverse_overlap`, the second runs over the first; `miter`, both end on the plane bisecting the corner (45 degrees at a right angle), half the gap off it each way, as Flange's Bisect mitre.
- `gap` (mm, not negative; default the sheet's thickness). An overlap needs a gap above 0 (walls that touch over a face make no sound solid).
- `extend` (default false, Extend Corner): each wall first runs on, its picked end swept towards the corner's line square to it in the wall's plane, past the seam, and is then cut back to it. Without it a wall that ends short of the seam is left as it is, with the warning `a wall ends short of the seam, so the corner is wider than the gap; turn on Extend Corner …`.
- The corner gap is recorded in the sheet's state (`gaps`, as a rip of Convert to Sheet Metal), so a later flange on several edges mitres its walls across it. The corner relief at the walls' bends stays as their flanges cut it by the rules.
- Refused in words, the walls painted: both edges on one wall (when the feature is added), a wall that is not flat or an end that is not straight, parallel walls, an edge that is not the end of its wall facing the other wall, walls that run side by side for an overlap or a symmetric seam, or a seam that would remove a wall whole. A seam that reaches a wall's bend trims the bend too (the section "Corner Seam over bends and Rip at a picked point" below).

```json
{"type": "sheet_rip", "body": "F3.b0", "panel": {"feature": "F6", "slot": 0},
 "mode": "face_extents", "line": {"sketch": "F9", "curve": "c1"}, "gap": 1}
{"type": "sheet_rip", "body": "F3.b0", "panel": {"feature": "F3", "slot": 0}, "mode": "single_point",
 "edge": {"panel": {"feature": "F3", "slot": 0}, "curve": {"type": "sketch", "sketch": "F2", "segment": "c2[c1,c3]"}},
 "offset": 0}
```

**Rip** (`sheet_rip`) cuts a slit `gap` wide (default the sheet's thickness, above 0) through the flat face `panel`, square to its surfaces:

- `face_extents`: along the straight sketch line `line` (`{sketch, curve}`, as Fold's) on one of the face's surfaces, across the face's whole extent;
- `point_to_point`: between the line's two ends; an end on the face's outline (or off it) runs out through the outline, an end inside the material ends square there, so the rip opens only that part;
- `single_point`: from a point of the face's straight boundary `edge` (its middle, or `offset` mm along it from the middle, positive towards the end the outline runs to), square to the edge, across the face; a picked point (`point`, `at`) is in the section "Corner Seam over bends and Rip at a picked point" below.

Flat faces between the same two surfaces that the face touches (no port joins them) are ripped with it, each in its own chart, so a rip along the line where they meet leaves the gap between them. A rip on a closing flange's wall beside the wall its Open corner ends on (`corner: "open"`) cuts the closed section free there, and it then unfolds as an open one. Refused in words: a line that is not on a surface of the face, a point off its edge, a rip that would cut into a bend or a registered seam of the face to the rest of the sheet, one that would remove a face whole or does not reach its material, and one that would cut the sheet in two (`the rip disconnects the sheet into 2 pieces`).

The commands: app/COMMANDS.md.
