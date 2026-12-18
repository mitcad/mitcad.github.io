# `sheet_corner_relief`

Corner Relief relieves the junction of two bends.

A feature definition of type `sheet_corner_relief` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › sheet_corner_relief](../topics/feature-definitions.md#sheet_corner_relief).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "bends": [
      {
        "feature": "F4",
        "slot": 0
      },
      {
        "feature": "F5",
        "slot": 0
      }
    ],
    "body": "F3.b0",
    "relief": {
      "depth": 2,
      "type": "round",
      "width": 6
    },
    "type": "sheet_corner_relief"
  }
}
```

## In the reference

Corner Relief relieves the junction of two bends.

```json
{"type":"sheet_corner_relief","body":"F3.b0",
 "bends":[{"feature":"F4","slot":0},{"feature":"F5","slot":0}],
 "relief":{"type":"round","width":6,"depth":2}}
```

| Field | Meaning |
|---|---|
| `body` | The sheet body. |
| `bends` | The two bends whose junction is relieved. |
| `panel` | The panel held while the junction is developed: one both bends leave, needed only when they share several; without a common panel, one joining either bend (default: the panel next to the first bend on the seam path to the second). |
| `relief` | Overrides the rules' `corner_relief`: `round`, `rectangular` or `tear`. |

The junction is found with a panel held and the bends developed into its plane: the panel both bends leave. Bends that leave no common panel (their panels meet through planar seams, other panels or bends) are developed together with every bend on the seam path between them, holding the panel next to the first bend on the shortest such path, or `panel`, which must then join one of the two bends ("joins neither" otherwise). `s` measures the distance from the tangent line through which the development reaches a bend (the one on the common panel) into its strip; the `s = 0` lines meet at the junction `J0` and the centrelines (`s = BA/2`) at `C`, which does not depend on that choice. The relief is cut from all material in the panel's developed plane exactly as `sheet_cut` does, then the input configuration returns.

| `type` | Removed region |
|---|---|
| `round` | disc of diameter `width` centred at `C` |
| `rectangular` | the crossing of two bands of width `width` centred on the two centrelines: for perpendicular bends the square of side `width` centred at `C` with sides along both bends' developed directions, otherwise the parallelogram with sides parallel to both bend lines and `width` across each strip (area `width^2 / sin(angle)`) |
| `tear` | exactly the crossing zone `0 <= s1 <= BA1`, `0 <= s2 <= BA2`, the minimum separation of the two bend zones; no size |

`depth` is used by bend reliefs only. A corner relief is never `slit`: `A corner relief is Rectangular, Round or Tear: the slit of a bend relief's Tear does not relieve a corner.` Relief curves are generated curves of the feature (`F<relief>/g<k>`) and keep that provenance through later cuts, Unfold and Refold.

Refused: parallel bends (no junction), bends not connected through registered seams, a relief that removes a whole panel or strip (the flange is too short for it) or disconnects the sheet, and one reaching a seam of a third, folded bend. A relief that removes nothing warns `the corner relief removes no material at the junction`.

#### Corner Relief: the rules' relief at flange corners

A `sheet_flange` whose bend meets another bend at a corner cuts the rules' `corner_relief` there itself, in the face both bends leave, developed as `sheet_corner_relief` develops it. The corners are:

- a flange on the next edge of a corner from an earlier one: its trim cuts the earlier bend back to its own tangent line, and the two bends' seams on the face end at the same point (any bend of the sheet whose seam on the face ends where the flange's bend's seam ends, the two not parallel);
- the corners between the edges of a flange on several edges (not a corner across a recorded gap, whose bends leave no common face), and where one of its bends meets another flange's bend in the same way.

Such a corner leaves the bends' crossing zone open: the earlier bend ends at the later bend's tangent line and the later bend runs to the earlier one's. A flange on several edges opens its corners the same way: at a corner between two of its edges on one face, each bend runs on to the other bend's tangent line rather than ending where it clears the corner's bisecting plane (half the Corner Gap off it), as far as its wall covers it (with a Corner Gap above `sqrt2 r` at a square corner the wall's root ends first, and the bend with it). The walls keep their miters and gaps. A reflex corner of the face, a bend past a half turn, or a corner where the other tangent line would end the bend sooner keep the bisecting plane's end.

The relief at a flange corner is measured from `J0`, where the two tangent lines on the face meet (the inner corner of the crossing zone), outward, not centred at `C` inside a zone that holds no material:

| `type` | At a flange corner |
|---|---|
| `tear` | nothing more: the two bends meet at `J0` |
| `rectangular` | the crossing zone grown by `width` toward the face, `-width <= s1 <= BA1`, `-width <= s2 <= BA2`: each bend ends `width` short of the other's tangent line, and the face loses a square of side `width` at its corner (a parallelogram at an oblique corner), `width^2 + width (BA1 + BA2)` at a square corner |
| `round` | a disc of diameter `width` centred at `J0`: a quarter of it from the face's corner and the end of each bend beside it, `3 pi width^2 / 16` at a square corner while `width / 2 <= BA` |

Every width cuts, the narrower ones too, so the three types differ at every corner: against Tear, a square corner loses `width^2 + width (BA1 + BA2)` of flat area for Rectangular and `3 pi width^2 / 16` for Round. The relief follows rule edits on recompute. The Corner Relief feature's own shapes are those centred at `C` (above).

The relief is not cut:

- when the rules' `flange_corner_relief` is not true ([sheet_rules](../topics/feature-definitions.md#sheet_rules));
- when the rules' `process` is not metal;
- by a flange with a `relief` of its own, or at a bend whose flange, bend or fold has one (those corners stay as they are);
- at a corner whose two bends a `sheet_corner_relief` names: that feature relieves the corner instead. The flange reads the definitions of the Corner Relief features that name its bends (they come later in the timeline), so adding, editing, suppressing or deleting one evaluates the flange again. A flange on several edges does not open that corner either: its bends end at the bisecting plane there;
- at a reflex corner of the face (the bends run on past each other's tangent lines).

Its outline is the flange's generated curves `g90` to `g93` of its first corner, `g190` on for the next. A relief that removes a whole face, bend or wall, or that reaches a seam of a third folded bend, makes the flange fail: `… The Corner Relief of the sheet rules does not fit at this flange's corner: make Corner Relief Width smaller, or give the flange a relief of its own`. Imported designs set `flange_corner_relief` to false and keep the file's corners.

The same corner relief is cut where a Corner Seam's trimmed bend meets a bend of the other wall ([sheet_corner_seam](../topics/feature-definitions.md#sheet_corner_seam)).
