# Decimals of physical properties

A design keeps how many decimals masses, areas and volumes are shown with: 0 to 6, or none for the automatic texts (designs saved before, and new designs). It is saved with the design (file field `physical_decimals`, left out for the automatic texts), so everyone who opens the design, and its exported drawings, read the same texts.

| Command | Fields | Result |
|---|---|---|
| `set_physical_decimals` | `decimals`: 0 to 6, or `null` (left out) for the automatic texts | `{"decimals"}`; undo step `Physical Properties Precision` (nothing to recompute), none when nothing changes; more than 6 refused (`masses, areas and volumes are shown with 0 to 6 decimals, not 7`) |

| Query | Fields | Result |
|---|---|---|
| `physical_decimals` | none | `{"decimals"}`: the number of decimals, or `null` for the automatic texts |

- **Rounded where the text is made**, in the unit it is shown in, with exactly that many decimals: with 2, 1.23648 kg reads `1.24 kg` and 1.2 kg `1.20 kg`; in grams 1236.48 g reads `1236.48 g`. Values, stored properties and every calculation stay as they are.
- **The `properties` query** (Physical Properties) answers `decimals` when the design has them; the window then shows the mass, volume and area of its summary, its table's rows and a body's details with them (density, principal moments, lengths and points keep theirs).
- **Drawings' title blocks**: `{mass}` (a stored `Mass` number, else the mass of the bodies the drawing shows) and a field naming a property of the drawing's component whose value is a mass, area or volume number (the computed `Volume` and `Area` too) take them, in the design's mass unit or the property's unit. A stored `Mass` is still preferred to the worked-out mass, and one stored as text (a weighed note) is shown as written. An empty field stays empty; the drawing's own Decimals (its dimensions and annotations) is a setting of its own and does not change. Exported drawings draw the sheet's texts.
- **A title block's design parameters**: `{param:Name}` whose parameter is an area or a volume (its unit `mm^2`, `cm^3`, …) takes them, rounded in the parameter's unit: with 2, a volume of 1.23648 cm^3 reads `1.24 cm^3`. Other parameters (lengths, angles, unitless numbers, texts) keep their text, and so do parameters in the sheet's notes and texts.
- **A drawing's parts list**: a column naming a property of a row's component whose value is a mass, area or volume number (its `Mass` column, stored or computed) takes them, as a title block does: a mass of 1.2 kg reads `1.20 kg`; a `Mass` stored as text is reproduced as written. Exported drawings draw the same cells.
- The automatic texts are those of before: Physical Properties' mass with 3 decimals, volumes and areas with at most 3; a title block's mass with at most 6.
- An exported script does not set it (it is listed among what the script does not make).

The window: app/COMMANDS.md.
