# `drafting_units`

Sets a drawing's 2D drafting unit and formats in one undo step: the unit its model space's lengths are in, which the drafting commands and queries take and give (a sheet's paper space stays in millimetres), and how lengths and angles are typed and shown. The values stay as they are. Fields left out keep theirs.

A command of [2D drafting › `drafting_units`](../topics/2d-drafting.md#drafting_units). Run as `{"cmd": "drafting_units", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `angle_base` | number | rad |  | no | The direction of angle 0, radians |
| `angle_clockwise` | boolean |  |  | no | Angles grow clockwise |
| `angle_format` | one of `degrees`, `degrees_minutes_seconds`, `gradians`, `radians`, `surveyor` |  |  | no |  |
| `angle_precision` | integer |  |  | no |  |
| `length_format` | one of `scientific`, `decimal`, `engineering`, `architectural`, `fractional` |  |  | no |  |
| `length_precision` | integer |  |  | no | Decimal places, or the fraction's denominator as a power of 2 |
| `unit` | one of `unitless`, `inches`, `feet`, `miles`, `millimeters`, `centimeters`, `meters`, `kilometers`, `microinches`, `mils`, `yards`, `angstroms`, `nanometers`, `microns`, `decimeters`, `decameters`, `hectometers`, `gigameters`, `astronomical_units`, `light_years`, `parsecs`, `us_survey_feet`, `us_survey_inches`, `us_survey_yards`, `us_survey_miles` |  |  | no | The unit |

## Example

```json
{
  "cmd": "drafting_units",
  "drawing": "D1",
  "length_format": "architectural",
  "length_precision": 4,
  "unit": "inches"
}
```

## Result

drawing, units.

## Refusals and errors

- One undo step, `Change the drafting units of Drawing1`; refused for a unit or format that is none and a precision over 8.

## In the reference

```json
{"cmd": "drafting_units", "drawing": "D1", "unit": "inches",
 "length_format": "architectural", "length_precision": 4}
```

- Sets the fields given of the drawing's unit and formats (above); the values stay as they are. A new unit sets the measurement too (metric for a metric unit or none), whose line type set new line types come from. One undo step, `Change the drafting units of Drawing1`; refused for a unit or format that is none and a precision over 8.
- Answer: `drawing`, `units`.

**The header** is saved with the drawing (the saved form's `header`, version 3: versions 1 and 2 load as millimeter drawings, their `CHAIN` line type named `CENTER`) and read from a DXF file's `HEADER` section: the unit and formats above, `measurement` (`$MEASUREMENT`: `metric` or `imperial`; a file without one follows its unit), `ltscale`, `psltscale`, `msltscale`, `celtscale` (`$LTSCALE`, `$PSLTSCALE`, `$MSLTSCALE`, `$CELTSCALE`), `cannoscale` (`$CANNOSCALE`, `"1:1"`), `pdmode`, `pdsize`, `lwdisplay`; every other variable kept in `others` as the file has it (`{"name": "$ACADVER", "groups": [[1, "AC1027"]]}`), `$HANDSEED` in the seed. Fields at their defaults are left out. A new entity drawn by a command takes `celtscale` as its `linetype_scale`.

**Line types follow the measurement:** a metric (or unitless) drawing's come from the ISO set (millimeters: `CENTER`, `HIDDEN`, `DASHED`, `PHANTOM` and ISO 128's `ACAD_ISO02W100` to `ACAD_ISO15W100`), an imperial one's from the imperial set (inches: `CENTER`, `HIDDEN`, `DASHED`, `PHANTOM`, `DOT`, `DASHDOT`, `DIVIDE`, `BORDER`). A DXF file's own line types are kept as they are.

**Line weights** are the 24 standard ones and the three special values only; a DXF file's other weight is read as the nearest standard one.

## Also described in

- [2D drafting › Measure, inquiry and the clipboard](../topics/2d-drafting.md#measure-inquiry-and-the-clipboard)
- [2D drafting › 2D drafting: the command line's history, Undo and Redo typed, Line Type, Match Properties, Units and variables](../topics/2d-drafting.md#2d-drafting-the-command-lines-history-undo-and-redo-typed-line-type-match-properties-units-and-variables)
