# `sheet_extend`

Extend moves a straight free edge of a flat panel of a sheet outward in the panel's plane by `distance`, square to the edge.

A feature definition of type `sheet_extend` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › sheet_extend](../topics/feature-definitions.md#sheet_extend).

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

Extend moves a straight free edge of a flat panel of a sheet outward in the panel's plane by `distance`, square to the edge. The strip between the edge and its moved place is the panel's own material through the sheet's thickness: the body stays one sheet, and a panel of the same plane the strip meets becomes one material with it (as material a Join adds between walls side by side).

```json
{"type": "sheet_extend", "body": "F3.b0",
 "boundary": {"panel": {"feature": "F3", "slot": 0},
              "curve": {"type": "sketch", "sketch": "F2", "segment": "c3[c2,c4]"}},
 "distance": 5}
```

- `boundary` names the edge as a flange's does (the `sheet_reference` answer of a picked wall or edge: `panel`, `curve`, and `piece` where the curve has several); `distance` is a value above zero (an expression or a parameter, editable).
- The strip's curves are generated curves of the Extend: `/0` along the old edge (inside the united panel), `/1` the side at the edge's start, `/2` the moved edge, `/3` the side at its end. A Flange, Hem or another Extend on the moved edge names `{"type": "generated", "feature": "<Extend>", "slot": 2}`; the Flat Pattern develops the strip with the panel.
- A pattern or mirror of an Extend repeats its material change as for other sheet features.
