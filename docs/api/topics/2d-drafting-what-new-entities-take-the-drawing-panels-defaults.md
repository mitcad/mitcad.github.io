# 2D drafting: what new entities take, the drawing panel's defaults

The drawing panel's Model tab shows, with nothing selected, the properties new entities take, each editable. They are the drawing's variables, as the command line's Variable (`setvar`, above) reads and checks them; four join them:

- **`CECOLOR`** (`$CECOLOR`, DXF group 62, a true color also 420): `ByLayer` (a new drawing's), `ByBlock`, a color's name (`Red`, `Color 30`), 1 to 255, `#rrggbb` or `r,g,b`; shown as the Properties section names it.
- **`CELWEIGHT`** (`$CELWEIGHT`, group 370): `ByLayer`, `ByBlock`, `Default` or a standard weight in millimeters (`0.35 mm`), or as the variable keeps it (-1, -2, -3, hundredths of a millimeter).
- **`CETRANSPARENCY`**: `ByLayer`, `ByBlock` or a percent from 0 (opaque) to 90; MitCad's own (a DXF header has no such variable), kept in the design, not written to a DXF file.
- **`CPLOTSTYLE`**: in a drawing of named plot styles `ByLayer`, `ByBlock` or a named plot style (as `drafting_current_plot_style` sets it); `ByColor` in one that plots by color, where it is refused.

A new entity drawn by a command takes the current layer (`CLAYER`), color, line type (`CELTYPE`), line type scale (`CELTSCALE`), line weight, transparency and plot style; a text the current text style (`TEXTSTYLE`) and height (`TEXTSIZE`), a dimension the current dimension style (`DIMSTYLE`).

`drafting_layers` (above) answers them too: **`variables`**, `CLAYER`, `CECOLOR`, `CELTYPE`, `CELTSCALE`, `CELWEIGHT`, `CETRANSPARENCY`, `TEXTSTYLE`, `TEXTSIZE`, `DIMSTYLE` and `CPLOTSTYLE` by name, each value as the Variable command shows it, **`new_rgb`**: the color a new entity is drawn in (`#rrggbb`; by layer, the current layer's), and **`new_color`**: the current color as an entity's `color` is (256 by layer, 0 by block, an index or `"#rrggbb"`).

The panel's Properties header serves the selection with two more parts: `drafting_properties`' **`types`** each have a **`name`** too, the type as Quick Select names it (`{"type": "LINE", "name": "Line", "count": 3}`), which its type filter shows; and the command line's **Select** (`select`, the panel's Select Objects) asks *Select entities* (clicks, windows, `ALL`, `P`, `W`, `C`) and makes them the selection on Enter (`1 entity selected.`, `5 entities selected.`; Enter with nothing picked is refused and the step stays). With a selection there it takes that one at once (noun-verb), so the panel clears the selection (`drafting_select` `clear`) before it starts Select. It makes no undo step.

## `drafting_set_variables`

```json
{"cmd": "drafting_set_variables", "drawing": "D1",
 "variables": {"CECOLOR": "Red", "CELWEIGHT": "0.35 mm", "CETRANSPARENCY": "40"}}
```

- `variables`: each variable by its name without `$`, in any case, with its value typed as the Variable command takes it (any variable it sets, not only those above); at least one. Each is checked as Variable checks it, in the order of their names; one refused (in Variable's words) sets none.
- One undo step, `Set CECOLOR of Drawing1` for one variable, `Set the variables of Drawing1` for more. Answer: `drawing`, `variables` (each set, its value now as shown).
