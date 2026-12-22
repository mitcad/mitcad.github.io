# `delete_appearance`

Deletes a document appearance; bodies and faces that used it get the default look.

A command of [Appearances](../topics/appearances.md). Run as `{"cmd": "delete_appearance", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | string |  |  | yes | The appearance |

## Example

```json
{
  "cmd": "delete_appearance",
  "id": "red_gloss"
}
```

## Result

bodies, faces.

`bodies`: those that used it, which get the default look, and `faces` (`{"body", "face"}`) that used it, which get their body's, in the same undo step `Delete Appearance Red`; it also goes from the materials' lists of appearances and the components' choices

## Also described in

- [Optimize Design: unused resources](../topics/optimize-design-unused-resources.md)
- [Appearances that follow a feature's faces](../topics/appearances-that-follow-a-features-faces.md)
