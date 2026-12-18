# `flat_pack`

The six plates of a laser-cut box made from a box solid; [add_flat_pack](../topics/commands.md#add_flat_pack) adds it with a cut sheet of its plates.

A feature definition of type `flat_pack` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › flat_pack](../topics/feature-definitions.md#flat_pack).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` |  |  |  |  | must be a rectangular block along the component's axes (its volume that of its box); else it is refused ("Flat Pack takes a box: …"). |
| `finger_width` | value | mm |  | no | defaults to 2.5 times the thickness, `clearance` to 0.1 mm. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F1.b0",
    "clearance": 0.1,
    "finger_width": 15,
    "thickness": 6,
    "type": "flat_pack"
  }
}
```

## In the reference

The six plates of a laser-cut box made from a box solid; [add_flat_pack](../topics/commands.md#add_flat_pack) adds it with a cut sheet of its plates.

```json
{"type":"flat_pack","body":"F1.b0","thickness":6,"finger_width":15,"clearance":0.1}
```

- `body` must be a rectangular block along the component's axes (its volume that of its box); else it is refused ("Flat Pack takes a box: …"). Its box is the outside of the flat pack, or with `inside` the room inside it.
- The plates are the bottom, the top, the front (smallest y), the back, the left (smallest x) and the right: the bodies `F<feature>.b0` to `.b5` in that order, each drawn to the outside of its edges, with [finger_joint](../topics/feature-definitions.md#finger_joint)'s plan at every edge (a corner of three plates kept by the first in that order). The block is removed.
- `finger_width` defaults to 2.5 times the thickness, `clearance` to 0.1 mm.
- A side not longer than twice the thickness is refused.

A Flat Pack is edited as any feature (`edit_feature`): its plates are made again, and its cut sheet keeps its parts.
