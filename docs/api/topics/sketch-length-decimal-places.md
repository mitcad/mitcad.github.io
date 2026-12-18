# Sketch length decimal places

A design keeps how many decimal places the application's sketch readouts show lengths with, one choice for each length unit (`mm`, `cm`, `m`, `in`, `ft`, and the other units `set_units` reads): switching the design's unit brings back the places chosen for that unit. A unit without a choice of its own shows 4, also in designs saved before. Saved with the design (file field `sketch_length_decimals`, an object of units by their symbols and their places, `{"mm": 5, "in": 6}`, left out when no unit has a choice; a value beyond 12, a key that is no length unit or a value that is no whole number makes the file damaged, said in words). Only texts follow it: values, expressions, the solver, its tolerances and drawing dimensions stay as they are.

| Command | Fields | Result |
|---|---|---|
| `set_units` | `length`; `sketch_length_decimals` (optional): an object of length units and their places, 0 to 12 each | `changed`; one undo step for the unit and the places together: `Change Units to in` when the unit changes, else `Sketch Length Decimal Places`; none when the unit is the design's and every unit already has its places; more than 12 refused (`sketch lengths are shown with 0 to 12 decimal places, not 13`), a key that is no length unit too (`“deg” is not a length unit`); nothing changes then, not the unit either |

The `document` query's `units` answers `sketch_length_decimals` (the places of the design's unit) and `sketch_length_decimals_by_unit` (the places of every length unit by its symbol, 4 for those without a choice). `export_script` writes the choices into the script's `set_units`.
