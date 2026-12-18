# Panels in the cut list and wood grain

The cut list lists BUILD panels as they are cut: `build_cut_list` answers `sheets`, one row per group of identical panels, and `sheet_totals`; the panels are not among `other` (the parts list lists them). The woods and wood-based panels themselves (species, plywood, MDF, their densities and looks) are the material library's.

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

## A panel's grain in the view and edge banding

**A panel's grain in the view.** The `bodies` query gives a body of a BUILD panel whose grain is set (`build_edit`'s `grain`) `grain`: the way the grain runs as a unit vector in the body's coordinates, its design's x `[1, 0, 0]` for `width`, y `[0, 1, 0]` for `height`. Other bodies, and a panel whose grain runs along its longer side, have none, unless the body has a grain direction of its own, which comes first ([A body's grain direction](../topics/a-bodys-grain-direction.md)). Textures laid along the grain (`projection` `grain`, [Built-in wood and panel textures](../topics/appearances.md#built-in-wood-and-panel-textures)) follow it by a seventh rule: on a face of such a body, u and v come from the six rules, then where the body's direction seen in the plane of u and v keeps at least 0.5 of its length (`GRAIN_ALONG`: within 60° of the plane), u is that direction seen in the plane and v = (u × v) × u, so the face is not mirrored. The faces across it (a panel's end grain) keep u and v. A panel's big faces and the edges along the grain then show it the way it is set, whatever their longest side. The application follows the rule exactly in the shaded view, the rendered view, Render Image, `mitcad-cli render` and the web page's glTF; the USDZ export reads `body_grain` itself.

**Edge banding.** `build_edit` takes `edge_banding` for a panel:

```json
{"cmd": "build_edit", "component": "C5",
 "edge_banding": {"edges": ["width_2", "height_1", "height_2"], "thickness": 2}}
```

| Field | Value |
|---|---|
| `edges` | the banded edges: `width_1` and `width_2` along the panel's width (its design's x) at its lower and upper y, `height_1` and `height_2` along its height (y) at its lower and upper x; kept each once in this order |
| `thickness` | the band's thickness, mm, more than 0 and at most 10; 1 when left out |

`null`, or no edges, takes the banding off. Refused in words, nothing changed: an edge a panel does not have ("an edge band goes on the panel's edges along its width or its height"), a thickness out of range ("an edge band is more than 0 and at most 10 mm thick"), a part that is no panel ("only a panel has edge banding"). `build_parts` gives each part `edge_banding` (`{edges, thickness}`, null without).

The panel as placed is its finished size, the bands included. The cut list's `sheets` rows add:

| Field | Value |
|---|---|
| `edge_banding` | `{edges, thickness}`, null without |
| `cut_width`, `cut_height` | mm: the size to cut before banding, its width less the thickness for each banded edge along its height and its height less it for each along its width; its width and height without banding |
| `banding_length` | mm: the bands' length over the quantity, its width for each edge along its width and its height for each along its height |

Panels with different banding go in different rows. `sheet_totals` adds `banding_length` over all rows. A `rough` size (`allowance`) starts from `cut_width` and `cut_height`.

Code: `EdgeBandingInput`, `edge_banding_of`, `SheetRow`, `build_cut_list` and `build_parts`, the MCP schema. The application's side: app/COMMANDS.md, "A panel's grain in the view, its Grain and Edge Banding".
