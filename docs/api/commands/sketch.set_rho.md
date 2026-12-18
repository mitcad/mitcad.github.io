# `sketch.set_rho`

Changes a conic's Rho: a number between 0 and 1, a parameter's name or an expression of parameters (the conic follows it); an empty text stops it following a parameter.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.set_rho", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curve` | string |  |  | yes | The conic (c<n>) |
| `rho` | number or string | mm or rad |  | yes | Its Rho: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |

## Example

```json
{
  "cmd": "sketch.set_rho",
  "curve": "c4",
  "rho": "shoulder_rho",
  "sketch": "F1"
}
```

## Result

Notes: one undo step `Change Rho in <sketch>`; refused for a curve that is no conic and a value outside (0, 1); see [Conic curves in a sketch](../topics/sketch-commands.md#conic-curves-in-a-sketch)

## Refusals and errors

- one undo step `Change Rho in <sketch>`; refused for a curve that is no conic and a value outside (0, 1); see [Conic curves in a sketch](../topics/sketch-commands.md#conic-curves-in-a-sketch)

## Also described in

- [Sketch commands › Conic curves in a sketch](../topics/sketch-commands.md#conic-curves-in-a-sketch)
