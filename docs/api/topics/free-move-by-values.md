# Free Move by values

A `move`'s, `move_occurrence`'s and `move_face`'s `transform` takes `free_values`: a free move kept as its distances and angles, so that a parameter or an expression in them stays and a change of the parameter moves again (Move/Copy's and Move Face's Free Move give it.

```json
{"type": "move", "bodies": ["F2.b0"],
 "transform": {"type": "free_values", "x": "dist", "y": 0, "z": "dist / 10",
               "x_angle": 0, "y_angle": 0, "z_angle": "90 deg",
               "pivot": [30, 20, 10]}}
```

- `x`, `y`, `z` (mm) and `x_angle`, `y_angle`, `z_angle` (radians, or a text with a unit) are value slots (`transform.x`, `transform.x_angle`, ...), each a number, a parameter's name or an expression, registered and resolved as Translate's `translate_xyz` values are.
- The motion is `p -> A R Aᵀ (p - pivot) + pivot + A (x, y, z)` with `R = Rz Ry Rx`: turned about X, then Y, then Z (right-handed, about the pivot), then moved, as the panel's handles show it.
- `pivot` (optional, the origin when left out) is in the coordinates of the feature's component, as a `free` matrix is; the panel writes the middle of what moves where the feature finds it.
- `axes` (optional, the rows of a rotation, the identity when left out) is written only when the coordinates under the feature are turned: Reorient Design and a move of the occurrence into another component (`reparent_occurrence`) turn the pivot and the axes and keep the values and their parameters, so the motion stays the one they gave. Axes that are not a rotation are refused: `a free move's axes must be a rotation`.
- A `free` matrix is read and kept as before (the `.f3d` import's moves, designs of earlier versions); the panel's edit gives the stored matrix back unchanged while its values are as loaded, and writes `free_values` once one changes. A `move_occurrence` of several occurrences by `free_values` is a Move by values and cannot be split by `reparent_occurrence`, as `translate_xyz` cannot.
