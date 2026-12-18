# `move_face`

Moves faces of one body by a rigid motion (the `.f3d` import's moved faces).

A feature definition of type `move_face` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Move face](../topics/move-face.md).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F2.b0",
    "faces": [
      "F2:side(c1)"
    ],
    "transform": {
      "type": "translate_xyz",
      "x": -1.856,
      "y": 0,
      "z": -0.361
    },
    "type": "move_face"
  }
}
```

## In the reference

```json
{"type": "move_face", "body": "F2.b0", "faces": ["F2:side(c1)"],
 "transform": {"type": "translate_xyz", "x": -1.856, "y": 0, "z": -0.361}}
```

Moves faces of one body by a rigid motion (the `.f3d` import's moved faces). `transform` is a move's (move, align, scale: `free`, `translate_xyz`, `translate_along`, `rotate`, `point_to_point`, `point_to_position`); it must be a rotation and a translation and must move something. Each face keeps its surface, moved; the neighbouring faces stay on their surfaces and extend or shorten up to the moved ones: an edge between a moved face and one that stays becomes their surfaces' intersection next to the edge carried with its moved face, or next to the edge where it was where that is nearer, running the nearer one's way, and the vertices follow (the edge where it was gave the way before, and a filleted boss moved on its block further than its corners' radius failed; an arc moved across its chord further than its radius came out the long way round). A rod's side moved square to its axis, its ends planes square to it, moves the whole rod. All faces of a boss (its wall, its top and a rounding or bevel at the top) moved along the plate it is joined to slide the boss, its foot following on the plate, also when the move is longer than the boss is wide. Every face keeps its names, and the body keeps its faces, edges and vertices: a motion that would make a face vanish or split, or leave an edge's faces apart near it, fails ("the neighbouring faces cannot follow the moved faces"); one that takes the moved faces over the edge of a face that stays (a boss moved off the side of its block) says "the moved faces would reach past the edge of a face around them" where a face that stays comes out invalid on its own, else "the moved faces would run past the boundary of a neighbouring face" where the moved edges cross the boundary of a face that stays, unless the faces bound a feature that moves whole (below).

So a boss slid partly over the edge of its plate overhangs the plate's side, and a pocket moved over the side opens it as a notch. The moved faces and the faces around keep their names; a face of the moved region that is no face of the body (the underside of the part that overhangs) is `<feature>:step(<face>)` after the first moved face. A feature moved where it no longer meets the rest of the body (a boss slid wholly off its plate) fails: "the moved faces would no longer meet the rest of the body: nothing would hold them at their new place"; one whose moved face would end up inside the body fails ("a moved face would end up inside the body").

The feature is the faces reached from the moved ones across their edges without crossing a face around them (the face it stands on), where those faces are not the rest of the body and close over as above; the smallest such feature is taken. It is split off the body as above (the plate with its top extended over the foot, the boss with a foot face of its own), the moved faces are moved in the feature alone by the same rebuild (the boss's sides, top and foot follow along their surfaces), and the feature is joined to the body again (or cut from it): the plate's top is trimmed where the foot meets it, and the part of the foot past the plate's edge becomes the overhang's underside, `<feature>:step(<face>)` after the first moved face. A boss whose arc end moves out 21 mm past the plate's side grows by the distance times its section. A feature stretched where it no longer meets the rest of the body (a round boss carried wholly off its plate by its wall) fails as above; where the feature's own rebuild fails too, or the moved faces belong to no feature (an end face of a block moved alone past the edge of the plate under it, where the block's faces reach the rest of the body, other than the flat faces of a step below), the body's rebuild's reason stays. Its preview reports what a `rotate`, `point_to_point` or `point_to_position` motion was worked out from as `motion`, as a move's does (preview): a circular edge's axis in its canonical direction, which the app's Rotate ring turns about.

Across a step: planar faces in one plane moved along its normal (a `translate_xyz`, a `translate_along`, a translating `free` matrix, or `to_object`) may cross the body's other faces. A raised block's end moved flush with the side of the base it stands on, or past it, cannot keep the body's faces (the base's top would have to lose the boundary it has there): the region the faces sweep, closed by the neighbouring faces continued along their surfaces, is then added to the body (out of the material) or removed from it (into it), and the faces around are trimmed where they meet or cross. Flush, the moved face and the base's side become one face holding both faces' names; past it, the overhang's underside is `<feature>:step(<face>)`. A face that comes within 1e-6 mm of the level of another planar face of the body ends on that level exactly (a typed distance such as the nominal flush distance rounded in its last digits). Other faces keep their names; a result that is not one valid solid still fails.

Up to an object:

```json
{"type": "move_face", "body": "F2.b0", "faces": ["F8:start(r{…})"],
 "to_object": {"type": "face", "body": "F2.b0", "face": "F2:side(c4[c3,c1])"}}
```

`to_object` instead of `transform` (which is then left out; with both, `a move up to an object takes no other motion`) moves the faces, all flat, in one plane and facing one way, along their normal to an extent object's level: a `plane`, a flat `face` (its plane; `chained` makes no difference), a `point` (a vertex, a sketch or construction point) or a straight `line` lying in a plane parallel to the faces (the plane through it), or a `body`: its nearest flat face parallel to the faces in front of them, out of the material (not `through`). The object may be on the faces' own body or another body of the component. It is resolved on every recompute, so the stop follows an upstream edit of the object. Refusals say why in words: a face to move that is not flat, faces not in one plane, an object not parallel to them, a face object that is not flat, a body with no such face in front of them, faces already at the object.
