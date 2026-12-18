# `form.scale`

Scales cage vertices, edges and faces about a centre.

A command of [Form: subdivision surfaces from a control cage: `form` and `form.*`](../topics/form-subdivision-surfaces-from-a-control-cage-form-and-form.md). Run as `{"cmd": "form.scale", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `form` | string |  |  | yes | The Form (its uid) |
| `center` | array of number |  |  | no | The centre; left out: the selection's centre |
| `edges` | array of array of integer |  |  | no | Edges |
| `faces` | array of integer |  |  | no | Faces: ids in the whole cage (a negative id is the mirror image of a stored one on a symmetric cage; form_cage lists them) |
| `factor` | number |  |  | no | One factor for every axis (not zero) |
| `factors` | array of number |  |  | no | Instead of factor: factors along x, y and z (not zero) |
| `preview` | boolean |  | `false` | no | Nothing changes: the answer has the edited cage and its limit mesh (3 steps), for an editor's drag |
| `vertices` | array of integer |  |  | no | Vertices: ids in the whole cage (a negative id is the mirror image of a stored one on a symmetric cage; form_cage lists them) |

## Example

```json
{
  "cmd": "form.scale",
  "faces": [
    3
  ],
  "factor": 1.5,
  "form": "F1"
}
```

## Result

moved.

`moved`
