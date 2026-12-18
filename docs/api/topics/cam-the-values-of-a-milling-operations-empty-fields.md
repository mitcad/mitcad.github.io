# CAM: the values of a milling operation's empty fields

The query `cam_operation_auto` gives the values a milling operation takes for its empty fields, before anything is generated; the operation panels show them as their Auto values. They are worked out by the code the toolpath is computed with, so Generate, the toolpath preview and the post cut with them. The design is unchanged.

| Query | Fields | Result |
|---|---|---|
| `cam_operation_auto` | `setup` (id or name), `operation` (the id of the operation edited; a new one when left out), `changes` (the fields of `cam_operation_add`'s `operation`, a new one's with `kind` and `tool`; of `cam_operation_edit` for an edited one) | `values`: `{field: entry}` for the fields that can be worked out now |

```json
{"query": "cam_operation_auto", "setup": 1,
 "changes": {"kind": {"type": "pocket"}, "tool": 1,
             "inputs": [{"kind": "face", "body": "F1.b0", "face": "F2:bottom"}]}}
```

An entry is `{value, source}` in millimetres (work Z for the heights and depths, millimetres per minute for the feeds, rpm for the spindle speed); `source` is `set` for a value the operation sets. The fields and the sources of their empty values:

- `top`: `stock_top`. `clearance`: `safe_height` (the setup's). `retract`: `above_top` with `above` (2 mm over the top), or `clearance` when that is lower. `feed_height` (LK4a): `retract` (the Retract Height's value) when not set.
- `bottom`: `bodies_top` (Facing: the top of the bodies, when it is below the top); `picked_floor`, `stock_cutout` or `legacy_stock_bottom` (Contour); `blind_hole` or `legacy_stock_bottom` (Drill); `picks` (Pocket, Adaptive Clearing, Rest Machining: the depth of the picks); `followed_picks` (a Rest Machining that follows a chosen operation and has no areas of its own: the depth of the chosen operation's, which its toolpath cuts, none while the chosen operation cannot be followed, as Generate then refuses it); `stock_bottom` (the 3-axis operations). A clearing whose regions lie at different depths gives `{min, max, source: "picks_by_region"}` (`followed_picks_by_region` for the chosen operation's areas) and no `value`: each region is cut to its own floor. A saved Contour or Drill without `auto_bottom_from_selection` keeps the stock's bottom (`legacy_stock_bottom`) until `changes` turns it on.
- `step_down`, `stepover`, `helix_radius`: `tool`, with `of` (`diameter`, `flutes`: the flute length, `flat`: the width the tool's end cuts flat) and `share` (Pocket's stepover 0.4 of the flat, Facing's 0.6 of the diameter, 3D Roughing's 0.4 and Raster Finishing's 0.1 of the diameter, the helix radius 0.25 of the diameter).
- `spindle_rpm`, `feed`, `plunge_feed`: `tool` with `of: "cutting"` (the tool's cutting values), or `of: "cutting_data"` with `material` (its row for the setup's stock material); `of: "cutting"` with `missing_material` when the setup has a stock material the tool has no row for.
- `stock_to_leave`: `none` (0) for the operations that leave stock.

A field that cannot be worked out is left out: nothing picked yet, a floor that is not below the top, picks that resolve no Bottom, no tool of that number, a tool without cutting values, a stepover the operation does not use (Adaptive Clearing, Rest Machining, the 3D Roughing with adaptive clearing). Turning setups and live tools on a lathe give no values. Refused only for a setup or operation that is not there, or a new operation without `kind` or `tool`.
