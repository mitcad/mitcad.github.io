# `sheet_swept_flange`

A flange of an open profile carried along connected edges of one flat face of a sheet, joined to it.

A feature definition of type `sheet_swept_flange` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Insert Sheet Parts › sheet_swept_flange](../topics/insert-sheet-parts.md#sheet_swept_flange).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch`, `curves` |  |  |  |  | the flange profile, sketch lines and arcs joined end to end, in a plane square to the path at one of its ends. |
| `path` | boolean |  | `false` | no | free edges of one flat face that follow each other along its outline, in any order; two ends are needed. |
| `radius`, `k_factor` |  |  |  |  | the inside radius and the K-factor of the bends along the flange (longitudinal). |
| `transverse_radius` |  |  |  |  | the least radius the flange has where a sharp corner of the path is rounded, by an arc tangent to the two edges, whether they are lines, arcs or other curves. |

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

A flange of an open profile carried along connected edges of one flat face of a sheet, joined to it. The edges may be lines, arcs and other curves; a sharp corner between two of them is rounded, in the flange and in the face.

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
- `transverse_radius`: the least radius the flange has where a sharp corner of the path is rounded, by an arc tangent to the two edges, whether they are lines, arcs or other curves. A picked arc or curve keeps its shape and is only shortened there. `transverse_k_factor`: the K-factor through the thickness where the path turns.

Each of the four left out is the sheet's rules' (their bend radius, their K-factor). Radii are positive, K-factors from 0 to 1. Rules that develop by a table, an equation or measured allowances give no K-factor, so the flange needs its own.

**The sheet** stays one body and gets the panel `{"feature":F,"slot":0}`, whose chart (`"type":"swept"`) is the blank beside the face in the face's own coordinates. Its boundary references are `{"type":"generated","feature":F, "slot":n}`: 1 across the path's start, 2 across its end, `1000 + i` along the path's run `i` (one for a curve that turns both ways, by the first of its runs), and `2000 + 4 i + p` on the free edge, `p` 1 for the straight part of a straight run, 0 and 2 for its parts before and after that which a turn is laid flat over, 0 for a curved run, 2 and 3 for the parts at its start and its end which the turn beside it is laid flat over. The arcs that round the face are `5001`, `5002`, …. The first free corner is `1` to `2001`.

**The Flat Pattern** keeps the area of the formed neutral surface where the path turns, and the profile's developed length beside straight edges. The latter is exact. A flange that turns cannot be laid flat without stretching, so `flat_pattern` (and a drawing's flat view in `drawing`) then has

```json
"approximation":{"method":"area","transitions":[
 {"bend":{"feature":"F5","slot":1},"turn":-0.5236,"inside_radius":6,
  "formed_area":1217.906,"blank_area":1217.906,
  "formed_edge":42.261,"blank_edge":51.238,"strain":-0.1752}]}
```

one entry for each turn: `turn` in radians (positive about a center on the flange's side), the area of the neutral surface over it and of the blank there, and the free edge's length formed and on the blank; `strain` is how far that edge is stretched (negative: shrunk). They are taken over the part of the path the turn is laid flat over: its arc and parts of the edges beside it, straight or curved. What a tighter turn takes of an arc or a curve is counted with that turn. The pattern's `bends` are the profile's arcs (slots from 0, along the flange) and then the path's turns (across it), each with its own radius, K-factor and allowance. A bend along a path that turns has `"curved":true`: its center line is a curve drawn as short lines, with one note in a drawing.

**Sheet features on it.** `sheet_cut` on a flat part of the flange or on the sheet's flat faces (also across the edge between them, where the profile starts in the face's plane), `sheet_corner_round`, `sheet_corner_chamfer`, and holes and cuts through the thickness by other features. `sheet_unfold` lays the flange flat whole: `bends` empty or any of its bends, together with other bends of the sheet that are listed; `stationary` a face of the sheet or the flange's panel, with `stationary_at` the point of it that stays. `sheet_refold` forms it again as it was; it is refused if the sheet was changed while the flange lay flat.

