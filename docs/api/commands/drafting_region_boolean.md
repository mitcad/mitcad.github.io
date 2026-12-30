# `drafting_region_boolean`

Unites, subtracts or intersects regions, one undo step, also regions that touch or overlap along edges: the result goes into the first region of handles (its handle and properties), the others are erased. union and intersect take two regions or more; subtract takes the regions to subtract from in handles and those to take away in subtract. Another entity, a region whose shape MitCad cannot read and an empty result are refused, nothing changed.

A command of [2D drafting › Drafting regions › `drafting_region_boolean`](../topics/2d-drafting.md#drafting_region_boolean). Run as `{"cmd": "drafting_region_boolean", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `handles` | array of string |  |  | yes | The regions to unite or intersect, or to subtract from, by their handles |
| `operation` | one of `union`, `subtract`, `intersect` |  |  | yes | The boolean |
| `sheet` | integer |  |  | no | A sheet (from 0): its paper space; left out, the model space |
| `subtract` | array of string |  |  | no | subtract's regions to take away, by their handles |

## Example

```json
{
  "cmd": "drafting_region_boolean",
  "drawing": "D1",
  "handles": [
    "2A",
    "2B"
  ],
  "operation": "union"
}
```

```json
{
  "cmd": "drafting_region_boolean",
  "drawing": "D1",
  "handles": [
    "2A"
  ],
  "operation": "subtract",
  "subtract": [
    "2B"
  ]
}
```

## Result

drawing, handle (the result), area.

## Refusals and errors

- Refused in words, nothing changed: another entity (`Only regions can be combined.`), a region whose body was not read, an empty result (`The regions have no area in common: nothing is left.`, `Nothing is left: the regions taken away cover the regions to subtract from.`).
- Another entity, a region whose shape MitCad cannot read and an empty result are refused, nothing changed.

## In the reference

```json
{"cmd": "drafting_region_boolean", "drawing": "D1", "operation": "subtract",
 "handles": ["2A"], "subtract": ["2B"]}
```

`union` (two regions or more in `handles`), `intersect` (likewise) or `subtract` (`handles` the regions to subtract from, `subtract` those to take away). The regions' curves are cut where they meet into a graph of pieces (the hatch boundary's, pieces lying on each other made one); each half piece is told whether the result lies on its left (a region's own edge by its direction, any other piece by whether its middle lies in the region), and the half pieces with the result on their left only make the result's loops, pieces of one curve joined again. Regions touching or overlapping along edges combine so. The result goes into the first region of `handles` (its handle, properties and place in the draw order); the others are erased. One undo step (`Subtract in Drawing1`). Refused in words, nothing changed: another entity (`Only regions can be combined.`), a region whose body was not read, an empty result (`The regions have no area in common: nothing is left.`, `Nothing is left: the regions taken away cover the regions to subtract from.`). Answer: `drawing`, `handle`, `area`.

**On the command line** (`drafting_command_line`): **Boundary** (`boundary`, `BO`) asks `Pick an internal point` with the options `Object type` (`Polyline`, `Region`) and `Islands` (`Island detection`: `Detect`, `Ignore`), a point each run's objects, Enter ends, the note `Boundary made 2 regions.`; **Region** (`region`, `REG`) asks `Select objects`, the note `2 regions made. 1 object forms no closed loop.`; **Union** (`union`, `UNI`) and **Intersect** (`intersect`, `IN`) ask `Select regions`; **Subtract** (`subtract`, `SU`) asks `Select regions to subtract from`, then `Select regions to subtract`. Explode takes regions; Area's Object asks `Select a circle, an ellipse, a polyline, a spline, a hatch or a region`.
