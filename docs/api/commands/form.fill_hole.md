# `form.fill_hole`

Fills the opening a boundary edge of the cage lies on, so that the cage closes there: one face, or with quads and an even number of edges round it a grid of quads. On a symmetric cage the mirrored opening is filled too; an opening across the symmetry plane is refused.

A command of [Form: subdivision surfaces from a control cage: `form` and `form.*`](../topics/form-subdivision-surfaces-from-a-control-cage-form-and-form.md). Run as `{"cmd": "form.fill_hole", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `edge` | array of integer |  |  | yes | An edge of the opening (boundary true in form_cage): [a, b], its two vertices' ids in the whole cage (a negative id is the mirror image of a stored one on a symmetric cage; form_cage lists them) |
| `form` | string |  |  | yes | The Form (its uid) |
| `preview` | boolean |  | `false` | no | Nothing changes: the answer has the edited cage and its limit mesh (3 steps), for an editor's drag |
| `quads` | boolean |  | `false` | no | A grid of quads, as edge loops across one face would leave, when the opening has an even number of edges |

## Example

```json
{
  "cmd": "form.fill_hole",
  "edge": [
    5,
    6
  ],
  "form": "F1"
}
```

```json
{
  "cmd": "form.fill_hole",
  "edge": [
    5,
    6
  ],
  "form": "F1",
  "quads": true
}
```

## Result

faces, vertices (the new ones), closed; undo step Fill Hole in <Form>.

`faces`, `vertices` (the new ones), `closed` (whether the whole cage is closed now); undo step `Fill Hole in Form1`. The opening the edge lies on (the loop of boundary edges through it) is filled with one face, or with `quads` and an even number `n` of edges round it with a grid of `a` x `b` quads (`a + b = n / 2`, `a` = `n / 4` rounded down; the corners where the opening turns most; the inner vertices on the Coons patch of its sides), as edge loops across one face would leave; an odd number of edges takes one face. The new faces run as the faces round the opening do. On a symmetric cage the mirrored opening is filled too; an opening across the symmetry plane (a face beside the plane taken out) is refused (`the opening crosses the symmetry plane: take the symmetry away to fill it`), as is an edge with a face on both sides (`a picked edge is not on an opening of the cage: ...`) and an opening that meets another at a vertex

## Refusals and errors

- On a symmetric cage the mirrored opening is filled too; an opening across the symmetry plane (a face beside the plane taken out) is refused (`the opening crosses the symmetry plane: take the symmetry away to fill it`), as is an edge with a face on both sides (`a picked edge is not on an opening of the cage: ...`) and an opening that meets another at a vertex
- On a symmetric cage the mirrored opening is filled too; an opening across the symmetry plane is refused.
