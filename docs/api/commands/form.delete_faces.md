# `form.delete_faces`

Deletes cage faces; the cage opens there.

A command of [Form: subdivision surfaces from a control cage: `form` and `form.*`](../topics/form-subdivision-surfaces-from-a-control-cage-form-and-form.md). Run as `{"cmd": "form.delete_faces", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `faces` | array of integer |  |  | yes | The faces: ids in the whole cage (a negative id is the mirror image of a stored one on a symmetric cage; form_cage lists them) |
| `form` | string |  |  | yes | The Form (its uid) |
| `preview` | boolean |  | `false` | no | Nothing changes: the answer has the edited cage and its limit mesh (3 steps), for an editor's drag |

## Example

```json
{
  "cmd": "form.delete_faces",
  "faces": [
    6
  ],
  "form": "F1"
}
```

## Result

removed_faces, removed_vertices.

`removed_faces`, `removed_vertices` (those no face uses any more); the cage opens there
