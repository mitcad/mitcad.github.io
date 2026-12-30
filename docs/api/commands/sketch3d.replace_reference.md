# `sketch3d.replace_reference`

Points an attachment or a reference curve at another source of its kind.

A command of [3D sketch commands › Linked references of 3D sketches](../topics/3d-sketch-commands.md#linked-references-of-3d-sketches). Run as `{"cmd": "sketch3d.replace_reference", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `item` | string |  |  | yes | An attachment (k<n>) or a reference curve (c<n>) |
| `sketch` | string |  |  | yes | The 3D sketch (its uid) |
| `source` | string or object |  |  | yes | The new source: "origin", or an object that names its kind by its keys ({"body", "vertex"}, {"body", "edge", "at"}, {"body", "face"}, {"sketch", "point"}, {"sketch", "curve", "at"}, {"feature"}), with "occurrence" (and "context") for another component's geometry |

## Example

```json
{
  "cmd": "sketch3d.replace_reference",
  "item": "k3",
  "sketch": "F2",
  "source": "origin"
}
```

## Result

the record follows another source of the same kind (a point for an attachment, a curve the sketch has no record of yet for a reference curve, a face for an On Face relation); what uses it stays; refused with nothing changed when the new source is not eligible or the sketch does not solve with it; `Replace Reference`

## Refusals and errors

- the record follows another source of the same kind (a point for an attachment, a curve the sketch has no record of yet for a reference curve, a face for an On Face relation); what uses it stays; refused with nothing changed when the new source is not eligible or the sketch does not solve with it; `Replace Reference`

## Also described in

- [Geometry a later feature moves](../topics/geometry-a-later-feature-moves.md)
- [3D sketch commands › Editing 3D sketches › Editing in the application](../topics/3d-sketch-commands.md#editing-in-the-application)
- [Replace Component](../topics/replace-component.md)
