# `cylinder`

Solid primitives: a box, a cylinder, a cone or frustum, a sphere and a torus, placed on a plane or by `at`, made as a new body or joined to, cut from or intersected with bodies.

A feature definition of type `cylinder` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › box, cylinder, cone, sphere, torus](../topics/feature-definitions.md#box-cylinder-cone-sphere-torus).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `plane` |  |  |  |  | the plane the primitive stands on (an origin or construction plane, a planar face, a fixed plane). |
| `corner` |  |  |  |  | (box), `center` (the others): each coordinate a number or, like the sizes, a value (an expression or a parameter, such as `"corner": ["-L/2", "-W/2"]`), which becomes a dimension of the feature… |
| `at` |  |  |  |  | instead of `plane` and `center` (a box's `corner`), the primitive placed on an axis, at a point or on a face ([The `at` placement](../topics/placement-by-picked-geometry.md#the-at-placement)). |
| `length`, `width`, `height` |  |  |  |  | the box's sizes along the plane's x and y axes and its normal. |
| `diameter`, `height` |  |  |  |  | the cylinder's. |
| `radius`, `top_radius`, `height` |  |  |  |  | the cone's; `radius` is the base's, on the plane, `top_radius` the radius at the height (left out or 0: a full cone ending in an apex). |
| `diameter` |  |  |  |  | the sphere's. |
| `diameter`, `section_diameter`, `position` |  |  |  | no | the torus's ring diameter, the diameter of its round section, and where the ring lies against the diameter: `on_center` (default, the section's centre line on it), `inside` or `outside`. |
| `symmetric` |  |  |  |  | (box, cylinder, cone): the height both ways from the plane. |
| `operation`, `participants` |  |  |  |  | as for [extrude](../topics/feature-definitions.md#extrude). |
| `links` |  |  |  |  | a body of another component whose planar face the primitive stands on, `{"<body>": {"source": "<occurrence>", "target": "<occurrence>"}}` (one occurrence link per body, as a construction plane's… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "box", "plane": "xy", "corner": [0, 0],
 "length": 30, "width": 20, "height": 10, "symmetric": false, "operation": "new_body", "participants": []}
{"type": "cylinder", "plane": …, "center": [u, v], "diameter": 20, "height": 30, "symmetric": false, "operation": …}
{"type": "cone", "plane": …, "center": [u, v], "radius": 10, "top_radius": 4, "height": 30, "symmetric": false, "operation": …}
{"type": "sphere", "plane": …, "center": [u, v], "diameter": 30, "operation": …}
{"type": "torus", "plane": …, "center": [u, v], "diameter": 40, "section_diameter": 10,
 "position": "on_center" | "inside" | "outside", "operation": …}
{"type": "cylinder", "plane": {"body": "F2.b0", "face": "F2:end(r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]})"},
 "center": [0, 0], "diameter": 10, "height": 8, "operation": "new_body",
 "links": {"F2.b0": {"source": "O1"}}}
```

## In the reference

Solid primitives: a box, a cylinder, a cone or frustum, a sphere and a torus, placed on a plane or by `at`, made as a new body or joined to, cut from or intersected with bodies. A cylinder with a bore is a `tube` ([The tube primitive](../topics/the-tube-primitive-tube.md)).

```json
{"type": "box", "plane": "xy", "corner": [0, 0],
 "length": 30, "width": 20, "height": 10, "symmetric": false, "operation": "new_body", "participants": []}
{"type": "cylinder", "plane": …, "center": [u, v], "diameter": 20, "height": 30, "symmetric": false, "operation": …}
{"type": "cone", "plane": …, "center": [u, v], "radius": 10, "top_radius": 4, "height": 30, "symmetric": false, "operation": …}
{"type": "sphere", "plane": …, "center": [u, v], "diameter": 30, "operation": …}
{"type": "torus", "plane": …, "center": [u, v], "diameter": 40, "section_diameter": 10,
 "position": "on_center" | "inside" | "outside", "operation": …}
{"type": "cylinder", "plane": {"body": "F2.b0", "face": "F2:end(r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]})"},
 "center": [0, 0], "diameter": 10, "height": 8, "operation": "new_body",
 "links": {"F2.b0": {"source": "O1"}}}
```

- `plane`: the plane the primitive stands on (an origin or construction plane, a planar face, a fixed plane). Positions are plane coordinates (the frame a sketch on that plane has); the height or the axis runs along the plane's normal, a negative height against it.
- `corner` (box), `center` (the others): each coordinate a number or, like the sizes, a value (an expression or a parameter, such as `"corner": ["-L/2", "-W/2"]`), which becomes a dimension of the feature (slots `corner.x`, `corner.y`, `center.x`, `center.y`) and moves the primitive when the parameters it uses change. A plain number stays a number without a parameter; the `feature` query gives a value's parameter name.
- `at`: instead of `plane` and `center` (a box's `corner`), the primitive placed on an axis, at a point or on a face ([The `at` placement](../topics/placement-by-picked-geometry.md#the-at-placement)).
- `length`, `width`, `height`: the box's sizes along the plane's x and y axes and its normal.
- `diameter`, `height`: the cylinder's.
- `radius`, `top_radius`, `height`: the cone's; `radius` is the base's, on the plane, `top_radius` the radius at the height (left out or 0: a full cone ending in an apex).
- `diameter`: the sphere's.
- `diameter`, `section_diameter`, `position`: the torus's ring diameter, the diameter of its round section, and where the ring lies against the diameter: `on_center` (default, the section's centre line on it), `inside` or `outside`.
- `symmetric` (box, cylinder, cone): the height both ways from the plane. A cone's base then lies half the height below the plane (above it for a negative height).
- `operation`, `participants`: as for [extrude](../topics/feature-definitions.md#extrude).
- `links`: a body of another component whose planar face the primitive stands on, `{"<body>": {"source": "<occurrence>", "target": "<occurrence>"}}` (one occurrence link per body, as a construction plane's `links`, [Geometry of other components](../topics/geometry-of-other-components.md)): the body is read in its component and moved into the primitive's coordinates by the occurrences' placements at the primitive's point of the timeline, so the primitive stands where the design places the face and follows when the occurrence moves. Without a link another component's body is out of reach and the primitive fails. Copies, moves to another component, Save as Component, Replace Component and moved occurrences carry the links as they carry a construction plane's; the `.f3d` import gives a primitive these links when the face it stands on is a face of an inserted design's component.

Faces: `<feature>:bottom`, `top` and `side0`..`side3` for a box (`side0` at the corner's y, `side1` at x + length, then counter-clockwise), and `side0` for a curved face. A cone's faces keep their names when its values change, so a fillet on its base edge `E{<feature>:bottom|<feature>:side0}` follows a new radius: `bottom` the base disc (none when `radius` is 0), `top` the top disc (a frustum only), `side0` the conical face.

A cone with a negative `height` is turned over with its base still on the plane, not moved. Refused in words: a negative radius, both radii 0, a zero height, and equal radii (*that is a cylinder, use Cylinder*); a parameter changed into one of these fails the feature with the same words.
