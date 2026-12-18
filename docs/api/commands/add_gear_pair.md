# `add_gear_pair`

Adds two gears in one undo step, the second meshing with the first; when either is refused, neither.

A command of [Placement by picked geometry › Gear Pair](../topics/placement-by-picked-geometry.md#gear-pair). Run as `{"cmd": "add_gear_pair", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `first` | object |  |  | yes | A gear definition as add_feature's def takes it, without type (model_reference {"feature": "gear"}), usually with its at placement |
| `second` | object |  |  | yes | A gear definition as add_feature's def takes it, without type (model_reference {"feature": "gear"}), usually with its at placement |
| `component` | string |  |  | no | The component (uid or name) it goes into; the active component when left out |
| `mesh_angle` | number or string | mm or rad |  | no | A crown gear pair's (the first a crown gear): the direction of its pinion along the crown's radius, the gear_pair candidate's mesh_angle: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `names` | array of string |  |  | no | The two features' names [first, second] |

- The second gear must not have a mesh_with of its own: it gets the first's.
- mesh_angle only when the first is a crown gear; its pinion then has no at of its own.

## Example

```json
{
  "cmd": "add_gear_pair",
  "first": {
    "face_width": 8,
    "kind": "spur",
    "module": 1,
    "operation": "new_body",
    "teeth": 20
  },
  "names": [
    "Pinion",
    "Wheel"
  ],
  "second": {
    "face_width": 8,
    "kind": "spur",
    "module": 1,
    "operation": "new_body",
    "teeth": 40
  }
}
```

## Result

uids, names.

`uids`, `names`: both gears added in one undo step (`Add Gear Pair`), computed once, or, when either is refused, neither, the undo and redo steps staying as they were; the second gets `mesh_with: {"gear": <the first>}`, which turns it to engage (it must not have a `mesh_with` of its own, and since a gear on a `seat` is not placed by a mesh too, it is placed by `at` on geometry of its own component)

## Refusals and errors

- `first`, `second` (gear definitions as `add_feature`'s `def` takes them, without `type`, usually each with its `at` and a candidate's fields; the first may sit on a shaft of another component's occurrence by its `seat` with the `link`), optional `component`, `names` (`[first, second]`), `mesh_angle` (a crown gear's pinion, without `at`, placed by the mesh in that direction from the crown, `mesh_with.angle`; refused when the first is not a crown gear)
- `uids`, `names`: both gears added in one undo step (`Add Gear Pair`), computed once, or, when either is refused, neither, the undo and redo steps staying as they were; the second gets `mesh_with: {"gear": <the first>}`, which turns it to engage (it must not have a `mesh_with` of its own, and since a gear on a `seat` is not placed by a mesh too, it is placed by `at` on geometry of its own component)
- Adds two gears in one undo step, the second meshing with the first; when either is refused, neither.
