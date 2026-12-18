# `sketch3d.fix`

Fixes points where they are, or removes their Fix.

A command of [3D sketch commands › Relations and dimensions of 3D sketches](../topics/3d-sketch-commands.md#relations-and-dimensions-of-3d-sketches). Run as `{"cmd": "sketch3d.fix", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `points` | array of string |  |  | yes | The points (p<n>) |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `fixed` | boolean |  | `true` | no | Fixed |

## Example

```json
{
  "cmd": "sketch3d.fix",
  "points": [
    "p1"
  ],
  "sketch": "F1"
}
```

## Result

Fix where each point is now; `fixed: false` (Unfix) removes the Fix only, an attachment stays (`removed`); `Fix` or `Unfix`

## Also described in

- [3D sketch commands › Editing 3D sketches › Editing in the application](../topics/3d-sketch-commands.md#editing-in-the-application)
