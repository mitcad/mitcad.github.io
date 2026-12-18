# `fill_cavity`

Fills a closed pocket or slit of a body with material up to a plane, the cap: where walls continue past the level (Replace Face then says `the target splits the body`), or where a sketch and an…

A feature definition of type `fill_cavity` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › fill_cavity](../topics/feature-definitions.md#fill_cavity).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` |  |  |  |  | the body to fill. |
| `cap` |  |  |  |  | an origin or construction plane, a planar face (of this body or another) or a fixed plane ([References to geometry](../topics/references-to-geometry.md)). |
| `flip` |  |  |  |  | fills on the cap's other side. |
| `offset` |  |  |  |  | (value slot `offset`): moves the cap along its normal. |
| `seed` |  |  |  | no | (optional): a face of the body inside the cavity. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "fill_cavity", "body": "F1.b0", "cap": "F6"}
{"type": "fill_cavity", "body": "F1.b0", "cap": {"body": "F1.b0", "face": "F1:top"},
 "seed": "F4:side(c6[c5,c4])", "offset": "-2 mm", "flip": true}
```

## In the reference

Fills a closed pocket or slit of a body with material up to a plane, the cap: where walls continue past the level (Replace Face then says `the target splits the body`), or where a sketch and an extrusion would be fiddly and could poke out of a thin wall. The body keeps its id.

```json
{"type": "fill_cavity", "body": "F1.b0", "cap": "F6"}
{"type": "fill_cavity", "body": "F1.b0", "cap": {"body": "F1.b0", "face": "F1:top"},
 "seed": "F4:side(c6[c5,c4])", "offset": "-2 mm", "flip": true}
```

- `body`: the body to fill.
- `cap`: an origin or construction plane, a planar face (of this body or another) or a fixed plane ([References to geometry](../topics/references-to-geometry.md)). The pocket is filled on the side against the cap's normal: below a planar face of the body (on its material's side), below an XY plane.
- `flip`: fills on the cap's other side.
- `offset` (value slot `offset`): moves the cap along its normal.
- `seed` (optional): a face of the body inside the cavity. Only the empty spaces it bounds are filled; without it, every empty space the cap closes.

How it fills, two booleans and no flood:

1. A box below the cap: the body's extent in the cap's frame, grown on the sides and below by 1 % of the body's size, at least 1 mm, its top on the cap. With a seed, first only the seed's neighbourhood (the seed face's extent grown by its own size, at least 1 mm), so that heavy faces elsewhere, threads, are not cut.
1. The box less the body: the empty spaces below the cap, one solid each. Their faces tell what they touch: the box's top (the cap), its sides `<feature>:fill_side(k)` and bottom `<feature>:fill_bottom`, and the body's faces by their names.
1. With a seed the spaces that touch the seed face; without one every space that touches the cap and no side or bottom of the box (a space that does reaches out of the body: it is not a cavity). A seed's space that leaves the seed's neighbourhood is computed again in the whole box, which decides.
1. The chosen spaces are joined to the body.

The filled top is `<feature>:fill(<cap face>)` when the cap is a face, `<feature>:fill` otherwise (pieces `#k`); the pocket's walls are inside the body after the join and keep no faces (a wall in the plane of an outer face beside it stays only as another name of that face, as a join merges coplanar faces and keeps their names; so does a filled top in the plane of the body's top). The preview's tool is the filled spaces. A change of the body or the cap recomputes it; one undo step as any feature.

Failures, in words, the body left as it was:

| Message | When | Places |
|---|---|---|
| `the cavity opens out of the body below the cap` | the seed's space reaches a side or the bottom of the whole box | the seed face, and the boxes of the faces where its space left the seed's neighbourhood (the opening) |
| `the seed face does not bound an empty space below the cap` | no space touches the seed face | the seed face |
| `the seed face lies above the cap` | the seed face lies wholly on the cap's other side | the seed face |
| `found no closed cavity below the cap to fill` | without a seed, every space opens out or misses the cap | none |
| `the body lies wholly above the cap: there is nothing below it to fill` | the cap lies under the whole body | none |

The names, the cap's point and normal are in the error's detail for agents (the MCP results, the log). A mesh body is refused as in the other surface operations.

The application's command is Fill Cavity in SOLID > MODIFY, beside Replace Face (app/COMMANDS-3.md).
