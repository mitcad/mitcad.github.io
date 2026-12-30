# `offset_face`

Offset Face, and Press Pull on a face with Continue set to Offset: the faces move along their normals by `distance`, the neighbouring faces extend or shorten along their own surfaces, and the faces keep their names.

A feature definition of type `offset_face` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › offset_face](../topics/feature-definitions.md#offset_face).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `carry_tangent` |  |  |  |  | goes before `tangent_chain`, which would grow through the rim roundings into the top. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "offset_face", "body": "F2.b0", "faces": ["F2:end(…)"], "distance": 5}
{"type": "offset_face", "body": "F2.b0", "faces": ["F2:side(…)"], "distance": 2, "tangent_chain": true}
{"type": "offset_face", "body": "F2.b0", "faces": ["F2:side(…)"], "distance": -0.1, "carry_tangent": true}
```

## In the reference

```json
{"type": "offset_face", "body": "F2.b0", "faces": ["F2:end(…)"], "distance": 5}
{"type": "offset_face", "body": "F2.b0", "faces": ["F2:side(…)"], "distance": 2, "tangent_chain": true}
{"type": "offset_face", "body": "F2.b0", "faces": ["F2:side(…)"], "distance": -0.1, "carry_tangent": true}
```

Offset Face, and Press Pull on a face with Continue set to Offset: the faces move along their normals by `distance`, the neighbouring faces extend or shorten along their own surfaces, and the faces keep their names.

| Field | Value |
|---|---|
| `body`, `faces` | the faces of one body to move |
| `distance` | a value, mm, not zero ("the offset distance must not be zero"): positive out of the material |
| `tangent_chain` | default false (left out when false): also moves the faces joined to a listed one through smooth edges, grown as Replace Face grows its faces (the faces the `tangent_chains` query groups): the front of a block with a rounded corner takes the rounding and the side beyond it, and all three move by the distance. The Offset Face and Press Pull panels write it on |
| `carry_tangent` | default false (left out when false): the roundings along the faces are kept at their radius (below); the `.f3d` import writes it on for the file's offsets of faces |

**Carrying the tangent faces.** With `carry_tangent`, the faces joined smoothly to the listed ones that run along the direction every listed face runs along (a plane through it, a cylinder about an axis along it, a side extruded along it) move with them, grown on through such faces, and the roundings across that direction beside them keep their own radius. The rib between two pockets, its walls and their corner roundings offset by -0.1: the walls round each pocket move with them (the pockets grow by 0.1 all round, their corner roundings by 0.1 in radius); the roundings along the pockets' rims and at their feet are taken away, the walls offset, and the edges rounded again at their radius between the moved walls and the top and floors, which stay; they keep their names.

- A small facet where roundings end against each other goes with them: a face that meets them only along sharp edges, is bounded otherwise by the faces they join and the face they run into, and lies within their radius of them (a rim rounding that ends at a rib's bevel); the roundings ending on one facet are taken away together, and the rounding made again ends on its own facet.
- A small curved patch where the roundings run into a rounding that stays goes with them too: a face that meets two of them smoothly and fits within twice their radius (a pad whose top edges were rounded before its vertical corners has one at each top corner); the corner's rounding then grows up to the top, and the top's roundings made again round it.
- The faces beside the roundings are grown by three times their largest radius to close the gap (by the kernel's own reach, the size of the whole group, only where that does not close it). A removal that would delete a face beside the roundings is avoided: a small rounding beside them (a cylinder, or a torus round its tube, of less than a half turn) grown round its section to a whole turn becomes the whole surface, which the gap's trim drops, so the faces are then grown only to 0.9 of the length that would close the smallest such rounding.
- A curved piece that roundings taken away before left beside a group (where a foot rounding ran into a later chamfer's rounding) goes with that group; a rounding of the chain made by a feature that also made roundings beside it (a wall's corner rounded from the top down over a rim's rounding and its chamfer) goes with that feature's roundings and is made again with them at the feature's radius, unless it is a listed rounding of that feature or joined smoothly to one through that feature's roundings of the chain. A feature's corner where its roundings of several edges meet at a vertex (`F<k>:corner(…)`) is taken away and made again with them.
- A face of the chain reached from the listed faces only over such roundings taken away stays where it is (a pocket's far wall behind its corner roundings, the walls of a recess below them), and the rounding is made again between the moved face and it; such a rounding that meets no moved face (the recess's own corner between two walls that stay) is left in place.
- `carry_tangent` goes before `tangent_chain`, which would grow through the rim roundings into the top. Where the listed faces share no such direction (planes all parallel, a sphere) they move alone, as without it; a face beside the chain that runs across the direction and is no rounding of one radius between two faces is refused in words, as are roundings that cannot be taken away or made again.

**Faces that continue smoothly into a face that stays.** Without either option, a face that continues smoothly into a face that stays (one piece of a face split by `split_face`, a face tangent to a rounding that stays) moves alone, flat or curved: the chosen faces that share edges are thickened together by the distance along their normals, and that cell is cut from the body (inward) or added to it (outward). So only the chosen pieces move, never the rest of the faces they were cut from:

- the seam becomes a step along the moved face's normal, named `<feature>:step(<moved face>)` (`#k` for several; steps in one plane are one face), and the other piece stays where it is;
- where two moved pieces meet, their new positions are extended or trimmed to each other, so convex and concave corners at any angle close (two pieces at a corner by `d` in: the body loses `d·(A1 + A2)` less `d²·L·tan(θ/2)`, `L` the corner's length and `θ` the angle between the pieces' normals);
- a face that stays and meets a moved piece at a sharp edge, at any angle, flat or curved, extends or trims along its own surface to the piece's new position, as for whole faces: the cell's wall there is removed and the faces around it close the gap, so a pocket, hole or boss inside a moved piece keeps its walls on their surfaces and gets shallower or deeper by the distance (the walls are removed one group of walls that share edges at a time);
- where the two faces turn tangent somewhere along their edge (an end of a mitre between roundings), the face that stays can be trimmed but not extended. Where it curves towards the piece's new position (a convex rounding beside a rounding piece moved in, a concave one beside one moved out), it is trimmed back along its surface to that position, up to the tangent point, where the step along the piece's tangent edge closes against it, and no wall remains. Where it would have to extend (a convex rounding beside a piece moved out, a concave one beside one moved in), that side is a step along the piece's normal over the whole edge: a ruled face from the edge to the piece's new position, named as a step.

**Planar faces in one plane** along their normal:

- a distance that ends within 1e-6 mm of another planar face's level ends on it;
- lowered into the material between walls (every neighbour across an edge is a wall along their normal: a plane the normal lies in, a cylinder or an extruded surface whose axis or direction is the normal; none of those walls lies wholly within the distance; landing on no other face's level): the region the faces sweep (closed by the walls continued along their surfaces) is removed first, where it lies wholly inside the body (to a relative 1e-9 of its volume) and faces behind it do not divide it, without the kernel's offset of the whole body (which rebuilds every face, also those far from the moved ones): the walls get shorter and nothing else changes;
- across a step, as Move Face's ([move_face](../topics/feature-definitions.md#move_face)): where the kernel's offset of the body cannot keep the body's faces (a raised block's end offset flush with the side of the base it stands on, or past it), the region the faces sweep, closed by the neighbours continued along their surfaces, is added (or removed); flush, the moved face and the base's side are one face with both names, past it the overhang's underside is `<feature>:step(<moved face>)`. Where a face beside them narrows that way (a cone frustum's top moved up, a ball's or a ring's flat moved out) and a pad near the moved face's edge ends up with its corner past it, a part of the region that lies between the faces' old and new level, wholly on one side of the body's surface, counts too for a piece of the faces no part reaching the new place covers: the body is the frustum up to the new height with the pads joined, their sides running down onto the cone. Where the division of space loses pieces of the moved faces (or a column runs past the new place), space is divided a second time with the new place larger than the faces around, a plane past it, and each face around that closes round its axis given as two halves with no seam, parting away from where the other faces cross the moved faces' edges; a merge of coincident faces that breaks the body is undone and the faces on one plane, cylinder, cone, sphere or torus joined instead;
- moved into the material past the faces the feature they bound stands on (a rib's end into the curved wall it joins), the feature ends at those faces and they stay whole ([move_face](../topics/feature-definitions.md#move_face)).

Planar faces moved so are checked at their distance.

**Whole faces** (no face that stays continues smoothly from them) move by the geometry kernel's offset of the body, which rebuilds every face of the body, also those far from the moved ones. A face whose surface is only C0 continuous by its knots (a B-spline whose knots repeat as often as its degree where its pieces meet with one tangent, as the inner sections of a smooth loft through four or more sections) is offset on a working copy that takes each such knot once less where that leaves the surface as it is within 1e-9 mm (the input stays as it was); a face on the offset of a surface continuous in its first derivative, which the kernel counts as C0 (the inside wall of a shelled loft from a slot to a circle), is split at its creases into pieces continuous in their first derivative, each moving by its face's offset or staying (`<face>#k`; a reference to the face finds them all). A face with a true crease fails, unsplit. Where none of the ways keeps the body's topology, the faces move [through the regions they enclose](../topics/feature-definitions.md#move-face-through-the-regions-the-faces-enclose).

Where it cannot be built, the feature fails with the cause in words and the faces as its places:

- "a curved face would shrink to nothing: the distance is as large as its radius or larger";
- "the faces cannot be moved by this distance: …" (a face narrower than the distance that would vanish, new positions that cannot be extended or trimmed to meet each other: "the moved faces' new positions cannot be extended or trimmed to meet each other", "the moved faces' new positions do not close up at this distance …");
- "the moved faces' new positions could not be cut into the body" (`joined to` outward);
- "the material between the moved faces and their new positions could not be removed from the body" (`added to` outward): the cut or join took less than half of the cells, so the faces would come out where they were;
- "the faces around the moved faces cannot be extended or trimmed along their surfaces to meet their new positions";
- "the faces cannot be moved: the body rebuilt around them does not close up (the geometry kernel's offset leaves gaps between the body's faces)", the body staying as it was (Replace Face says the same);
- "the neighboring faces cannot follow the moved faces: a face of the body has a crease inside it …", the creased faces as its places;
- "the moved faces would carry a face around them past the edge where it runs smoothly into the next face, instead of meeting that face", the face around and that smooth edge as its places ([past a smooth edge of a face around them](../topics/moved-and-offset-faces-at-smooth-edges.md)).

Built among others: a drafted boss's wall moved out or in beside ribs whose tops stand below the boss's top, also with a rib's side just beside the cone's seam (the boss's foot split at the seam joined into one arc); a shelled block's inner roundings and top plane moved; the side of a loft through three or four circles by plus and minus 0.2 mm, its caps kept; the outer wall of a hollow loft from a slot to a circle, its rims grown to the moved wall and both ends open. Not built: a rib whose side crosses the cone's seam below the rib's top before the move and only above it after.
