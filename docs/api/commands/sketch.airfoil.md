# `sketch.airfoil`

Airfoil: a NACA airfoil section (four-digit, five-digit, modified four-digit, 6-series or 6A-series), or the section of an airfoil file given by its text (profile {type: file, text}), drawn from its values and kept as one object of the sketch. Give designation (NACA 2412, 23012, 0012-64, 63-212, 63A210) or profile, or both (profile's values win). Every value becomes a parameter of the sketch, a number too: it can be renamed, take an expression and be used by one elsewhere. The curves follow the values before every solve and keep their ids: upper and lower surface (splines from the leading edge), the trailing edge's line (none when sharp), the chord (construction), the pivot and the quarter chord (points). They close one region. Refused in words, nothing made: a code or value out of range, an unknown parameter, a wrong unit, a cycle, a section that crosses itself.

A command of [Airfoils in a sketch](../topics/airfoils-in-a-sketch.md). Run as `{"cmd": "sketch.airfoil", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `chord` | number or string | mm or rad |  | no | The chord length (100 mm for a new airfoil): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `designation` | string |  |  | no | A NACA code with its leading zeros, letter and hyphen: 2412, 0012, 23012, 23112 (reflexed), 0012-64, 63-212, 65-415 a=0.5, 63A210; sets the profile's family and values |
| `incidence_angle` | number or string | mm or rad |  | no | The incidence about the pivot (0); a positive one raises the leading edge: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `pivot_ratio` | number or string |  |  | no | The point of the chord that lies at x and y and that the incidence turns about: 0 (the default) the leading edge, 0.25 the quarter chord, 1 the trailing edge: a share of the chord (0.12, "12 %"), a parameter's name or an expression |
| `profile` | object |  |  | no | The profile's values, shares of the chord: 0.12, "12 %", a parameter's name or an expression. An edit takes only those that change |
| `trailing_edge` | object |  |  | no | standard (the default): as the profile's definition gives it, closed by a line; sharp: the surfaces meet in a point; custom: thickness, whatever the chord is |
| `x` | number or string | mm or rad |  | no | The pivot's x in the sketch (0): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `y` | number or string | mm or rad |  | no | The pivot's y in the sketch (0): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "chord": 300,
  "cmd": "sketch.airfoil",
  "designation": "NACA 2412",
  "sketch": "F1"
}
```

```json
{
  "chord": "Chord = 300 mm",
  "cmd": "sketch.airfoil",
  "designation": "0012",
  "incidence_angle": "3 deg",
  "pivot_ratio": "25 %",
  "profile": {
    "thickness_ratio": "Thickness = 12 %"
  },
  "sketch": "F1",
  "trailing_edge": {
    "type": "sharp"
  }
}
```

```json
{
  "chord": 300,
  "cmd": "sketch.airfoil",
  "designation": "NACA 63A210",
  "profile": {
    "design_lift_coefficient": "Lift = 0.25"
  },
  "sketch": "F1"
}
```

## Result

the editing commands' fields, made (the curves), airfoil {id (k<n>), upper, lower, trailing_edge, chord, leading_edge, upper_end, lower_end, chord_end, pivot, quarter_chord, deviation (mm)}, and for a file's text file {name, points, deviation (a share of the chord), layout, warnings}. Insert Points (sketch.import_points) draws an airfoil file once, as ordinary geometry.

`made`: the curves; `airfoil`: `id` (`k<n>`) and by name `upper`, `lower`, `trailing_edge` (null when sharp), `chord`, `leading_edge`, `upper_end`, `lower_end`, `chord_end`, `pivot`, `quarter_chord`, `deviation` (mm); `parameters`: those made

## Refusals and errors

- Refused in words, nothing made: a code or value out of range, an unknown parameter, a wrong unit, a cycle, a section that crosses itself.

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

- [Airfoils in a sketch](../topics/airfoils-in-a-sketch.md)
- [Airfoils in a sketch › An airfoil from a file](../topics/airfoils-in-a-sketch.md#an-airfoil-from-a-file)
