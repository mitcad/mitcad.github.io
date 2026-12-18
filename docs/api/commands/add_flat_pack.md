# `add_flat_pack`

Turns a box body into the six finger-jointed plates of a laser-cut box (a flat_pack feature) and lays them out on a new cut sheet, nested, in one undo step.

A command of [Sheet process profiles › Flat Pack](../topics/sheet-process-profiles.md#flat-pack). Run as `{"cmd": "add_flat_pack", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` | string |  |  | yes | The box: a rectangular block along the component's axes (its uid, F2.b0) |
| `thickness` | number or string | mm |  | yes | The sheet's thickness, mm (or an expression) |
| `clearance` | number or string | mm |  | no | Each finger's clearance in its slot on each side, mm; 0.1 when left out |
| `finger_width` | number or string | mm |  | no | The fingers' width, mm; 2.5 times the thickness when left out |
| `height` | number | mm |  | no | The cut sheet's height, mm |
| `inside` | boolean |  | `false` | no | The box is the room inside the plates |
| `kerf` | number | mm |  | no | The cut sheet's kerf, mm (0 to 10) |
| `width` | number | mm |  | no | The cut sheet's width, mm |

## Example

```json
{
  "body": "F1.b0",
  "cmd": "add_flat_pack",
  "finger_width": 15,
  "height": 600,
  "thickness": 6,
  "width": 1000
}
```

## Result

uid, bodies, drawing, warnings.

## Refusals and errors

- `add_flat_pack` turns a box solid into the six plates of a laser-cut box: the `flat_pack` feature and a cut sheet with its plates nested (`add_cut_sheet` with `nest`), one undo step "Flat Pack"; refused, it leaves nothing.
- The body must be a rectangular block along the component's axes (its volume that of its box; else refused: "Flat Pack takes a box: …").
- A side not longer than twice the thickness is refused.

## In the reference

```json
{"cmd":"add_flat_pack","body":"F1.b0","thickness":6,"finger_width":15,"width":1000,"height":600}
```

`add_flat_pack` turns a box solid into the six plates of a laser-cut box: the `flat_pack` feature and a cut sheet with its plates nested (`add_cut_sheet` with `nest`), one undo step "Flat Pack"; refused, it leaves nothing. The answer has the feature's `uid`, its `bodies`, the cut sheet's `drawing` and its `warnings`. `width`, `height` and `kerf` are the cut sheet's.

```json
{"type":"flat_pack","body":"F1.b0","thickness":6,"finger_width":15,"clearance":0.1}
```

The body must be a rectangular block along the component's axes (its volume that of its box; else refused: "Flat Pack takes a box: …"). Its box is the outside of the flat pack, or with `inside` the room inside it. The plates are the bottom, the top, the front (smallest y), the back, the left (smallest x) and the right, the bodies `F<feature>.b0` to `.b5` in that order, each drawn to the outside of its edges, with Finger Joint's plan at every edge (a corner of three plates kept by the first in that order); the block is removed. `finger_width` defaults to 2.5 times the thickness, `clearance` to 0.1 mm. A side not longer than twice the thickness is refused.
