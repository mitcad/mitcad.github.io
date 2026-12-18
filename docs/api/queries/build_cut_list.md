# `build_cut_list`

Gives the cut list of the BUILD parts: identical pieces grouped with their lengths, ends and quantities, with the saw's kerf taken into account.

A query of [BUILD: profile assemblies › Queries](../topics/build-profile-assemblies.md#queries). Asked as `{"query": "build_cut_list", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `kerf` | value | mm | `3 mm` | no | (optional, default 3 mm) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "allowance": {
    "length": 50,
    "thickness": 2,
    "width": 10
  },
  "prices": [
    {
      "per": "m2",
      "price": 10
    },
    {
      "per": "m3",
      "price": 450,
      "source": "S1"
    },
    {
      "per": "m",
      "price": 3
    }
  ],
  "query": "build_cut_list"
}
```

## Result

`rows`, one per group of identical results (source, row, length, ends, machining and own features the same): `source`, `designation`, `supplier`, `part_number`, `config`, `length` (the part's length, its long point: the body's length on the long side of its angled ends), `ends` (`a`, `b`: `{angle, tilt}` or null), `machining` (`{at, diameter, depth, thread, connector}`: holes from connectors, and the part's own, `connector` null), `features` (how many own features the part has: holes, cuts), `quantity`, `mass` (each, kg; a section of a typed size, the value of its build block's `area_parameter`, the source's parameter of its area in the part's combination, times the density and the length), `components`, and for a section of a typed size `size` (its options' values but the length, `B 76.2, T 4.8`: its rows and stock apart from its source's other sizes). `stock`: per source and row (and typed size, whose `designation` is the source's name with its `size` in parentheses), cut from its longest stock length, `{"source", "designation", "stock_length", "pieces": [lengths in cutting order], "bars" (where each stock piece's cuts end in `pieces`), "needed", "offcut", "too_long"}`, longest pieces first into the first stock piece they fit (a kerf after each). `kerf`. `other`: the parts list's rows for everything else

## Also described in

- [Rough sizes and costs in the cut list](../topics/rough-sizes-and-costs-in-the-cut-list.md)
- [Wood grain in the view and edge banding](../topics/wood-grain-in-the-view-and-edge-banding.md)
- [BUILD: profile assemblies › Commands](../topics/build-profile-assemblies.md#commands)
- [BUILD: profile assemblies › End caps](../topics/build-profile-assemblies.md#end-caps)
- [BUILD: timber construction › Lists](../topics/build-timber-construction.md#lists)
- [Weld › The `welds` query](../topics/weld.md#the-welds-query)
- [Panels in the cut list and wood grain](../topics/panels-in-the-cut-list-and-wood-grain.md)
- [Gear Drive: housing, lists, edit in place and the worm drive](../topics/gear-drive-housing-lists-edit-in-place-and-the-worm-drive.md)
