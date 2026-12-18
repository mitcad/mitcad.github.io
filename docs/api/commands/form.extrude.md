# `form.extrude`

Extrudes cage faces along their normals.

A command of [Form: subdivision surfaces from a control cage: `form` and `form.*`](../topics/form-subdivision-surfaces-from-a-control-cage-form-and-form.md). Run as `{"cmd": "form.extrude", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `distance` | number | mm |  | yes | mm along the faces' normals; negative: inwards |
| `faces` | array of integer |  |  | yes | The faces: ids in the whole cage (a negative id is the mirror image of a stored one on a symmetric cage; form_cage lists them) |
| `form` | string |  |  | yes | The Form (its uid) |
| `preview` | boolean |  | `false` | no | Nothing changes: the answer has the edited cage and its limit mesh (3 steps), for an editor's drag |

## Example

```json
{
  "cmd": "form.extrude",
  "distance": 10,
  "faces": [
    3
  ],
  "form": "F1"
}
```

## Result

vertices, faces (the side faces); the faces moved keep their ids.

`vertices`, `faces` (the side faces on the edges round the selection); the faces moved keep their ids
