# `cylinder`

Placed on the plane at plane coordinates (the frame a sketch on the plane has), height or axis along the plane's normal (negative height: against it).

A feature definition of type `cylinder` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › box, cylinder, cone, sphere, torus](../topics/feature-definitions.md#box-cylinder-cone-sphere-torus).

## Fields

The section below describes its fields.

## Example

```json
{"type": "box", "plane": "xy", "corner": [0, 0],
 "length": 30, "width": 20, "height": 10, "symmetric": false, "operation": "new_body", "participants": []}
{"type": "cylinder", "plane": …, "center": [u, v], "diameter": 20, "height": 30, "symmetric": false, "operation": …}
{"type": "cone", "plane": …, "center": [u, v], "radius": 10, "top_radius": 4, "height": 30, "symmetric": false, "operation": …}
{"type": "sphere", "plane": …, "center": [u, v], "diameter": 30, "operation": …}
{"type": "torus", "plane": …, "center": [u, v], "diameter": 40, "section_diameter": 10,
 "position": "on_center" | "inside" | "outside", "operation": …}
```

## In the reference

```json
{"type": "box", "plane": "xy", "corner": [0, 0],
 "length": 30, "width": 20, "height": 10, "symmetric": false, "operation": "new_body", "participants": []}
{"type": "cylinder", "plane": …, "center": [u, v], "diameter": 20, "height": 30, "symmetric": false, "operation": …}
{"type": "cone", "plane": …, "center": [u, v], "radius": 10, "top_radius": 4, "height": 30, "symmetric": false, "operation": …}
{"type": "sphere", "plane": …, "center": [u, v], "diameter": 30, "operation": …}
{"type": "torus", "plane": …, "center": [u, v], "diameter": 40, "section_diameter": 10,
 "position": "on_center" | "inside" | "outside", "operation": …}
```

Placed on the plane at plane coordinates (the frame a sketch on the plane has), height or axis along the plane's normal (negative height: against it). Each coordinate of `corner` and `center` is a number or, like the sizes, a value: an expression or a parameter, such as `"corner": ["-L/2", "-W/2"]`, which becomes a dimension of the feature (slots `corner.x`, `corner.y`, `center.x`, `center.y`) and moves the primitive when the parameters it uses change. A plain number stays a number, without a parameter, as documents and imports have always written it, so stored documents load unchanged; the `feature` query gives a value's parameter name. `operation` and `participants` as for extrude. Faces: `<feature>:bottom`, `top`, `side0`..`side3` for a box (side0 at the corner's y, side1 at x + length, counter-clockwise) and `side0` for curved faces.

**Cone**: a cone or a frustum, placed as a cylinder (`plane` and `center`, or `at`). `radius` is the base's, on the plane; `top_radius` the radius at the height, left out or 0 for a full cone ending in an apex. A negative `height` goes against the plane's normal with the base still on the plane (the cone turned over, not moved); `symmetric` puts the base half the height below the plane (above it for a negative height). Its faces keep their names when the values change, so a fillet on the base edge `E{<feature>:bottom|<feature>:side0}` follows a new radius: `bottom` the base disc (none when `radius` is 0), `top` the top disc (a frustum only) and `side0` the conical face. Refused in words: a negative radius, both radii 0, a zero height, and equal radii (*that is a cylinder, use Cylinder*); a parameter changed into one of them fails the feature with the same words.
