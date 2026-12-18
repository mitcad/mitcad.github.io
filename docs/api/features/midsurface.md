# `midsurface`

The mid-surface of a thin-walled solid (`body`) as a new surface body, for analysis meshes and sheet parts: the surface halfway through each wall, the patches trimmed and joined where the walls meet.

A feature definition of type `midsurface` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › midsurface](../topics/feature-definitions.md#midsurface).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` |  |  |  |  | the solid (a body with a solid; a surface or mesh body is refused). |
| `pairs` |  |  |  | no | (optional): the walls' face pairs, each a `face` of the body and the `opposite` face across the wall. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "midsurface", "body": "F1.b0"}
{"type": "midsurface", "body": "F1.b0",
 "pairs": [{"face": "F1:side1", "opposite": "F2:offset(F1:side1)"}]}
```

## In the reference

```json
{"type": "midsurface", "body": "F1.b0"}
{"type": "midsurface", "body": "F1.b0",
 "pairs": [{"face": "F1:side1", "opposite": "F2:offset(F1:side1)"}]}
```

The mid-surface of a thin-walled solid (`body`) as a new surface body, for analysis meshes and sheet parts: the surface halfway through each wall, the patches trimmed and joined where the walls meet. The solid is not changed. The application's command is Midsurface in the Surface tab's Create group, and in Solid › Create (app/COMMANDS-3.md, "Midsurface").

- `body`: the solid (a body with a solid; a surface or mesh body is refused).
- `pairs` (optional): the walls' face pairs, each a `face` of the body and the `opposite` face across the wall. Left out: the walls are searched for.

**The walls.** Without `pairs`, from points spread over each face a line runs into the material against the face's normal; the face it first meets, facing back, is a candidate. A candidate pair is a wall when its faces are parallel planes, planes at an angle of up to 20 degrees (a tapered wall), or offsets of each other at a constant distance (coaxial cylinders and cones, concentric spheres, any surface and its offset: points of each projected onto the other's surface lie the same distance into the material, the normals facing back), the material lies between them, they face each other over some region (the footprint: the region of the mid-surface both project onto along its normal) and the wall is thinner than that region is wide (twice its area over its perimeter): a shelled box's rim and its bottom, or a block's opposite sides, are no wall. With `pairs` only the pairs given are used, without the width rule.

**The mid-surface.** A wall's mid-surface is the plane bisecting two planes (halfway between parallel ones), else the first face's surface moved half the thickness into the material (a cylinder of the mean radius). Walls on the same plane are one patch (a plate whose top a rib splits in two). Each patch is its mid-surface cut by the solid less the other walls' material (each wall's slab: the material between its faces over its footprint), so that it runs on through the material where walls meet; the patches are split where they cross, and of each the pieces that contain part of its footprint are kept: the parts past the other patches' surfaces fall away. A rib standing on a plate gives the plate's mid-surface whole, under the rib too, and the rib's from it up to the rib's top; an L bracket two patches meeting at the corner; a shelled box five patches meeting at their mid-surfaces and running up to the rim. The pieces share their edges: one shell when no edge has more than two faces, else one compound of the faces (three faces on the edge where a rib meets a plate).

**Faces and the thickness.** A patch's faces are `<feature>:mid(<a face of the wall's first side>)` (`#k` on each where a patch is several pieces); the first side is the larger face, whose outward normal the patch's normal follows. Each patch keeps its wall's thickness, measured along its normal between the two sides over the footprint: the mean, the least and the greatest (different only for a tapered wall).

**Warnings, painted.** Faces the search finds no opposite face for are a warning (`3 faces of the body have no opposite face across a thin wall; the mid-surface leaves them out`) with the faces as its places on the solid; a face along a wall's edge or where walls meet (one touching at least two paired faces: a rim, a rib's top, a rounding between walls) is not listed. Picked pairs that are no wall are a warning too (`a picked face pair is not the two opposite faces of a wall; the mid-surface leaves it out`), both faces painted.

**Refused, in words:** a pair naming one face twice (`a face pair names the same face twice; pick the face opposite it`), a pair listed twice, a face name that finds no face of the body, a body without a solid (`Midsurface needs a solid body`), a solid without a thin wall (`No thin wall was found in the body: …`) and picked pairs none of which is a wall (`None of the picked face pairs are the two opposite faces of a wall`, their faces painted). The feature follows its solid: a parameter that makes the walls thicker moves the patches and their thicknesses.

#### Midsurface patches query

| Query | Fields | Result |
|---|---|---|
| `midsurface_patches` | `uid` (a Midsurface) | `uid`, `name` and `patches`, in a geometric order, each with `face` (its faces' name), `first` and `second` (the wall's faces on either side), `thickness`, `min_thickness`, `max_thickness` (mm) and `area` (mm²; the patch's own, its extensions included) |

```json
{"query": "midsurface_patches", "uid": "F3"}
```

From the stored result, no geometry computed. Empty when the feature's last build failed; a feature that is no Midsurface is refused.
