# `thicken`

Each surface body becomes solids by a wall `thickness` thick along its faces' normals (their orientations applied), against them when negative, or half of it to each side with `symmetric`.

A feature definition of type `thicken` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › thicken](../topics/feature-definitions.md#thicken).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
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

- `operation` and `participants` are an extrusion's; a join, cut or intersection without `participants` works on every body but the thickened ones (and mesh bodies). With `new_body` (or `new_component`) each surface body becomes one new body holding all its solids.
- New faces: `<feature>:front(<face>)` on the side the face's normal points to, `<feature>:back(<face>)` on the other, `<feature>:wall(<face>)` along the face's free edges (`#k` several).
- A body whose faces make parts that touch only at points (two fans lofted from sections that meet at an inner joint of each) is thickened part by part, the kernel's offset taking one connected shell at a time, and the parts' solids are joined (parts touching at a point stay solids of their own); with `new_body` such a surface's parts stay one body, as the surface was.
- A surface lofted between two curves that start at one point has a degenerated edge there and thickens.
- `symmetric` offsets the faces by half the thickness first and thickens that; a face of the half-way offset whose surface is only C0 as a whole (the offset of a surface continuous in its first derivative only where faces meet, as a loft through two smooth sections makes it) is thickened on the part of its surface over the face itself, which the kernel's offset takes. Where a face of the half-way offset is only C0 because its surface's basis has knots it is smooth across to its second derivative all the same (within 1e-7 mm), those knots are lowered first; the face is cut into pieces only at the knots that stay.
- Refused when added: no bodies (`no surface bodies to thicken selected`), a body twice, a thickened body among the participants (`body … is thickened; it cannot also be a participant`), a thickness of 0 (`the thickness must not be zero, got 0`). Refused when computed: a solid (`body F2.b0 (from Extrude1) is a solid; Thicken makes surface bodies solid`). The kernel fails where the wall does not close up into a solid (a face curved more tightly than the thickness, faces meeting at an inside corner the wall crosses).
- A thickness that closes a face fails naming the face and, for a planar one, its width (as [offset_surface](../topics/feature-definitions.md#offset_surface)'s distance does): `the thickness 1.1 mm closes face F2:side(c4): it is 2 mm wide, …`, the face painted. That is a face whose far side has nothing left in the solid (a strip between two walls the thickness brings together, as the 2 mm bottom of a U thickened 1 mm or more toward its inside), and a failed wall or one the shape checker finds not valid where the faces' offset alone (as Offset Surface makes it) loses a face. A solid reaching far past the faces' box (more than 23 times the thickness: a face left untrimmed) fails too; no solid that is not valid or unbounded is made.
- The `.solidcraft` import maps SolidCraft's thickens onto it.

#### Hiding the thickened surface bodies

A command that makes a `thicken` start to thicken a surface body (`add_feature` of a Thicken, or an `edit_feature` that gives one a body of `bodies` it did not thicken before) hides that body in the same undo step, so that the view shows the solid made of it, as a sketch hides when a feature first uses it: the body's `visible` becomes false (the `bodies` query lists it with `"visible": false`). The body stays in the design with its faces and their names; Undo shows it again, and `set_body_visible` shows it.

- Which Thicken thickens which body is compared before and after the command, so an edit that keeps them (another thickness, the operation), a recompute and a reopen leave a body shown by hand shown; another Thicken of the body hides it again.
- A body that is hidden already, or whose visibility follows a condition (`visible_when`), keeps it.
- Only `bodies` are hidden: the `participants`, and the bodies a join, cut or intersection without participants works on, keep their visibility; deleting or suppressing the Thicken later leaves the body's visibility as it is.
- The `.solidcraft` import shows a thickened surface again unless the file names it among its hidden bodies.
