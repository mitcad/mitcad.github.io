# `sheet_jog`

A step in a sheet along one straight sketch line: two bends of the same angle in opposite directions with a flat wall between them, one feature with the sheet's own panels and bends.

A feature definition of type `sheet_jog` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Insert Sheet Parts › sheet_jog](../topics/insert-sheet-parts.md#sheet_jog).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "angle": "90 deg",
    "body": "F3.b0",
    "line": {
      "curve": "c1",
      "sketch": "F4"
    },
    "measure": "outside",
    "offset": "10 mm",
    "panel": {
      "feature": "F3",
      "slot": 0
    },
    "position": "bend_line",
    "stationary_side": "left",
    "type": "sheet_jog"
  }
}
```

## In the reference

A step in a sheet along one straight sketch line: two bends of the same angle in opposite directions with a flat wall between them, one feature with the sheet's own panels and bends. Both bends are the [Fold](../topics/feature-definitions.md#sheet_fold)'s.

```json
{"type":"sheet_jog","body":"F3.b0","panel":{"feature":"F3","slot":0},
 "line":{"sketch":"F4","curve":"c1"},"stationary_side":"left",
 "offset":"10 mm","measure":"outside","angle":"90 deg","position":"bend_line"}
```

| Field | Meaning |
|---|---|
| `body`, `panel` | the sheet and the flat face to step |
| `line` | one straight sketch line on the face's front or back: the first bend's |
| `stationary_side` | `left` or `right` of the directed line: the side that stays |
| `offset` | how far the moved part steps, more than 0, measured as `measure` says |
| `measure` | `outside` (the default), `inside` or `overall`, see below |
| `angle` | both bends' angle, more than 0 and at most 90 degrees; 90 when left out |
| `position` | where the first bend lies against the line, as a Fold's (`bend_line`, `inside`, `outside`, `edge`, `bend_end`) |
| `flip` | true: the step rises towards the sheet's front instead of its back |
| `radius`, `relief`, `allowance` | of both bends, in place of the rules', as a Fold's |
| `keep_length` | true (the default): the sheet keeps its length along the fixed face; false: it is folded from the blank as it is |

**The offset** is a distance between two parallel faces. With `h` from a surface of the fixed face to the same surface of the moved one and the thickness `t`:

| `measure` | From, to | `offset` |
|---|---|---|
| `outside` | the fixed face's outer side, the one the step rises from, to the moved face's outer side | `h` |
| `inside` | the clear step: the fixed face's outer side to the moved face's side towards it | `h - t` |
| `overall` | the whole height, both thicknesses with it | `h + t` |

!The offset measured Outside, Inside and Overall

**The sizes.** With the angle `a`, the inside radii `r1` and `r2` and `m = r1 + r2 + t` the two bends rise `m (1 - cos a)` by themselves. The wall between them is `w = (h - m (1 - cos a)) / sin a` long, and the step spans `p = m sin a + w cos a` along the fixed face. It takes `b1 + w + b2` of the blank, `b1` and `b2` the bends' allowances.

- **`keep_length`**: the moved part stays where the flat sheet had it, and the blank gets the difference `b1 + w + b2 - p`, which the Flat Pattern shows. The material is added across the middle of the step, or where the first bend ends when that lies further. What crosses that place goes straight on over the added length: a side square to the line is longer, a hole becomes longer with it, an oblique side gets a straight piece. Beyond it the bends, walls, beads and punched forms on the sheet move along. Where the step takes less than it spans (a small K-factor and hardly a wall), the blank gets shorter the same way.
- **Without it** the blank stays as it is and the part gets shorter by that difference.

**The least offset** is the one with no wall, `w = 0`: the second bend starts where the first one ends. A smaller one is refused with it: `The offset is too small for the step's two bends: the least that fits is 8 mm. A smaller angle or bend radius needs less.`

**The preview** lists `flange_sizes` as [a flange's](../topics/feature-definitions.md#flange-sizes-in-the-view): `angle` on the first bend's axis (turning from the fixed face onto the wall, the other way round about its `axis` with `flip`), `offset` (`{origin, direction}`: from the surface it is measured from, where the second bend ends), and in place of `offset`, when it is too small, `least_offset`: the least one that fits, in mm as `measure` measures it, rounded up to 0.001 mm.

**What it makes.** The bends are `{"feature":F,"slot":0}` (along the line) and `{"feature":F,"slot":1}`; the panels are `{"feature":F,"slot":0}`, the wall (none at the least offset), and `{"feature":F,"slot":1}`, the moved part. These names and the moved part's boundaries stay when the offset, the angle or the line changes, so features on it stay. [sheet_unfold](../topics/feature-definitions.md#sheet_unfold) and [sheet_refold](../topics/feature-definitions.md#sheet_refold) take the two bends together or one by one; the Flat Pattern, the Bend Order, bend notes, bend tables and the DXF have both, one up and one down.

Holes across the line, oblique sides, a line past the outline or one that ends inside the face (with the bend relief there), bends beside it and what moves along are as for a Fold, at both bends.

**Refused, in words:** a sheet of the Laser Sheet process, which does not fold; a curved line; an offset below the least; a sheet that ends inside the step; a bend, a bead or a punched form across the step; with `keep_length` a closed spline across the step, and a blank to be shortened with corners all along the step; and what a Fold refuses.
