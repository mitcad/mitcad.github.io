# `form.rotate`

Turns cage vertices, edges and faces about an axis.

A command of [Form: subdivision surfaces from a control cage: `form` and `form.*`](../topics/form-subdivision-surfaces-from-a-control-cage-form-and-form.md). Run as `{"cmd": "form.rotate", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `angle` | number | rad |  | yes | Radians, right-handed about the axis |
| `axis` | array of number |  |  | yes | The axis' direction |
| `form` | string |  |  | yes | The Form (its uid) |
| `edges` | array of array of integer |  |  | no | Edges |
| `faces` | array of integer |  |  | no | Faces: ids in the whole cage (a negative id is the mirror image of a stored one on a symmetric cage; form_cage lists them) |
| `origin` | array of number |  |  | no | A point of the axis; left out: the selection's centre |
| `preview` | boolean |  | `false` | no | Nothing changes: the answer has the edited cage and its limit mesh (3 steps), for an editor's drag |
| `vertices` | array of integer |  |  | no | Vertices: ids in the whole cage (a negative id is the mirror image of a stored one on a symmetric cage; form_cage lists them) |

## Example

```json
{
  "angle": 0.5,
  "axis": [
    0,
    0,
    1
  ],
  "cmd": "form.rotate",
  "faces": [
    3
  ],
  "form": "F1"
}
```

## Result

moved.

`moved`
