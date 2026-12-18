# `flat_pack`

`add_flat_pack` turns a box solid into the six plates of a laser-cut box: the `flat_pack` feature and a cut sheet with its plates nested (`add_cut_sheet` with `nest`), one undo step "Flat Pack";…

A feature definition of type `flat_pack` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Sheet process profiles › Flat Pack](../topics/sheet-process-profiles.md#flat-pack).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F1.b0",
    "clearance": 0.1,
    "finger_width": 15,
    "thickness": 6,
    "type": "flat_pack"
  }
}
```

## In the reference

```json
{"cmd":"add_flat_pack","body":"F1.b0","thickness":6,"finger_width":15,"width":1000,"height":600}
```

`add_flat_pack` turns a box solid into the six plates of a laser-cut box: the `flat_pack` feature and a cut sheet with its plates nested (`add_cut_sheet` with `nest`), one undo step "Flat Pack"; refused, it leaves nothing. The answer has the feature's `uid`, its `bodies`, the cut sheet's `drawing` and its `warnings`. `width`, `height` and `kerf` are the cut sheet's.

```json
{"type":"flat_pack","body":"F1.b0","thickness":6,"finger_width":15,"clearance":0.1}
```

The body must be a rectangular block along the component's axes (its volume that of its box; else refused: "Flat Pack takes a box: …"). Its box is the outside of the flat pack, or with `inside` the room inside it. The plates are the bottom, the top, the front (smallest y), the back, the left (smallest x) and the right, the bodies `F<feature>.b0` to `.b5` in that order, each drawn to the outside of its edges, with Finger Joint's plan at every edge (a corner of three plates kept by the first in that order); the block is removed. `finger_width` defaults to 2.5 times the thickness, `clearance` to 0.1 mm. A side not longer than twice the thickness is refused.
