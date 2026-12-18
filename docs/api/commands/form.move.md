# `form.move`

Moves cage vertices, edges and faces by an offset.

A command of [Form: subdivision surfaces from a control cage: `form` and `form.*`](../topics/form-subdivision-surfaces-from-a-control-cage-form-and-form.md). Run as `{"cmd": "form.move", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `by` | array of number | mm |  | yes | The offset [x, y, z], mm |
| `form` | string |  |  | yes | The Form (its uid) |
| `edges` | array of array of integer |  |  | no | Edges |
| `faces` | array of integer |  |  | no | Faces: ids in the whole cage (a negative id is the mirror image of a stored one on a symmetric cage; form_cage lists them) |
| `preview` | boolean |  | `false` | no | Nothing changes: the answer has the edited cage and its limit mesh (3 steps), for an editor's drag |
| `vertices` | array of integer |  |  | no | Vertices: ids in the whole cage (a negative id is the mirror image of a stored one on a symmetric cage; form_cage lists them) |

## Example

```json
{
  "by": [
    0,
    0,
    5
  ],
  "cmd": "form.move",
  "faces": [
    3
  ],
  "form": "F1"
}
```

## Result

moved (the stored vertices that moved); undo step Move in <Form>.

`moved`: the stored vertices that moved; undo step `Move in Form1`
