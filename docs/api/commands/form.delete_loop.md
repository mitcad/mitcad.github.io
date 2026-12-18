# `form.delete_loop`

Deletes the edge loop through an edge.

A command of [Form: subdivision surfaces from a control cage: `form` and `form.*`](../topics/form-subdivision-surfaces-from-a-control-cage-form-and-form.md). Run as `{"cmd": "form.delete_loop", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `edge` | array of integer |  |  | yes | An edge of the loop: [a, b], its two vertices' ids in the whole cage (a negative id is the mirror image of a stored one on a symmetric cage; form_cage lists them) |
| `form` | string |  |  | yes | The Form (its uid) |
| `preview` | boolean |  | `false` | no | Nothing changes: the answer has the edited cage and its limit mesh (3 steps), for an editor's drag |

## Example

```json
{
  "cmd": "form.delete_loop",
  "edge": [
    1,
    2
  ],
  "form": "F1"
}
```

## Result

removed_vertices, removed_faces.

`removed_vertices`, `removed_faces`: the edge loop through the edge (on along the edge across at each vertex of four quads) goes, the faces either side of it become one and its vertices between two edges go
