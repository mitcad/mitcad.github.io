# Form: one edit that turns and moves

`form.transform` turns a Form's picked cage vertices, edges and faces and then moves them, as one undo step `Transform in Form1` (Edit Form's Transform, which drags both at once):

| Command | Fields | Result |
|---|---|---|
| `form.transform` | `form`, `vertices`, `edges`, `faces` (ids in the whole cage, as `form.move`), `angles` [x, y, z] (radians, right-handed, default 0 each), `by` [x, y, z] (mm, default 0 each), `origin` (default: the selection's centre), `preview` | `moved`: the stored vertices that moved; undo step `Transform in Form1` |

Each picked vertex p goes to R (p - c) + c + `by`, where c is `origin` (the selection's centre when left out) and R turns about the x axis by `angles[0]`, then about the y axis by `angles[1]`, then about the z axis by `angles[2]`, the axes fixed (R = Rz Ry Rx, as Move/Copy's Free Move). On a symmetric cage it keeps the halves equal as the other moves do: a mirrored vertex moves by the mirror image of the motion, and a vertex on the symmetry plane stays on it. With `preview` the answer has the edited `cage` and its `limit` mesh, and nothing changes. Refused in words as the other moves: nothing picked (`nothing is selected`), an angle, a move or an origin that is no finite number (`the turn and the move must be finite`).

```json
{"cmd": "form.transform", "form": "F1", "faces": [3], "angles": [0, 0, 0.785398], "by": [0, 0, 5]}
```
