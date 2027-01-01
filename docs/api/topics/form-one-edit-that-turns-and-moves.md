# Form: one edit that turns and moves

`form.transform` scales a Form's picked cage vertices, edges and faces along x, y and z, turns them and then moves them, as one undo step `Transform in Form1` (Edit Form's Transform, whose handles do all three):

| Command | Fields | Result |
|---|---|---|
| `form.transform` | `form`, `vertices`, `edges`, `faces` (ids in the whole cage, as `form.move`), `factors` [x, y, z] (default 1 each), `angles` [x, y, z] (radians, right-handed, default 0 each), `by` [x, y, z] (mm, default 0 each), `origin` (default: the selection's centre), `preview` | `moved`: the stored vertices that moved; undo step `Transform in Form1` |

Each picked vertex p goes to R (S (p - c)) + c + `by`, where c is `origin` (the selection's centre when left out), S scales along the fixed x, y and z axes by `factors`, before the turn, and R turns about the x axis by `angles[0]`, then about the y axis by `angles[1]`, then about the z axis by `angles[2]`, the axes fixed (R = Rz Ry Rx, as Move/Copy's Free Move). On a symmetric cage it keeps the halves equal as the other moves do: a mirrored vertex moves by the mirror image of the motion, and a vertex on the symmetry plane stays on it. With `preview` the answer has the edited `cage` and its `limit` mesh, and nothing changes. Refused in words as the other moves: nothing picked (`nothing is selected`), an angle, a move or an origin that is no finite number (`the turn and the move must be finite`), and as `form.scale` a factor that is zero or no finite number (`a scale factor must be finite and not zero`).

```json
{"cmd": "form.transform", "form": "F1", "faces": [3], "factors": [2, 1, 1], "angles": [0, 0, 0.785398], "by": [0, 0, 5]}
```
