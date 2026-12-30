# `drafting_line_display`

Sets a drawing's line type scales and whether line weights are shown, in one undo step.

A command of [2D drafting › Layers, line types and the Properties palette › `drafting_line_display`](../topics/2d-drafting.md#drafting_line_display). Run as `{"cmd": "drafting_line_display", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `celtscale` | number |  |  | no | The line type scale new entities take |
| `lineweights_shown` | boolean |  |  | no | Line weights shown on the screen (they always plot) |
| `ltscale` | number |  |  | no | The global line type scale: every line type's dashes |

## Example

```json
{
  "cmd": "drafting_line_display",
  "drawing": "D1",
  "lineweights_shown": true,
  "ltscale": 2
}
```

## Result

drawing, ltscale, celtscale, lineweights_shown.

## In the reference

```json
{"cmd": "drafting_line_display", "drawing": "D1", "ltscale": 2, "celtscale": 1,
 "lineweights_shown": true}
```

- `ltscale` (`$LTSCALE`, every line type's dashes), `celtscale` (`$CELTSCALE`, the scale new entities take), `lineweights_shown` (`$LWDISPLAY`: line weights on the screen; they always plot). Answer: the three.
