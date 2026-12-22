# `pocket_insert`

`add_feature`, `edit_feature` and their previews take a `pocket_insert` definition.

A feature definition of type `pocket_insert` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Pocket Insert › Pocket Insert definition: pocket_insert](../topics/pocket-insert.md#pocket-insert-definition-pocket_insert).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `context` |  |  |  |  | the assembly that owns the feature, as a `component` and absolute `occurrence` path (an empty path denotes the root). |
| `target` |  |  |  |  | the selected `body`, `component` and absolute `occurrence` path, as an explicit Combine Cut target. |
| `target_axis` | value | mm | `zero` | no | the target's circular hole rim, or an axis accompanied by `target_face`, the planar face that sets the zero of `offset`. |
| `exit_face` |  |  |  |  | the planar face of the target the slot opens onto. |
| `part_occurrence`, `part_face`, `part_axis` |  |  |  |  | the absolute path and the seating face and axis in that component's coordinates. |
| `angle` | value | mm or rad | `to zero` | no | about the target's inward axis, radians. |
| `sweep_from` |  |  |  | no | `axis` (default) or `back`. |
| `keep_appearances` | boolean |  | `false` | no | (default false, left out when false; the panel's Keep Appearances): the pocket's faces keep the seated part's looks ([Faces that keep their tools' appearances](../topics/faces-that-keep-their-tools-appearances.md)). |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "angle": 0.25,
    "clearance": 0.2,
    "context": {
      "component": "C0",
      "occurrence": ""
    },
    "exit_face": {
      "body": "F2.b0",
      "face": "F2:side(c1)"
    },
    "offset": 1,
    "part_axis": "z",
    "part_face": {
      "body": "F5.b0",
      "face": "F5:start(r{c1})"
    },
    "part_occurrence": "O2",
    "target": {
      "body": "F2.b0",
      "component": "C1",
      "occurrence": "O1"
    },
    "target_axis": {
      "direction": [
        0,
        0,
        1
      ],
      "origin": [
        4,
        5,
        0
      ]
    },
    "target_face": {
      "body": "F2.b0",
      "face": "F2:end(r{c1})"
    },
    "type": "pocket_insert"
  }
}
```

## In the reference

`add_feature`, `edit_feature` and their previews take a `pocket_insert` definition. The feature seats the picked part occurrence with a rigid joint, cuts its pocket into the target and opens a sideways insertion slot. All three are computed as one timeline feature and undo step.

```json
{"type": "pocket_insert",
 "context": {"component": "C0", "occurrence": ""},
 "target": {"component": "C1", "occurrence": "O1", "body": "F2.b0"},
 "target_axis": {"origin": [4, 5, 0], "direction": [0, 0, 1]},
 "target_face": {"body": "F2.b0", "face": "F2:end(r{c1})"},
 "exit_face": {"body": "F2.b0", "face": "F2:side(c1)"},
 "part_occurrence": "O2",
 "part_face": {"body": "F5.b0", "face": "F5:start(r{c1})"},
 "part_axis": "z",
 "offset": 1, "angle": 0.25, "clearance": 0.2}
```

- `context`: the assembly that owns the feature, as a `component` and absolute `occurrence` path (an empty path denotes the root).
- `target`: the selected `body`, `component` and absolute `occurrence` path, as an explicit Combine Cut target. The target's own component or selected machined occurrence keeps the cut.
- `target_axis`: the target's circular hole rim, or an axis accompanied by `target_face`, the planar face that sets the zero of `offset`. Positive `offset` in millimetres goes into the hole or the picked face (default zero).
- `exit_face`: the planar face of the target the slot opens onto.
- `part_occurrence`, `part_face`, `part_axis`: the absolute path and the seating face and axis in that component's coordinates. The seat follows those references and the part's solid bodies on recompute.
- `angle`: about the target's inward axis, radians. `clearance`: the Combine Cut clearance in millimetres, applied to all sides of the tool. Both default to zero.
- `sweep_from`: `axis` (default) or `back`. `axis` reports when its start section misses part of the insertion silhouette. `back` clears the full insertion path. The section travels out along the exit face's normal, opposite the part's insertion direction.
- `keep_appearances` (default false, left out when false; the panel's Keep Appearances): the pocket's faces keep the seated part's looks ([Faces that keep their tools' appearances](../topics/faces-that-keep-their-tools-appearances.md)).

An evaluated preview includes `pocket_insert_frame` with its `origin`, `x_axis`, `y_axis` and `z_axis` in design coordinates. The origin includes the offset and the axes describe the zero-angle position of the tool.
