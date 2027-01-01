# `form.transform`

Scales cage vertices, edges and faces along x, y and z about a point, then turns them about x, then y, then z through it, then moves them, as one edit (Edit Form's Transform).

A command of [Form: one edit that turns and moves](../topics/form-one-edit-that-turns-and-moves.md). Run as `{"cmd": "form.transform", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `form` | string |  |  | yes | The Form (its uid) |
| `angles` | array of number | rad |  | no | Radians about x, then y, then z, right-handed; default none |
| `by` | array of number | mm |  | no | The move after the turn [x, y, z], mm; default none |
| `edges` | array of array of integer |  |  | no | Edges |
| `faces` | array of integer |  |  | no | Faces: ids in the whole cage (a negative id is the mirror image of a stored one on a symmetric cage; form_cage lists them) |
| `factors` | array of number |  |  | no | The scale along x, y and z before the turn; not 0; default 1 each |
| `origin` | array of number |  |  | no | The point the scale and the turns are about; left out: the selection's center |
| `preview` | boolean |  | `false` | no | Nothing changes: the answer has the edited cage and its limit mesh (3 steps), for an editor's drag |
| `vertices` | array of integer |  |  | no | Vertices: ids in the whole cage (a negative id is the mirror image of a stored one on a symmetric cage; form_cage lists them) |

## Example

```json
{
  "angles": [
    0,
    0,
    0.5
  ],
  "by": [
    0,
    0,
    5
  ],
  "cmd": "form.transform",
  "faces": [
    3
  ],
  "form": "F1"
}
```

## Result

moved; undo step Transform in <Form>.

`moved`: the stored vertices that moved; undo step `Transform in Form1`

## In the reference

`form.transform` scales a Form's picked cage vertices, edges and faces along x, y and z, turns them and then moves them, as one undo step `Transform in Form1` (Edit Form's Transform, whose handles do all three):

```json
{"cmd": "form.transform", "form": "F1", "faces": [3], "factors": [2, 1, 1], "angles": [0, 0, 0.785398], "by": [0, 0, 5]}
```

## Also described in

- [Form: one edit that turns and moves](../topics/form-one-edit-that-turns-and-moves.md)
