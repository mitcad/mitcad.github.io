# `sheet_extend`

**Extend** (`sheet_extend`) moves a straight free edge of a flat panel of a sheet outward in the panel's plane by `distance`, square to the edge.

A feature definition of type `sheet_extend` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Extend and Joins that stay sheet](../topics/extend-and-joins-that-stay-sheet.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `boundary` |  |  |  |  | names the edge as a flange's does (the `sheet_reference` answer of a picked wall or edge: `panel`, `curve`, and `piece` where the curve has several); `distance` is a value above zero (an expression… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F3.b0",
    "boundary": {
      "curve": {
        "segment": "c3[c2,c4]",
        "sketch": "F2",
        "type": "sketch"
      },
      "panel": {
        "feature": "F3",
        "slot": 0
      }
    },
    "distance": 5,
    "type": "sheet_extend"
  }
}
```

## In the reference

**Extend** (`sheet_extend`) moves a straight free edge of a flat panel of a sheet outward in the panel's plane by `distance`, square to the edge. The strip between the edge and its new place is the panel's own material through the sheet's thickness: the body stays one sheet, and a panel of the same plane the strip now meets becomes one material with it (as material a Join adds between walls side by side).

```json
{"type": "sheet_extend", "body": "F3.b0",
 "boundary": {"panel": {"feature": "F3", "slot": 0},
              "curve": {"type": "sketch", "sketch": "F2", "segment": "c3[c2,c4]"}},
 "distance": 5}
```

- `boundary` names the edge as a flange's does (the `sheet_reference` answer of a picked wall or edge: `panel`, `curve`, and `piece` where the curve has several); `distance` is a value above zero (an expression or a parameter, editable).
- The strip's curves are generated curves of the Extend: `/0` along the old edge (inside the united panel), `/1` the side at the edge's start, `/2` the new edge, `/3` the side at its end. A Flange, Hem or another Extend on the new edge names `{"type": "generated", "feature": "<Extend>", "slot": 2}`; the Flat Pattern develops the strip with the panel.
- A pattern or mirror of an Extend repeats its material change as for other sheet features.

**Extrude Joins on a sheet.** The sheet-domain adapter (Sheet rules and base Face) keeps a body a sheet when an Extrude's added material is sheet material: in the plane of a flat panel, through the sheet's thickness with sides square to it, and touching that panel's material. The reported case is one: a sketch on the sheet's top face, a profile sharing part of an edge, extruded by the thickness into the sheet (Flip), or drawn on the sheet's other surface and extruded the default way into it. The added material's edges that lie on the Extrude's profile curves keep those sketch curves' identities, as a joined Face's do: a Flange on the far edge of the added material names `{"type": "sketch", "sketch": "<the Extrude's sketch>", "segment": "c3[c2,c4]"}`, which a recompute or an edit of the sketch keeps.

An Extrude Join the adapter cannot take makes the body an ordinary solid, as before; the Extrude then has a remark (an `info` notice, listed in its `remarks`; Notices) that the command panel shows while its preview is open, so the user can change it before accepting it:

| The added material | Remark (after `This body stops being sheet metal: `) |
|---|---|
| outside the sheet's thickness (extruded away from the sheet) | `the added material lies outside the sheet's thickness. Extrude it the other way, into the sheet, or add it with Face or Extend.` |
| between its surfaces but thinner | `the added material does not go through the sheet's whole thickness. Extrude it by the sheet's thickness, or add it with Face or Extend.` |
| thicker than the sheet | `the added material is thicker than the sheet. Extrude it by the sheet's thickness, or add it with Face or Extend.` |
| tapered | `the added material's sides are not square to the sheet. …` |
| in no flat face's plane | `the added material does not lie in the plane of a flat face of the sheet. …` |
| in a panel's plane, touching no panel | `the added material touches no flat face of the sheet in its plane. …` |
| anything else | `the extrusion's result cannot be read as the sheet's material. …` |

The sheet's invalid state keeps the added material's reason (the Flat Pattern's `this body is no longer sheet metal: Extrude3 changed it … (the added material lies outside the sheet's thickness)`), except where the adapter's own reason is more precise (material added across a bend).
