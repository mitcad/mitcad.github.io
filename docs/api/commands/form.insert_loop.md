# `form.insert_loop`

Inserts an edge loop across the quads on either side of an edge.

A command of [Form: subdivision surfaces from a control cage: `form` and `form.*`](../topics/form-subdivision-surfaces-from-a-control-cage-form-and-form.md). Run as `{"cmd": "form.insert_loop", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `edge` | array of integer |  |  | yes | An edge the loop crosses: [a, b], its two vertices' ids in the whole cage (a negative id is the mirror image of a stored one on a symmetric cage; form_cage lists them) |
| `form` | string |  |  | yes | The Form (its uid) |
| `at` | number |  | `0.5` | no | Where along the edge, from its first vertex |
| `preview` | boolean |  | `false` | no | Nothing changes: the answer has the edited cage and its limit mesh (3 steps), for an editor's drag |

## Example

```json
{
  "at": 0.25,
  "cmd": "form.insert_loop",
  "edge": [
    1,
    2
  ],
  "form": "F1"
}
```

## Result

vertices, faces (the halves with new ids), edges (the new edges).

`vertices`, `faces` (the halves of the quads it split that got new ids), `edges` (the new edges across them); the loop runs across the quads on either side of the edge, from each to the one beyond its opposite edge, until it closes, meets the cage's boundary or a face that is not a quad (which takes the new vertex)
