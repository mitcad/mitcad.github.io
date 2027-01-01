# `build_cut_list`

Gives the cut list of the BUILD parts: identical pieces grouped with their lengths, ends and quantities, with the saw's kerf taken into account.

A query of [BUILD: profile assemblies › Queries](../topics/build-profile-assemblies.md#queries). Asked as `{"query": "build_cut_list", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `kerf` | value | mm | `3 mm` | no | (optional, default 3 mm) |
| `allowance` |  |  |  |  | `prices` and `welds` ([The cut list](../topics/build-profile-assemblies.md#the-cut-list)) |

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

`rows`, one per group of identical results (source, row, length, ends, machining and own features the same): `source`, `designation`, `supplier`, `part_number`, `config`, `length` (the part's length, its long point: the body's length on the long side of its angled ends), `ends` (`a`, `b`: `{angle, tilt}` or null), `machining` (`{at, diameter, depth, thread, connector}`: holes from connectors, and the part's own, `connector` null; a hole's `place` and `own`, [Connections](../topics/connections.md)), `codes` (how the ends are ordered with their holes, [Connections](../topics/connections.md)), `features` (how many own features the part has: holes, cuts), `quantity`, `mass` (each, kg; a section of a typed size: the value of its build block's `area_parameter`, the source's parameter of its area in the part's combination, times the density and the length), `components`, and for a section of a typed size, or a part of a source with text options ([Text options of a placed part](../topics/text-options-of-a-placed-part.md)), `size` (its options' values but the length, `B 76.2, T 4.8`: its rows and stock apart from its source's other sizes). `stock`: per source and row (and typed size, whose `designation` is the source's name with its `size` in parentheses), cut from its longest stock length, `{"source", "designation", "stock_length", "pieces": [lengths in cutting order], "bars" (where each stock piece's cuts end in `pieces`), "needed", "offcut", "too_long"}`, longest pieces first into the first stock piece they fit (a kerf after each). `kerf`. `sheets` and `sheet_totals` (the panels), `plates` (end caps' plates), and with timber, profiled boards, `allowance`, `prices` or `welds` the fields of [The cut list](../topics/build-profile-assemblies.md#the-cut-list). `other`: the parts list's rows of everything not in `rows`, `sheets` or `plates`. `left_out`: each profile or panel it cannot list, empty when it lists them all, `{component, reason}`, the reason in words ([The source of a Build part](../topics/the-source-of-a-build-part.md))

## Also described in

- [Queries › welds](../topics/queries.md#welds)
- [Gear Drive › The lists](../topics/gear-drive.md#the-lists)
- [BUILD: profile assemblies › Commands](../topics/build-profile-assemblies.md#commands)
- [BUILD: profile assemblies › The cut list](../topics/build-profile-assemblies.md#the-cut-list)
- [BUILD: profile assemblies › A part's automatic name › The standard a part is named by](../topics/build-profile-assemblies.md#the-standard-a-part-is-named-by)
- [BUILD: profile assemblies › End caps](../topics/build-profile-assemblies.md#end-caps)
- [Panels in the cut list and wood grain](../topics/panels-in-the-cut-list-and-wood-grain.md)
- [Panels in the cut list and wood grain › A panel's grain in the view and edge banding](../topics/panels-in-the-cut-list-and-wood-grain.md#a-panels-grain-in-the-view-and-edge-banding)
- [Text options of a placed part](../topics/text-options-of-a-placed-part.md)
- [Piping](../topics/piping.md)
- [The source of a Build part](../topics/the-source-of-a-build-part.md)
- [Frame plates](../topics/frame-plates.md)
- [Copes](../topics/copes.md)
- [Ends trimmed to a face](../topics/ends-trimmed-to-a-face.md)
