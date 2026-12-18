# `sketch3d.detach`

Removes points' attachments and their relations with reference curves.

A command of [3D sketch commands › Linked references of 3D sketches](../topics/3d-sketch-commands.md#linked-references-of-3d-sketches). Run as `{"cmd": "sketch3d.detach", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `points` | array of string |  |  | yes | The points (p<n>) |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |

## Example

```json
{
  "cmd": "sketch3d.detach",
  "points": [
    "p1"
  ],
  "sketch": "F1"
}
```

## Result

removes each point's attachment, its Point on Curve and Midpoint relations with reference curves (a reference curve nothing uses any more goes with them) and its On Face relations; the point stays where it is, free as far as the other relations allow (`removed`); `Detach`

## Also described in

- [3D sketch commands › Editing 3D sketches › Editing in the application](../topics/3d-sketch-commands.md#editing-in-the-application)
