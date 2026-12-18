# `reattach_proposal`

Gives a reference (a drawing's pick, a joint's origin, a face name) with each face a linked design read again could not find replaced by the face proposed for it, the one at its place in the new body's face order, or null when none is proposed. Nothing changes.

A query of [Update Link's preview and Re-attach](../topics/update-links-preview-and-re-attach.md). Asked as `{"query": "reattach_proposal", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `pick` |  |  |  |  | (any JSON: a drawing's pick, a joint's origin, a feature's definition, a face's name) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "pick": {
    "geometry": "F3:replaced(F3:import(4))",
    "occurrence": "Brace:1"
  },
  "query": "reattach_proposal"
}
```

## Result

`pick` with each face marked gone replaced by the face proposed for it, also inside edges' and vertices' names, or `null` when none is proposed

## In the reference

**Re-attach.** A face gone with a proposal ([Faces of a linked design followed when it is read again](../topics/faces-of-a-linked-design-followed-when-it-is-read-again.md)) is put into what used it only when asked:

```json
{"query": "reattach_proposal", "pick": {"occurrence": "Brace:1", "geometry": "F3:replaced(F3:import(4))"}}
{"cmd": "reattach_feature", "uid": "F12"}
```

A drawing's annotation takes its new pick through `edit_drawing_annotation`'s `picks`, its format, tolerance, place and texts kept.

## Also described in

- [Update Link's preview and Re-attach](../topics/update-links-preview-and-re-attach.md)
