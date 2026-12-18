# `add_belt_drive`

Adds two pulleys in one undo step; when either is refused, neither.

A command of [Placement by picked geometry › Belt Drive](../topics/placement-by-picked-geometry.md#belt-drive). Run as `{"cmd": "add_belt_drive", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `first` | object |  |  | yes | A pulley definition as add_feature's def takes it, without type (model_reference {"feature": "pulley"}), usually with its at placement |
| `second` | object |  |  | yes | A pulley definition as add_feature's def takes it, without type (model_reference {"feature": "pulley"}), usually with its at placement |
| `component` | string |  |  | no | The component (uid or name) it goes into; the active component when left out |
| `mesh_angle` | number or string | mm or rad |  | no | Not for pulleys (refused): a crown gear pair's field, shared with add_gear_pair: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `names` | array of string |  |  | no | The two features' names [first, second] |

- mesh_angle is refused: a belt drive's pulleys take no mesh angle.

## Example

```json
{
  "cmd": "add_belt_drive",
  "first": {
    "belt_width": 6,
    "kind": "toothed",
    "operation": "new_body",
    "profile": "gt2_2mm",
    "teeth": 20
  },
  "second": {
    "belt_width": 6,
    "center": [
      60,
      0
    ],
    "kind": "toothed",
    "operation": "new_body",
    "profile": "gt2_2mm",
    "teeth": 40
  }
}
```

## Result

uids, names.

`uids`, `names`: both pulleys added in one undo step (`Add Belt Drive`), computed once; when either is refused nothing of the pair is made and the undo and redo steps stay as they were

## Refusals and errors

- `uids`, `names`: both pulleys added in one undo step (`Add Belt Drive`), computed once; when either is refused nothing of the pair is made and the undo and redo steps stay as they were
- Adds two pulleys in one undo step; when either is refused, neither.
