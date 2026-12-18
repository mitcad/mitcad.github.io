# `move_face`

Moves faces of one body by a rigid motion (the `.f3d` import's moved faces too).

A feature definition of type `move_face` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › move_face](../topics/feature-definitions.md#move_face).

## Fields

The section below describes its fields.

## Example

```json
{"type": "move_face", "body": "F2.b0", "faces": ["F2:side(c1)"],
 "transform": {"type": "translate_xyz", "x": -1.856, "y": 0, "z": -0.361}}
{"type": "move_face", "body": "F2.b0", "faces": ["F8:start(r{…})"],
 "to_object": {"type": "face", "body": "F2.b0", "face": "F2:side(c4[c3,c1])"}}
```

## In the reference

```json
{"type": "move_face", "body": "F2.b0", "faces": ["F2:side(c1)"],
 "transform": {"type": "translate_xyz", "x": -1.856, "y": 0, "z": -0.361}}
{"type": "move_face", "body": "F2.b0", "faces": ["F8:start(r{…})"],
 "to_object": {"type": "face", "body": "F2.b0", "face": "F2:side(c4[c3,c1])"}}
```

Moves faces of one body by a rigid motion (the `.f3d` import's moved faces too).

| Field | Value |
|---|---|
| `body`, `faces` | the faces of one body to move |
| `transform` | a move's motion ([move, align, scale](../topics/feature-definitions.md#motions-of-a-move): `free`, `translate_xyz`, `translate_along`, `rotate`, `point_to_point`, `point_to_position`, also `free_values` and `frame_to_frame`); it must be a rotation and a translation ("the faces' motion must be a rotation and a translation") and must move something ("the faces' motion moves nothing") |
| `to_object` | instead of `transform`: up to an object ([below](../topics/feature-definitions.md#move-face-up-to-an-object)) |

Each face keeps its surface, moved; the neighbouring faces stay on their surfaces and extend or shorten up to the moved ones. An edge between a moved face and one that stays becomes their surfaces' intersection next to the edge carried with its moved face, or next to the edge where it was where that is nearer, running the nearer one's way, and the vertices follow; a corner of a moved face on an edge that stays goes where the moved surface crosses that edge's line next to the corner carried with the face, or next to the corner where it was where that is nearer (a curved face crosses the line twice; a tangent arc's circle touches it once). So a filleted boss moves on its block further than its corners' radius, an arc moves across its chord further than its radius, and an arc ending a block at an angle to its sides moves out further than its centre lies behind its ends. A rod's side moved square to its axis, its ends planes square to it, moves the whole rod. All faces of a boss (its wall, its top and a rounding or bevel at the top) moved along the plate it is joined to slide the boss, its foot following on the plate, also further than the boss is wide.

Every face keeps its names, and the body keeps its faces, edges and vertices: a motion that would make a face vanish or split, or leave an edge's faces apart near it, fails ("the neighbouring faces cannot follow the moved faces"); one that takes the moved faces over the edge of a face that stays (a boss moved off the side of its block) says "the moved faces would reach past the edge of a face around them" where a face that stays comes out invalid on its own, else "the moved faces would run past the boundary of a neighbouring face", unless the faces bound a feature that moves whole or stretches (below).

**A feature moved whole.** Where the faces' rebuild fails and the moved faces bound a feature, a boss, a pocket or a rib whose faces around close over it when it is removed (as `delete_face` closes them) without taking another face away with them, the feature moves whole: it is removed, the region between its faces and the faces around extended over it (a boss above the plate's top, a pocket's hollow under it) is moved by the motion and added to the body again (or removed from it), and the faces around are trimmed where they meet it. So a boss slid partly over the edge of its plate overhangs the plate's side, and a pocket moved over the side opens it as a notch. The moved faces and the faces around keep their names; a face of the moved region that is no face of the body (the underside of the part that overhangs) is `<feature>:step(<face>)` after the first moved face. Refused: a feature moved where it no longer meets the rest of the body (a boss slid wholly off its plate): "the moved faces would no longer meet the rest of the body: nothing would hold them at their new place"; one whose moved face would end up inside the body: "a moved face would end up inside the body".

**A feature stretched.** Where the faces' rebuild fails and the moved faces bound no feature but belong to one, as a single curved face ending a boss (an arc end, a round boss's wall) moved past the edge of the plate's top it stands on, the feature is stretched. The feature is the faces reached from the moved ones across their edges without crossing a face around them (the face it stands on), where those faces are not the rest of the body and close over as above; the smallest such feature is taken. It is split off the body (the plate with its top extended over the foot, the boss with a foot face of its own), the moved faces are moved in the feature alone by the same rebuild (the boss's sides, top and foot follow along their surfaces), and the feature is joined to the body again (or cut from it): the plate's top is trimmed where the foot meets it, and the part of the foot past the plate's edge becomes the overhang's underside, `<feature>:step(<face>)` after the first moved face. A boss whose arc end moves out 21 mm past the plate's side grows by the distance times its section. A feature stretched where it no longer meets the rest of the body (a round boss carried wholly off its plate by its wall) fails as above; where the feature's own rebuild fails too, or the moved faces belong to no feature (an end face of a block moved alone past the edge of the plate under it, where the block's faces reach the rest of the body, other than the flat faces of a step below), the body's rebuild's reason stays.