**Refused, in words:** a closed path; edges of several faces, or ones that do not follow each other; a sharp corner beside an arc or a curve where no arc of the radius fits; radii the path has no room for; a flange that reaches past the center of a turn; a turn towards the flange whose blank would fold over itself (a steep corner with short edges beside it, or beside an arc that itself turns towards the flange); a blank that would run over itself or over the face; a profile that stays in the face's plane; a second swept flange on the sheet; other sheet metal features while the flange is formed; a cut across the flange's bends. A free edge stretched by more than 40 % is a warning.

#### Folding: a sheet between its flat pattern and the finished part

The `sheet_folding` query gives a sheet body at a stage of its folding. It reads the body and its Flat Pattern as they are (a new item's settings when it has none) and changes nothing.

```json
{"query": "sheet_folding", "body": "F3.b0", "percent": 40}
{"query": "sheet_folding", "body": "F3.b0", "fold": 2, "degrees": 45, "collision": true}
```

| Field | Meaning |
|---|---|
| `body` | the sheet-metal body |
| `percent` | the place on the way: 0 the flat pattern, 100 (the default) the finished part. Each step has an equal part of it |
| `fold`, `degrees` | instead of `percent`: a fold by its number in the Bend Order turned by so many degrees (its whole angle when left out), the folds before it done |
| `together` | true: every fold by the same share of its angle. Not with `fold` |
| `mesh` | `none` (the default), `full` (lists), `packed` (base64 of 32-bit little-endian numbers) or `moved` (packed `points` and `normals` alone: the triangles are the same at every stage) |
| `collision` | true: also look for the first stage, from the flat pattern to this one, at which the sheet runs into itself |

The answer:

| Field | Meaning |
|---|---|
| `percent`, `together`, `steps` | the place, and how many steps the folding has |
| `folds` | each fold: `number` in the Bend Order (null without a bend line, and for rolled and formed faces together), `bend`, `degrees` in the finished part (signed as the bend's angle), `turned` at this stage, `open` (an Unfold leaves it flat), `from` and `to` (the part of the way it turns in, percent) |
| `fold` | the step under way: `step`, `numbers`, `degrees` now, `of` the whole angle, `walls` (indices of the bends and faces that turn); null with `together` |
| `volume`, `bounds` | of the stage, mm³ and mm, in the body's component |
| `notes` | what the stage does not show, or shows another way, in words |
| `mesh` | `points`, `normals`, `triangles`, `owners` (each triangle's panel or bend), `lines` (the sheet's edges as pairs of points), `walls` (`domain` and `name` of each owner) |
| `collision` | null, or the first one: `percent`, `fold` as above, `at` (where they meet), `walls` (the two: `owner`, `domain`, `name`) |
| `collision_notes` | what the search does not look at, in words |

**The stage.** A bend turned by the share `s` of its angle lies on the neutral radius `Rn / s`, so its developed length `BA = |angle| Rn` is the same at every stage whatever the allowance method; at 0 it is the Flat Pattern's strip and at 100 the bend's cylinder. A stage's volume differs from the part's by `BA width t (t/2 - K t) / Rn (1 - s)` for each bend. A rolled face turns the same way, a cone and a lofted transition strip by strip between their generators or rulings; both ends are exact. Folds on one line that hold the same two walls turn together.

**The collision.** The walls are looked at 0.01 mm in from their surfaces and free edges, so that walls that only touch pass. Tools and dies are not looked at. With `collision` a live query runs as a model job ([Long live queries as model jobs](../topics/long-live-queries-as-model-jobs.md)).

**Refused**, in words: a body that is no sheet or whose Flat Pattern is not valid, a sheet with no folds, one laid flat approximately (by triangles), one folded along a curved line or with a swept flange, a ring of walls that does not stay closed while its folds turn, a fold there is not and an angle past the fold's own.
