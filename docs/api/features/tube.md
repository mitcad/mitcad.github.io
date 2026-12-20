# `tube`

A tube: a cylinder less a coaxial cylinder of its inner diameter, placed, sized and operated as the cylinder of [box, cylinder, cone, sphere, torus](../topics/feature-definitions.md#box-cylinder-cone-sphere-torus) is.

A feature definition of type `tube` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [The tube primitive: tube](../topics/the-tube-primitive-tube.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `plane`, `center`, `at`, `links`, `operation`, `participants` |  |  |  |  | as for the cylinder. |
| `diameter` |  |  |  |  | the outer diameter, greater than zero. |
| `inner_diameter` |  |  |  |  | the bore's diameter, above 0 and below `diameter`. |
| `height` |  |  |  |  | along the plane's normal, a negative height against it; not zero. |
| `symmetric` |  |  |  |  | the height both ways from the plane. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "tube", "plane": {"type": "origin", "plane": "xy"}, "center": [0, 0],
 "diameter": 20, "inner_diameter": 16, "height": 30, "symmetric": false, "operation": "new_body"}
{"type": "tube", "at": {"axis": "z", "offset": 100}, "diameter": 20, "inner_diameter": 16,
 "height": 30, "operation": "new_body"}
{"type": "tube", "plane": {"body": "F3.b0", "face": "F3:top"}, "center": [220, 20],
 "diameter": 20, "inner_diameter": 10, "height": -10, "operation": "cut", "participants": ["F3.b0"]}
```

## In the reference

A tube: a cylinder less a coaxial cylinder of its inner diameter, placed, sized and operated as the cylinder of [box, cylinder, cone, sphere, torus](../topics/feature-definitions.md#box-cylinder-cone-sphere-torus) is.

```json
{"type": "tube", "plane": {"type": "origin", "plane": "xy"}, "center": [0, 0],
 "diameter": 20, "inner_diameter": 16, "height": 30, "symmetric": false, "operation": "new_body"}
{"type": "tube", "at": {"axis": "z", "offset": 100}, "diameter": 20, "inner_diameter": 16,
 "height": 30, "operation": "new_body"}
{"type": "tube", "plane": {"body": "F3.b0", "face": "F3:top"}, "center": [220, 20],
 "diameter": 20, "inner_diameter": 10, "height": -10, "operation": "cut", "participants": ["F3.b0"]}
```

- `plane`, `center`, `at`, `links`, `operation`, `participants`: as for the cylinder.
- `diameter`: the outer diameter, greater than zero.
- `inner_diameter`: the bore's diameter, above 0 and below `diameter`.
- `height`: along the plane's normal, a negative height against it; not zero.
- `symmetric`: the height both ways from the plane.

The three sizes are values (a number, an expression or a parameter) and become the feature's dimensions (slots `diameter`, `inner_diameter`, `height`); the `feature` query gives their parameters' names. Faces: `<feature>:bottom` (the end disc on the plane), `top`, `side0` (the outside) and `side1` (the bore); they keep their names when the values change, so a fillet on the bore's edge `E{<feature>:top|<feature>:side1}` follows a new inner diameter. Refused in words: an `inner_diameter` of 0 or less or not below `diameter` (*Inner Diameter must be above 0 and below Outer Diameter.*), a `diameter` of 0 or less and a zero `height`; a parameter changed into one of these fails the feature with the same words.