**Across a step.** Planar faces in one plane moved along its normal (a `translate_xyz`, a `translate_along`, a translating `free` matrix, or `to_object`) may cross the body's other faces. A raised block's end moved flush with the side of the base it stands on, or past it, cannot keep the body's faces (the base's top would have to lose the boundary it has there): the region the faces sweep, closed by the neighbouring faces continued along their surfaces, is then added to the body (out of the material) or removed from it (into it), and the faces around are trimmed where they meet or cross. Flush, the moved face and the base's side become one face holding both faces' names; past it, the overhang's underside is `<feature>:step(<face>)`. A face that comes within 1e-6 mm of the level of another planar face of the body ends on that level exactly (a typed distance such as the nominal flush distance rounded in its last digits). Other faces keep their names; a result that is not one valid solid fails. Where a face beside them narrows that way, the region's parts between the old and new level count as for [Offset Face](../topics/feature-definitions.md#offset_face).

Moved into the material past the faces the feature stands on (a rib joined to a curved wall and the flat base the wall rises from, its free end moved past where the wall's inner side lies near the base), the feature ends at those faces and they stay whole: the rib is cut back to the new end where it reaches past it and ends at the wall below that, and the wall and the base stay whole within the rib's width. The faces that stop the region are those that share edges with the moved faces' neighbours on two or more of their surfaces (the wall's inner side, which the rib's sides and top run into), each taken over its whole extent, the rib's foot on it filled; of the removed region split by them only the parts that hold a piece of the moved faces go. The wall's side keeps its name over the rib's old foot; the moved face keeps its name where it is left, and goes where all of it passes behind those faces (the rib then goes whole up to them). Offset Face does the same.

#### Move Face: up to an object

`to_object` instead of `transform` (which is then left out; with both, "a move up to an object takes no other motion") moves the faces, all flat, in one plane and facing one way, along their normal to an [extent object](../topics/feature-definitions.md#extrude)'s level: a `plane`, a flat `face` (its plane; `chained` makes no difference), a `point` (a vertex, a sketch or construction point) or a straight `line` lying in a plane parallel to the faces (the plane through it), or a `body`: its nearest flat face parallel to the faces in front of them, out of the material (not `through`). The object may be on the faces' own body or another body of the component. It is resolved on every recompute, so the stop follows an upstream edit of the object. Refused in words: a face to move that is not flat, "the faces to move up to an object must lie in one plane, facing the same way", "the object is not parallel to the faces to move, so it gives them no place to stop", "the face picked as the object is not flat, so it gives the moved faces no place to stop", "the body picked as the object has no flat face parallel to the faces …", "the faces already lie at the object, so they do not move".

#### Move Face through the regions the faces enclose

`move_face` and `offset_face` keep the body's topology where the faces around the moved ones can follow them along their surfaces, and cross a step, move a feature whole or stretch it where those apply. Where none of these works, the faces move through the regions they enclose with the faces around them, so that the body's topology may change: a face may become whole, shrink to a small piece, or vanish.

- A hole's round wall and its chamfer moved away from a flat that cut into the hole: the wall is a whole round afterwards, and the flat a small face below it where the chamfer still crosses it (the flat stays where it is).
- A chamfer offset out of the material past the round wall it meets: the chamfer is gone, the wall runs to the bottom, and the flat beside the chamfer is gone with it.
- A slanted wall offset into the material past a small notch beside its end: the notch's faces vanish, the wall moves by the distance along its whole width.

The regions are those closed by the moved faces and the faces around them alone (each continued along its surface), with a moved face among their sides: a hollow of the body (a hole, a pocket, wholly outside it) or a part of it (a boss, wholly inside it). Each is described by the side of each of these surfaces it lies on; at the faces' new place (moved by the motion, or offset by the distance: a plane, cylinder, cone, sphere or torus offset is one again) the region on the same sides of the moved surfaces and of the surfaces around is the region's new place. The old regions are taken out (a hollow filled, a part removed) and the new ones put in. The moved faces and the faces around keep their names; a face of no face's surface is `<feature>:step(<face>)` after the first moved face. Refused: a result in which a piece of a moved face would stay where it was (the faces around close only part of the region the faces move through), a result that splits the body or leaves none, and one that is not a valid solid; the reason of the faces' own rebuild is said then. The `.f3d` import replays such Move Face and Offset Face items live.

**Its preview** reports what a `rotate`, `point_to_point` or `point_to_position` motion was worked out from as `motion`, as a move's does ([preview](../topics/preview.md)): a circular edge's axis in its canonical direction, which the app's Rotate ring turns about.
