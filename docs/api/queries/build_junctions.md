# `build_junctions`

Lists where BUILD parts meet: each junction's kind, the ends that meet there and what connects them.

A query of [BUILD: profile assemblies › Queries](../topics/build-profile-assemblies.md#queries). Asked as `{"query": "build_junctions", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `components` |  |  |  | no | (optional: only the junctions of these) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "build_junctions"
}
```

## Result

`junctions`: `id` (`<a's component>:<a's at>|<b's component>:<b's at>`, stable while the two parts and their meeting stay), `kind` (`L`, `T`, `cross`, `inline`), `a` and `b` (`component`, `occurrence`, `at` (`end_a`, `end_b`, the slot frame, or `side` on a closed side), `frame` (the part's own axes at its end A), `at_frame` (the `at` frame)), `angle` (between the axes), `systems` (`B8/30`), `space` (the free room in the inner corner: `{"x", "y", "z"}`: along a, along b to its farther end, across), `connectors` (components already there), `connection` (what connects them, or null) and `alike` ([Connections](../topics/connections.md)), `wood` (two timber members, [Lists](../topics/build-timber-construction.md#lists)); *How junctions are found* below

## Also described in

- [Weld symbols on drawing views](../topics/weld-symbols-on-drawing-views.md)
- [Weld symbols on drawing views › `propose_drawing_welds`](../topics/weld-symbols-on-drawing-views.md#propose_drawing_welds)
- [BUILD: profile assemblies › Placement](../topics/build-profile-assemblies.md#placement)
- [BUILD: profile assemblies › Commands](../topics/build-profile-assemblies.md#commands)
- [BUILD: timber construction › Face sides](../topics/build-timber-construction.md#face-sides)
- [BUILD: timber construction › Wood fasteners](../topics/build-timber-construction.md#wood-fasteners)
- [BUILD: timber construction › Lists](../topics/build-timber-construction.md#lists)
- [BUILD: timber construction › Pickers](../topics/build-timber-construction.md#pickers)
- [BUILD: timber construction › Frames of members](../topics/build-timber-construction.md#frames-of-members)
- [Connections](../topics/connections.md)
