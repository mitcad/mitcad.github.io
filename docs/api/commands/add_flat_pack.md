# `add_flat_pack`

Turns a box body into the six finger-jointed plates of a laser-cut box (a flat_pack feature) and lays them out on a new cut sheet, nested, in one undo step.

A command of [Commands › add_flat_pack](../topics/commands.md#add_flat_pack). Run as `{"cmd": "add_flat_pack", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` | string |  |  | yes | The box: a rectangular block along the component's axes (its uid, F2.b0) |
| `thickness` | number or string | mm |  | yes | The sheet's thickness, mm (or an expression) |
| `clearance` | number or string | mm |  | no | Each finger's clearance in its slot on each side, mm; 0.1 when left out |
| `finger_width` | number or string | mm |  | no | The fingers' width, mm; 2.5 times the thickness when left out |
| `height` | number or string | mm |  | no | The cut sheet's height; mm or an expression |
| `inside` | boolean |  | `false` | no | The box is the room inside the plates |
| `kerf` | number or string | mm |  | no | The cut sheet's own kerf, 0 to 10; From Rules when left out, which the plates have none of; mm or an expression |
| `width` | number or string | mm |  | no | The cut sheet's width; mm or an expression |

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

- A refused Flat Pack leaves nothing.

## In the reference

```json
{"cmd": "add_flat_pack","body":"F1.b0","thickness":6,"finger_width":15,"width":1000,"height":600}
```

Turns a box solid into the six plates of a laser-cut box: the [flat_pack](../topics/feature-definitions.md#flat_pack) feature and a cut sheet with its plates nested (`add_cut_sheet` with `nest`), one undo step "Flat Pack". `body` and `thickness` are needed; `inside`, `finger_width` and `clearance` are the feature's; `width`, `height` and `kerf` (0 to 10 mm) are the cut sheet's, as [`add_cut_sheet`](../topics/cut-sheets.md) takes them (the plates have no Sheet Rules, so without `kerf` the cut sheet says that it needs one). The answer has the feature's `uid`, its `bodies`, the cut sheet's `drawing` and its `warnings`. A refused Flat Pack leaves nothing. In the application, Flat Pack is offered for laser sheet only ([sheet_process](../topics/queries.md#sheet_process)).
