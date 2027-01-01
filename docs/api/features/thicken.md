# `thicken`

Each surface body becomes solids by a wall `thickness` thick along its faces' normals (their orientations applied), against them when negative, or half of it to each side with `symmetric`.

A feature definition of type `thicken` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › thicken](../topics/feature-definitions.md#thicken).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `faces` |  |  |  |  | thickens faces of surface bodies without the rest of their bodies: `"faces": [{"body": "F2.b0", "face": "F2:side(c4)"}]`, beside `bodies` or in its place (either may be left out, not both). |
| `operation`, `participants` |  |  |  |  | are an extrusion's; a join, cut or intersection without `participants` works on every body but the thickened ones (and mesh bodies). |
| `symmetric` | value | mm |  |  | offsets the faces by half the thickness first and thickens that; a face of the half-way offset whose surface is only C0 as a whole (the offset of a surface continuous in its first derivative only… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "bodies": [
      "F3.b0"
    ],
    "operation": "new_body",
    "participants": [],
    "symmetric": false,
    "thickness": 2,
    "type": "thicken"
  }
}
```

## In the reference

```json
{"type": "thicken", "bodies": ["F3.b0"], "thickness": 2, "symmetric": false,
 "operation": "new_body", "participants": []}
```

Each surface body becomes solids by a wall `thickness` thick along its faces' normals (their orientations applied), against them when negative, or half of it to each side with `symmetric`. Inputs and code: as [patch](../topics/feature-definitions.md#patch)'s.

- `faces` thickens faces of surface bodies without the rest of their bodies: `"faces": [{"body": "F2.b0", "face": "F2:side(c4)"}]`, beside `bodies` or in its place (either may be left out, not both). The picked faces of one body are a sheet of their own: they keep their names, normals and the edges they share, and an edge to a face that is not picked is a free edge with a `wall`. Each source body makes one new body, those of `bodies` first, then those of `faces` in the order they first come. A face that is gone fails the feature (`the body has no face …`); neither the other faces nor the whole body are taken instead. Refused when added: a face twice, and a face of a body that `bodies` lists too (`body … and its face … are both selected to thicken`).
- `operation` and `participants` are an extrusion's; a join, cut or intersection without `participants` works on every body but the thickened ones (and mesh bodies). With `new_body` (or `new_component`) each surface body becomes one new body holding all its solids.
- New faces: `<feature>:front(<face>)` on the side the face's normal points to, `<feature>:back(<face>)` on the other, `<feature>:wall(<face>)` along the face's free edges (`#k` several).
- A body whose faces make parts that touch only at points (two fans lofted from sections that meet at an inner joint of each) is thickened part by part, the kernel's offset taking one connected shell at a time, and the parts' solids are joined (parts touching at a point stay solids of their own); with `new_body` such a surface's parts stay one body, as the surface was.
- A surface lofted between two curves that start at one point has a degenerated edge there and thickens.
- `symmetric` offsets the faces by half the thickness first and thickens that; a face of the half-way offset whose surface is only C0 as a whole (the offset of a surface continuous in its first derivative only where faces meet, as a loft through two smooth sections makes it) is thickened on the part of its surface over the face itself, which the kernel's offset takes. Where a face of the half-way offset is only C0 because its surface's basis has knots it is smooth across to its second derivative all the same (within 1e-7 mm), those knots are lowered first; the face is cut into pieces only at the knots that stay.
- Where the half-way offset cannot be thickened, because a face of it stays only C0 or because it had to be cut into pieces and the wall from them fails, the wall is built from the surface itself: half of it to each side, the two joined along the surface. A loft from a trimmed edge and its mirrored copy, stitched where they meet at an angle, thickens so. The result has two `wall` faces along a free edge (`#k`), one to each side. It fails naming the faces where the two halves cross (`the walls on the two sides of the surface cross at this thickness`).
- Where the surface's free edges cross a sharp crease between two of its faces at an angle (a projected curve cut across a box's edges, copied with an Offset Surface of 0), each wall ends where its free edge does, on the face's normal there. On the outside of the crease a flat face square to it closes the corner between the two normals: no part of the solid lies past the free edges. On the inside each wall ends in the plane halfway between the two faces, and a flat face in that plane closes the step between two walls that get there apart (one on each side of a point where their ends cross). Those faces are named `<feature>:wall` (`#k` several). Free edges that cross every crease at a right angle need none of it and keep the kernel's walls. With `symmetric` the solid over such a surface is built from the surface to each side and joined along it; the two halves of a `wall` face on one plane or one extruded curve are one face. The same holds at a corner of the surface's outline where several creases end (an outline through a corner of a box), if a free edge leaves there at an angle and every face of the surface is flat: the kernel's offset gives no sound solid there, so the solid is made face by face. On the outside each of the creases has its flat face, on the inside a face between two creases ends on the line where their two halfway planes meet. Three things stay the kernel's: a wall's end inside a crease with a curved face, a straight line that can leave the normals a little (0.012 mm on a band 1 mm thick with flat faces, before those were made exactly); creases that only the arc join takes, which are rounded on their outside; and these corners where several creases end, where Thicken mostly fails: any of a surface with a curved face; those where all free edges leave at a right angle; those whose creases fold to both sides; and on the inside those where the walls on both sides of a face between two creases, or walls elsewhere, cross each other (a box's corner with both free edges more than 45 degrees off their creases).
- Refused when added: no bodies (`no surface bodies to thicken selected`), a body twice, a thickened body among the participants (`body … is thickened; it cannot also be a participant`), a thickness of 0 (`the thickness must not be zero, got 0`). Refused when computed: a solid (`body F2.b0 (from Extrude1) is a solid; Thicken makes surface bodies solid`). The kernel fails where the wall does not close up into a solid (faces meeting at an inside corner the wall crosses).
- A face curved more tightly than the thickness on the side the wall goes to fails naming the face, painted, with its smallest radius of curvature there and how far the wall reaches (half the thickness with `symmetric`): `face F4:side(c1) is curved more tightly than the thickness on that side: its smallest radius of curvature there is 43.1 mm, and the thickness reaches 100 mm to that side`. The kernel offsets such a face to its mirror image past the center of curvature, from which a sound but wrong solid can be built. The radius is measured along the face's normal: at the 40 mm end of a leaning cone it is more than 40. A tight place that the neighboring faces trim off the far side does not count. A `symmetric` solid must also hold the surface it is made from (`the wall does not lie around the surface at this thickness`).
- A thickness that closes a face fails naming the face and, for a planar one, its width (as [offset_surface](../topics/feature-definitions.md#offset_surface)'s distance does): `the thickness 1.1 mm closes face F2:side(c4): it is 2 mm wide, …`, the face painted. That is a face whose far side has nothing left in the solid (a strip between two walls the thickness brings together, as the 2 mm bottom of a U thickened 1 mm or more toward its inside), and a failed wall or one the shape checker finds not valid where the faces' offset alone (as Offset Surface makes it) loses a face. A solid reaching far past the faces' box (more than 23 times the thickness: a face left untrimmed) fails too; no solid that is not valid or unbounded is made.
- The `.solidcraft` import maps SolidCraft's thickens onto it.

#### Hiding the thickened surface bodies

A command that makes a `thicken` start to thicken a surface body (`add_feature` of a Thicken, or an `edit_feature` that gives one a body of `bodies` it did not thicken before) hides that body in the same undo step, so that the view shows the solid made of it, as a sketch hides when a feature first uses it: the body's `visible` becomes false (the `bodies` query lists it with `"visible": false`). The body stays in the design with its faces and their names; Undo shows it again, and `set_body_visible` shows it.

- Which Thicken thickens which body is compared before and after the command, so an edit that keeps them (another thickness, the operation), a recompute and a reopen leave a body shown by hand shown; another Thicken of the body hides it again.
- A body that is hidden already, or whose visibility follows a condition (`visible_when`), keeps it.
- A body of which only some faces are thickened (`faces`) keeps its visibility, as its other faces are still to be used; one whose picked faces are all it has at the marker hides as one of `bodies` does.
- The `participants`, and the bodies a join, cut or intersection without participants works on, keep their visibility; deleting or suppressing the Thicken later leaves the body's visibility as it is.
- The `.solidcraft` import shows a thickened surface again unless the file names it among its hidden bodies.
