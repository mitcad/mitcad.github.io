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

`changed`; one undo step for all of it: `Change Units to in` when the unit changes, else `Sketch Length Decimal Places` when only lengths' places change, `Sketch Angle Decimal Places` when only the angles' settings change, `Sketch Decimal Places` otherwise; none when nothing differs. Places beyond 12 are refused (`sketch lengths are shown with 0 to 12 decimal places, not 13`, `sketch angles are shown with 0 to 12 decimal places, not 13`), and a key that is no length unit (`“deg” is not a length unit`): nothing changes then, not the unit either

## Refusals and errors

- Places beyond 12 are refused (`sketch lengths are shown with 0 to 12 decimal places, not 13`, `sketch angles are shown with 0 to 12 decimal places, not 13`), and a key that is no length unit (`“deg” is not a length unit`): nothing changes then, not the unit either

## Also described in

- [Values](../topics/values.md)
- [Values › Fractional inch display and input](../topics/values.md#fractional-inch-display-and-input)
- [New designs in other units](../topics/new-designs-in-other-units.md)
- [Queries](../topics/queries.md)
- [Properties](../topics/properties.md)
- [Sketch-wide behaviour › Sketch length decimal places](../topics/sketch-wide-behaviour.md#sketch-length-decimal-places)
- [Flat Pattern › DXF export](../topics/flat-pattern.md#dxf-export)
- [Import and export › DXF exports › The length unit of DXF files](../topics/import-and-export.md#the-length-unit-of-dxf-files)
- [Import and export › .f3d import with the timeline › An .f3d design's length unit and up direction](../topics/import-and-export.md#an-f3d-designs-length-unit-and-up-direction)
