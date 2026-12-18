# Panels in the cut list and wood grain

The cut list lists BUILD panels as they are cut (steps 4 and 5): `build_cut_list` answers `sheets`, one row per group of identical panels, and `sheet_totals`; the panels are no longer among `other` (the parts list still lists them). The woods and wood-based panels themselves (species, plywood, MDF, their densities and looks) are the material library's.

| Field of a `sheets` row | Value |
|---|---|
| `source`, `designation`, `supplier`, `part_number`, `config` | as a cut row's |
| `width`, `height`, `thickness` | mm: the panel's box along its design's x, y and z, so its size as cut, the parts in its joints included (a panel grown into a dado or with a tongue, [Panel joints](../topics/panel-joints.md)) |
| `grain` | `width` or `height`: which way the grain runs; the part's own (`build_edit`'s `grain`), else along its longer side (its width on a tie) |
| `grain_set` | whether the grain is the part's own |
| `material` | `{species, product}` of its source's material |
| `machining` | its joinery as the cut rows' machining: `{kind, size, with, depth}` of the dados, rabbets and grooves cut into it and a tongue's shoulders (`tongue`) |
| `quantity`, `components` | as a cut row's |
| `area` | m², width × height over the quantity |
| `volume` | m³, width × height × thickness over the quantity |
| `board_feet` | the volume in board feet (144 cubic inches each, 423.776 per m³) |
| `mass` | each, kg: the material's density × its volume; null without a density |

Panels go in one row when their source, row, size, thickness, grain, material and joinery are the same (sizes within a micrometre). `sheet_totals` is `{area, volume, board_feet, mass}` over all rows (mass over the rows with a density).

**Grain.** `build_edit` takes `grain` for a panel: `"width"` (along its design's x) or `"height"` (y), kept in its component's BUILD record; `null` (or an empty text) takes it back to along its longer side. Another direction is refused ("the grain runs along the panel's width or height"), and so is a part that is no panel ("only a panel has a grain to set"). `build_parts` gives each part `grain`: `{along, set}` for a panel, null for other parts. A timber member's grain runs along its length.

The application's Cut List shows the rows in a table of their own, **Panels** (Quantity, Panel, Width, Height, Thickness, Grain, Material, Joinery, Area, Volume, Board Feet, Mass Each), copied and saved with the other tables.
