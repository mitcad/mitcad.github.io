# `sketch.set_active`

Makes constraints and dimensions inactive (kept, left out of the solve) or active again.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.set_active", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing_sketch` | object | mm |  | yes, or `sketch` | In place of sketch: a sketch under a drawing view, which the command edits as it edits a design sketch, in the sketch's own coordinates (true size, mm), changing nothing of the design; give either sketch or drawing_sketch, not both |
| `items` | array of string |  |  | yes | The constraints and dimensions (k<n>) |
| `sketch` | string |  |  | yes, or `drawing_sketch` | The sketch (a planar sketch's uid); give either sketch or drawing_sketch, not both |
| `active` | boolean |  | `true` | no | Active |
| `reason` | string |  |  | no | Why inactive (with active false) |

## Example

```json
{
  "active": false,
  "cmd": "sketch.set_active",
  "items": [
    "k4"
  ],
  "sketch": "F1"
}
```

## Result

Notes: inactive ones are kept but left out of the solve; activating is refused, the sketch left as it was, when the sketch then does not solve ("the activated constraints can't hold with other constraints of the sketch (in conflict: 1)") or an activated one is implied by the others; an equal spacing and its spacing dimension go together (activating the dimension activates its equal spacing; deactivating the dimension alone leaves the equal spacing); `made` lists the items whose state changed; undo step `Activate in Sketch1` / `Deactivate in Sketch1` (see [Inactive constraints and dimensions](../topics/adding-constraints-and-dimensions-to-a-sketch.md#inactive-constraints-and-dimensions))

## Refusals and errors

- inactive ones are kept but left out of the solve; activating is refused, the sketch left as it was, when the sketch then does not solve ("the activated constraints can't hold with other constraints of the sketch (in conflict: 1)") or an activated one is implied by the others; an equal spacing and its spacing dimension go together (activating the dimension activates its equal spacing; deactivating the dimension alone leaves the equal spacing); `made` lists the items whose state changed; undo step `Activate in Sketch1` / `Deactivate in Sketch1` (see [Inactive constraints and dimensions](../topics/adding-constraints-and-dimensions-to-a-sketch.md#inactive-constraints-and-dimensions))

## Also described in

- [Sketch commands › Partly implied and redundant constraints](../topics/sketch-commands.md#partly-implied-and-redundant-constraints)
- [Adding constraints and dimensions to a sketch › Inactive constraints and dimensions](../topics/adding-constraints-and-dimensions-to-a-sketch.md#inactive-constraints-and-dimensions)
