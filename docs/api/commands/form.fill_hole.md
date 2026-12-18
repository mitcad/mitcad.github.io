# `form.fill_hole`

Fills the opening a boundary edge of the cage lies on, so that the cage closes there: one face, or with quads and an even number of edges round it a grid of quads. On a symmetric cage the mirrored opening is filled too; an opening across the symmetry plane is refused.

A command of [Feature definitions › form › Form commands](../topics/feature-definitions.md#form-commands). Run as `{"cmd": "form.fill_hole", …}`.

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

`faces`, `vertices` (the new ones), `closed` (whether the whole cage is closed after the fill); undo step `Fill Hole in Form1`. The opening the edge lies on (the loop of boundary edges through it) is filled with one face, or with `quads` and an even number `n` of edges round it with a grid of `a` x `b` quads (`a + b = n / 2`, `a` = `n / 4` rounded down; the corners where the opening turns most; the inner vertices on the Coons patch of its sides), as edge loops across one face would leave; an odd number of edges takes one face. The new faces run as the faces round the opening do. On a symmetric cage the mirrored opening is filled too; an opening across the symmetry plane (a face beside the plane taken out) is refused (`the opening crosses the symmetry plane: take the symmetry away to fill it`), as is an edge with a face on both sides (`a picked edge is not on an opening of the cage: ...`) and an opening that meets another at a vertex

## Refusals and errors

- An edit is one undo step (`Extrude in Form1`, `Insert Edge Loop in Form1`, ...); one that is refused (an id the cage does not have, a cage the edit would leave invalid) or whose Form would then fail to evaluate leaves the document as it was.
- On a symmetric cage the mirrored opening is filled too; an opening across the symmetry plane (a face beside the plane taken out) is refused (`the opening crosses the symmetry plane: take the symmetry away to fill it`), as is an edge with a face on both sides (`a picked edge is not on an opening of the cage: ...`) and an opening that meets another at a vertex
- On a symmetric cage the mirrored opening is filled too; an opening across the symmetry plane is refused.

## In the reference

```json
{"cmd": "form.create", "primitive": {"type": "box", "size": [40, 30, 20], "segments": [2, 2, 1]}}
{"cmd": "form.extrude", "form": "F1", "faces": [3], "distance": 10}
{"cmd": "form.fill_hole", "form": "F1", "edge": [5, 6], "quads": true}
```

Every edit but `form.create` names its Form (`"form": "F3"`) and the vertices, edges and faces by their ids in the whole cage. On a symmetric cage an edit keeps the halves equal: a mirrored vertex moves its stored one by the mirror image of the motion, a vertex on the plane moves along the plane only, and extrusions and edge loops are made on the whole cage with their mirror images and the stored half cut from the result. An edit is one undo step (`Extrude in Form1`, `Insert Edge Loop in Form1`, ...); one that is refused (an id the cage does not have, a cage the edit would leave invalid) or whose Form would then fail to evaluate leaves the document as it was. With `preview` nothing changes: the answer has `preview`, the edited `cage` (as `form_cage` gives it) and its `limit` mesh (as `form_limit` gives it, 3 steps), for an editor's drag.

## Also described in

- [Feature definitions › form › Form commands](../topics/feature-definitions.md#form-commands)
