# `sheet_swept_flange`

A flange of an open profile carried along connected edges of one flat face of a sheet, joined to it.

A feature definition of type `sheet_swept_flange` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Insert Sheet Parts › sheet_swept_flange](../topics/insert-sheet-parts.md#sheet_swept_flange).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch`, `curves` |  |  |  |  | the flange profile, sketch lines and arcs joined end to end, in a plane square to the path at one of its ends. |
| `path` | boolean |  | `false` | no | free edges of one flat face that follow each other along its outline, in any order; two ends are needed. |
| `radius`, `k_factor` |  |  |  |  | the inside radius and the K-factor of the bends along the flange (longitudinal). |
| `transverse_radius` |  |  |  |  | the least radius the flange has where a sharp corner of the path is rounded. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F3.b0",
    "curves": [
      "c4",
      "c5"
    ],
    "k_factor": 0.4,
    "path": [
      {
        "curve": {
          "segment": "c7[c12,c8]",
          "sketch": "F2",
          "type": "sketch"
        },
        "panel": {
          "feature": "F3",
          "slot": 0
        }
      },
      {
        "curve": {
          "segment": "c8[c7,c9]",
          "sketch": "F2",
          "type": "sketch"
        },
        "panel": {
          "feature": "F3",
          "slot": 0
        }
      }
    ],
    "radius": "4 mm",
    "sketch": "F4",
    "tangent_chain": true,
    "transverse_k_factor": 0.3,
    "transverse_radius": "6 mm",
    "type": "sheet_swept_flange"
  }
}
```

## In the reference

A flange of an open profile carried along connected edges of one flat face of a sheet, joined to it. The edges may be lines, arcs and other curves; a sharp corner between two straight ones is rounded, in the flange and in the face.

```json
{"type":"sheet_swept_flange","body":"F3.b0","sketch":"F4","curves":["c4","c5"],
 "path":[{"panel":{"feature":"F3","slot":0},
          "curve":{"type":"sketch","sketch":"F2","segment":"c7[c12,c8]"}},
         {"panel":{"feature":"F3","slot":0},
          "curve":{"type":"sketch","sketch":"F2","segment":"c8[c7,c9]"}}],
 "tangent_chain":true,"radius":"4 mm","k_factor":0.4,
 "transverse_radius":"6 mm","transverse_k_factor":0.3}
```

- `sketch`, `curves`: the flange profile, sketch lines and arcs joined end to end, in a plane square to the path at one of its ends. It starts on the edge's corner there, on the face's front or back, and is that surface of the sheet carried on. A corner between two lines is a bend. Where the first line leaves the face at an angle the bend starts at the edge.
- `path`: free edges of one flat face that follow each other along its outline, in any order; two ends are needed. `tangent_chain` (default false) goes on along the edges that run on tangent.
- `radius`, `k_factor`: the inside radius and the K-factor of the bends along the flange (longitudinal). `k_factor` lays the profile's arcs flat too.
- `transverse_radius`: the least radius the flange has where a sharp corner of the path is rounded. A picked arc or curve stays as it is. `transverse_k_factor`: the K-factor through the thickness where the path turns.

Each of the four left out is the sheet's rules' (their bend radius, their K-factor). Radii are positive, K-factors from 0 to 1. Rules that develop by a table, an equation or measured allowances give no K-factor, so the flange needs its own.

**The sheet** stays one body and gets the panel `{"feature":F,"slot":0}`, whose chart (`"type":"swept"`) is the blank beside the face in the face's own coordinates. Its boundary references are `{"type":"generated","feature":F, "slot":n}`: 1 across the path's start, 2 across its end, `1000 + i` along the path's run `i`, and `2000 + 4 i + p` on the free edge, `p` 1 for the straight part of a straight run, 0 and 2 for its parts before and after that which a turn is laid flat over, 0 for a curved run. The arcs that round the face are `5001`, `5002`, …. The first free corner is `1` to `2001`.

**The Flat Pattern** keeps the area of the formed neutral surface where the path turns, and the profile's developed length beside straight edges. The latter is exact. A flange that turns cannot be laid flat without stretching, so `flat_pattern` (and a drawing's flat view in `drawing`) then has

```json
"approximation":{"method":"area","transitions":[
 {"bend":{"feature":"F5","slot":1},"turn":-0.5236,"inside_radius":6,
  "formed_area":1217.906,"blank_area":1217.906,
  "formed_edge":42.261,"blank_edge":51.238,"strain":-0.1752}]}
```

one entry for each turn: `turn` in radians (positive about a center on the flange's side), the area of the neutral surface over it and of the blank there, and the free edge's length formed and on the blank; `strain` is how far that edge is stretched (negative: shrunk). The pattern's `bends` are the profile's arcs (slots from 0, along the flange) and then the path's turns (across it), each with its own radius, K-factor and allowance. A bend along a path that turns has `"curved":true`: its center line is a curve drawn as short lines, with one note in a drawing.

**Sheet features on it.** `sheet_cut` on a flat part of the flange or on the sheet's flat faces (also across the edge between them, where the profile starts in the face's plane), `sheet_corner_round`, `sheet_corner_chamfer`, and holes and cuts through the thickness by other features. `sheet_unfold` lays the flange flat whole: `bends` empty or any of its bends, together with other bends of the sheet that are listed; `stationary` a face of the sheet or the flange's panel, with `stationary_at` the point of it that stays. `sheet_refold` forms it again as it was; it is refused if the sheet was changed while the flange lay flat.

**Refused, in words:** a closed path; edges of several faces, or ones that do not follow each other; a sharp corner beside an arc or a curve; radii the path has no room for; a flange that reaches past the center of a turn; a blank that would run over itself or over the face; a profile that stays in the face's plane; a second swept flange on the sheet; other sheet metal features while the flange is formed; a cut across the flange's bends. A free edge stretched by more than 40 % is a warning.
