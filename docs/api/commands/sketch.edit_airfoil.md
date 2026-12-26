# `sketch.edit_airfoil`

Edit Airfoil: changes the values given, the others stay. Each value keeps its parameter with its name and what uses it, and every curve and point its id, so constraints, dimensions, profiles and features that use them stay. Only a trailing edge that becomes sharp loses its line and the lower surface's own end, with the constraints and dimensions on them. An airfoil file's text in profile replaces the section alone: the trailing edge and the placement keep their parameters. A designation or a profile type of another family changes the family: values both have keep their parameters and formulas, and the others take the family's first ones. Refused as sketch.airfoil refuses, the airfoil unchanged.

A command of [Airfoils in a sketch](../topics/airfoils-in-a-sketch.md). Run as `{"cmd": "sketch.edit_airfoil", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `airfoil` | string |  |  | yes | The airfoil (k<n>, the sketch query's airfoils) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `chord` | number or string | mm or rad |  | no | The chord length (100 mm for a new airfoil): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `designation` | string |  |  | no | A NACA code with its leading zeros, letter and hyphen: 2412, 0012, 23012, 23112 (reflexed), 0012-64, 63-212, 65-415 a=0.5, 63A210; sets the profile's family and values |
| `incidence_angle` | number or string | mm or rad |  | no | The incidence about the pivot (0); a positive one raises the leading edge: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `pivot_ratio` | number or string |  |  | no | The point of the chord that lies at x and y and that the incidence turns about: 0 (the default) the leading edge, 0.25 the quarter chord, 1 the trailing edge: a share of the chord (0.12, "12 %"), a parameter's name or an expression |
| `profile` | object |  |  | no | The profile's values, shares of the chord: 0.12, "12 %", a parameter's name or an expression. An edit takes only those that change |
| `replace_formulas` | boolean |  | `false` | no | The designation's numbers, or with another profile type alone the numbers the formulas give now, in place of formulas; without it they stay and the result's kept names those of another value |
| `trailing_edge` | object |  |  | no | standard (the default): as the profile's definition gives it, closed by a line; sharp: the surfaces meet in a point; custom: thickness, whatever the chord is |
| `x` | number or string | mm or rad |  | no | The pivot's x in the sketch (0): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `y` | number or string | mm or rad |  | no | The pivot's y in the sketch (0): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "airfoil": "k7",
  "cmd": "sketch.edit_airfoil",
  "designation": "NACA 0015",
  "sketch": "F1"
}
```

```json
{
  "airfoil": "k7",
  "chord": 400,
  "cmd": "sketch.edit_airfoil",
  "sketch": "F1",
  "trailing_edge": {
    "thickness": 1,
    "type": "custom"
  }
}
```

```json
{
  "airfoil": "k7",
  "cmd": "sketch.edit_airfoil",
  "profile": {
    "series": "64",
    "type": "naca_six_series"
  },
  "sketch": "F1"
}
```

## Result

the editing commands' fields, airfoil and file (as sketch.airfoil's), kept (formulas a designation left: field, formula, value, text, preset, preset_text), dropped (formulas of values that the new family or a file does not have, also with replace_formulas: field, formula).

`airfoil` as above; `kept`: the formulas the designation left although they give another value, `dropped`: the formulas of values that the new family, or an airfoil file, does not have, also with `replace_formulas`; both as `airfoil_profile` lists them and left out when there are none

## Refusals and errors

- Refused as sketch.airfoil refuses, the airfoil unchanged.

## In the reference

```json
{"cmd": "sketch.airfoil", "sketch": "F1", "designation": "NACA 2412", "chord": "Chord = 300 mm",
 "profile": {"thickness_ratio": "Thickness = 12 %"}, "incidence_angle": "3 deg", "pivot_ratio": "25 %"}
{"cmd": "sketch.edit_airfoil", "sketch": "F1", "airfoil": "k1", "chord": 400,
 "trailing_edge": {"type": "sharp"}}
{"cmd": "sketch.edit_airfoil", "sketch": "F1", "airfoil": "k1",
 "profile": {"type": "naca_six_a_series", "series": "64A", "design_lift_coefficient": "Lift = 0.2"}}
```

## Also described in

- [Sketch commands › Sketch blocks](../topics/sketch-commands.md#sketch-blocks)
- [Airfoils in a sketch](../topics/airfoils-in-a-sketch.md)
- [Airfoils in a sketch › An airfoil from a file](../topics/airfoils-in-a-sketch.md#an-airfoil-from-a-file)
