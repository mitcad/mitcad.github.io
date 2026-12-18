# `set_units`

Sets the design's length unit and, optionally, the decimal places sketch lengths are shown with in each length unit (4 for a unit without a choice of its own), whether decimal lengths drop trailing zeros, and the places and trailing zeros of sketch angles (only the displayed texts change, never values). One undo step.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "set_units", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `length` | string | mm |  | yes | A length unit: mm, cm, m, in, ft |
| `sketch_angle_decimals` | integer | ° |  | no | Decimal places of sketch angles in degrees (4 by default) |
| `sketch_angle_trim` | boolean |  |  | no | Sketch angles without trailing zeros |
| `sketch_length_decimals` | object | mm |  | no | Decimal places by length unit, e.g. {"mm": 4, "in": 5} |
| `sketch_length_trim` | boolean |  |  | no | Decimal sketch lengths without trailing zeros (12.5 instead of 12.5000, 25 for a whole value), one choice for every length unit |

## Example

```json
{
  "cmd": "set_units",
  "length": "mm"
}
```

```json
{
  "cmd": "set_units",
  "length": "in",
  "sketch_length_decimals": {
    "in": 5
  }
}
```

## Result

changed (the parameters whose values changed).

`changed`

`changed`; one undo step for the unit and the places together: `Change Units to in` when the unit changes, else `Sketch Length Decimal Places`; none when the unit is the design's and every unit already has its places; more than 12 refused (`sketch lengths are shown with 0 to 12 decimal places, not 13`), a key that is no length unit too (`“deg” is not a length unit`); nothing changes then, not the unit either

`changed`; one undo step for all of it: `Change Units to in` when the unit changes, else `Sketch Length Decimal Places` when only lengths' places change, `Sketch Angle Decimal Places` when only the angles' settings change, `Sketch Decimal Places` otherwise; none when nothing differs; angles' places beyond 12 refused (`sketch angles are shown with 0 to 12 decimal places, not 13`), changing nothing

## Refusals and errors

- `changed`; one undo step for the unit and the places together: `Change Units to in` when the unit changes, else `Sketch Length Decimal Places`; none when the unit is the design's and every unit already has its places; more than 12 refused (`sketch lengths are shown with 0 to 12 decimal places, not 13`), a key that is no length unit too (`“deg” is not a length unit`); nothing changes then, not the unit either
- `changed`; one undo step for all of it: `Change Units to in` when the unit changes, else `Sketch Length Decimal Places` when only lengths' places change, `Sketch Angle Decimal Places` when only the angles' settings change, `Sketch Decimal Places` otherwise; none when nothing differs; angles' places beyond 12 refused (`sketch angles are shown with 0 to 12 decimal places, not 13`), changing nothing

## In the reference

A design keeps how many decimal places the application's sketch readouts show lengths with, one choice for each length unit (`mm`, `cm`, `m`, `in`, `ft`, and the other units `set_units` reads): switching the design's unit brings back the places chosen for that unit. A unit without a choice of its own shows 4, also in designs saved before. Saved with the design (file field `sketch_length_decimals`, an object of units by their symbols and their places, `{"mm": 5, "in": 6}`, left out when no unit has a choice; a value beyond 12, a key that is no length unit or a value that is no whole number makes the file damaged, said in words). Only texts follow it: values, expressions, the solver, its tolerances and drawing dimensions stay as they are.

The `document` query's `units` answers `sketch_length_decimals` (the places of the design's unit) and `sketch_length_decimals_by_unit` (the places of every length unit by its symbol, 4 for those without a choice). `export_script` writes the choices into the script's `set_units`.

The `document` query's `units` answers `sketch_length_trim`, `sketch_angle_decimals` and `sketch_angle_trim` too. `export_script` writes the values that are not as before into the script's `set_units`.

## Also described in

- [Values](../topics/values.md)
- [Import and export › The length unit of DXF exports](../topics/import-and-export.md#the-length-unit-of-dxf-exports)
- [Import and export › .f3d import with the timeline › The design's length unit and up direction](../topics/import-and-export.md#the-designs-length-unit-and-up-direction)
- [Fractional inch display and input](../topics/fractional-inch-display-and-input.md)
- [Sketch length decimal places](../topics/sketch-length-decimal-places.md)
- [New-design sketch display: lengths and angles](../topics/new-design-sketch-display-lengths-and-angles.md)
- [Sheet-metal command UI and Flat Pattern DXF › DXF export](../topics/sheet-metal-command-ui-and-flat-pattern-dxf.md#dxf-export)
- [Properties](../topics/properties.md)
- [New designs in other units](../topics/new-designs-in-other-units.md)
