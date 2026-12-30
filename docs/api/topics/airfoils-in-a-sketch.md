# Airfoils in a sketch

An airfoil is drawn from its values and kept as one object of the sketch. Its definition, ranges and tolerance are the shared model's (airfoils.md); `sketch.import_points`, which draws an airfoil file once, is separate.

| Command | Fields | Result |
|---|---|---|
| `sketch.airfoil` | `sketch`; `designation` (`NACA 2412`, `0012`, `23012`, `63-212`), `profile` (`type` and the type's values) or both (the designation first, then the values given); `trailing_edge` (`{"type": "standard"}`, the default, `{"type": "sharp"}` or `{"type": "custom", "thickness": 1}`); `chord` (default 100 mm), `incidence_angle` (0), `pivot_ratio` (0: the leading edge), `x`, `y` (0: where the pivot lies) | `made`: the curves; `airfoil`: `id` (`k<n>`) and by name `upper`, `lower`, `trailing_edge` (null when sharp), `chord`, `leading_edge`, `upper_end`, `lower_end`, `chord_end`, `pivot`, `quarter_chord`, `deviation` (mm); `parameters`: those made |
| `sketch.edit_airfoil` | `sketch`, `airfoil` (`k<n>`); any of the fields above, `profile` with only the values that change, or with another `type` for [another family](../topics/airfoils-in-a-sketch.md#an-airfoils-profile-values); `replace_formulas` (default false: the designation's numbers, or with another `type` alone the numbers they give now, in place of formulas) | `airfoil` as above; `kept`: the formulas the designation left although they give another value, `dropped`: the formulas of values that the new family, or an airfoil file, does not have, also with `replace_formulas`; both as `airfoil_profile` lists them and left out when there are none |

`profile` also takes [an airfoil file's text](../topics/airfoils-in-a-sketch.md#an-airfoil-from-a-file); the result then has `file`.

```json
{"cmd": "sketch.airfoil", "sketch": "F1", "designation": "NACA 2412", "chord": "Chord = 300 mm",
 "profile": {"thickness_ratio": "Thickness = 12 %"}, "incidence_angle": "3 deg", "pivot_ratio": "25 %"}
{"cmd": "sketch.edit_airfoil", "sketch": "F1", "airfoil": "k1", "chord": 400,
 "trailing_edge": {"type": "sharp"}}
{"cmd": "sketch.edit_airfoil", "sketch": "F1", "airfoil": "k1",
 "profile": {"type": "naca_six_a_series", "series": "64A", "design_lift_coefficient": "Lift = 0.2"}}
```

- **Every value is a parameter** of the sketch, a number too, and takes what any value takes: a name (`Chord = 300 mm`), an expression, another parameter. With `Chord` and `Thickness` above, a dimension of `Chord * Thickness` elsewhere is 36 mm, and 48 mm at a chord of 400 mm.
- **It follows its values** before every solve, also when a parameter changes outside the sketch. Its points are fixed there; other geometry may be constrained and dimensioned to its curves, their ends and its reference points, not to the control points inside the surfaces, which come and go with the shape.
- **Its ids stay** whatever the values and the family are, and with them the profile and the faces made from it. A trailing edge that becomes sharp loses its line and the lower surface's own end point (`lower_end` is then `upper_end`); one that no longer is gets new ones.
- **It bounds one closed region**: the two surfaces and the trailing edge's line. The chord is a construction line, the pivot and the quarter chord are construction points (a hole on every point of the sketch leaves them out).
- **It is one object**: a trim, a fillet, a move, Fix, Construction, a mirror, a pattern or a [sketch block](../topics/sketch-commands.md#sketch-blocks) of its geometry is refused in words (an offset, a projection and a copy are not); deleting one of its curves, or its own id (`k<n>`), deletes it whole; `sketch.convert_projected` with one of its curves makes it ordinary geometry and answers its id in `airfoils`.
- **Values with no valid section** are refused in words and nothing changes. When a parameter changed elsewhere leads to them, the sketch fails with that reason and the definition stays.
- **`sketch` query**: `airfoils`, each with the ids above, `section` (the definition, each value its parameter's name), `values` (the same in mm, radians and shares), `parameters` (by field: `parameter`, `value`, `expression`) and `designation` (null for a profile that is no code's). The inner control points are marked `fitted`.

## An airfoil's profile values

| Query | Fields | Result |
|---|---|---|
| `airfoil_profile` | `profile` (optional: the inputs as they are now, `type` and the type's values, as the airfoil commands take them), `family` (optional: a `type` of the table below to change them to, or `file`), `designation` (optional: `NACA 2412` or `2412`, set into them), `replace_formulas` (default false: the designation's numbers, or with `family` alone the numbers they give now, in place of formulas), `owner` (optional: the feature whose own parameters the inputs name); or `file` alone: the text of [an airfoil file](../topics/airfoils-in-a-sketch.md#an-airfoil-from-a-file) | `profile` (the inputs to send), `texts` (each value as a field shows it, a ratio in percent), `values` (what each gives now, `null` when it cannot be read), `designation` (of exactly these values, `null` for a custom profile), `kept` (the formulas a designation left although they give another value: `field`, `formula`, `value`, `text`, `preset`, `preset_text`), `dropped` (the formulas of values that the answer's family does not have: `field`, `formula`), `file` (of a file's section: `name`, `points`, `deviation`, and for a `file` read now `layout` and `warnings`). A designation that is none, a file that is no airfoil, and no field given, are refused in words |

```json
{"query": "airfoil_profile", "designation": "2412",
 "profile": {"type": "naca_four_digit", "camber_ratio": "0 %", "camber_position_ratio": "0 %",
             "thickness_ratio": "Thick / 2"}}
{"query": "airfoil_profile", "family": "naca_five_digit",
 "profile": {"type": "naca_four_digit", "camber_ratio": "Bend", "camber_position_ratio": "40 %",
             "thickness_ratio": "Thick / 2"}}
```

- **Nothing changes**: the answer's `profile` goes into a command of its own. A designation is a preset, never stored: it sets the plain numbers and keeps the formulas, whose values may make the profile a custom one.
- **A family** is the profile's `type`. Values with one name mean the same in every family, and those that end in `_ratio` are shares of the chord ([Ratios in percent](../topics/ratios-in-percent.md)):

| `type` | Codes | Values |
|---|---|---|
| `naca_four_digit` | `2412`, `0012` | `camber_ratio` (the greatest height of the mean line, 0 to 0.5), `camber_position_ratio` (where it is, 0.01 to 0.99), `thickness_ratio` (0.001 to 1) |
| `naca_five_digit` | `23012`, reflexed `23112` | `design_lift_coefficient` (0 to 2), `camber_position_ratio` (0.05 to 0.25, reflexed 0.1 to 0.25), `reflexed` (true or false, left out when false), `thickness_ratio` |
| `naca_four_digit_modified` | `0012-64`, `2409-34` | those of `naca_four_digit`, `leading_edge_index` (0.1 to 10; 6 is the four-digit profile's), `thickness_position_ratio` (0.2 to 0.6) |
| `naca_six_series` | `63-212`, `65-415 a=0.5` | `series` (`"63"`, `"64"`, `"65"`, `"66"`), `design_lift_coefficient`, `uniform_load_ratio` (0 to 0.99, or 1), `thickness_ratio` (0.01 to 0.3) |
| `naca_six_a_series` | `63A210` | `series` (`"63A"`, `"64A"`, `"65A"`), `design_lift_coefficient`, `thickness_ratio` (0.01 to 0.3) |

`series` and `reflexed` are choices, not parameters.

- **A designation** is read with its leading zeros, hyphen and letter; `NACA`, spaces and capitals do not matter. Codes whose shape is another family's or not one shape (`23012-64`, `65,3-218`, `0012-93`) are refused with the reason (what a designation means).
- **Another family**, by `family` or by a designation of one, keeps the inputs that both have, numbers and formulas; the others take the values of the family's first profile, and so does a number out of the family's range. A formula with no place in the family is in `dropped`: read it before sending the answer's `profile`. The 6-series and the 6A-series keep their thickness form (`64` and `64A`). An airfoil file has a place for no formula: with the family `file` the inputs come back as they are and `dropped` has all of them, before a file is read.

The definition, the formulas, the tolerance and the ranges are in airfoils.md.

## An airfoil from a file

The section of a Selig or Lednicer coordinate file as an airfoil's profile, in a sketch, at a [wing's](../topics/wing-a-solid-panel-from-two-airfoils.md) root and tip and at a [propeller's](../topics/propeller-a-hub-and-equal-blades.md) stations. A command gives the file's text, never a path; the design keeps the fitted section, so a recompute and a reopened design need no file.

```json
{"cmd": "sketch.airfoil", "sketch": "F1", "chord": "Chord = 300 mm",
 "profile": {"type": "file", "text": "ROOT SECTION\n1.0000 0.0010\n0.7500 0.0540\n…"}}
{"cmd": "sketch.edit_airfoil", "sketch": "F1", "airfoil": "k1",
 "profile": {"text": "…another file's lines…"}}
{"query": "airfoil_profile", "file": "…the file's lines…"}
```

| Field of the profile | Meaning |
|---|---|
| `type` | `file`; may be left out beside `text` in the sketch's commands |
| `text` | the file's lines, each with x and y, x from 0 to 1 |
| `name` | what to call it; left out: the file's first line when that is no point |

- **What the file says** is in the `file` of the sketch commands' results and of `airfoil_profile`: `name`, `points` (how many), `deviation` (the largest distance of a point from its curve, a share of the chord), `layout` (`selig` or `lednicer`) and `warnings` (lines skipped, further columns ignored). `add_feature` and `edit_feature` with a wing do not answer it: ask `airfoil_profile` first and send its `profile`.
- **Stored** it is `{"type": "file", "name", "points", "deviation", "upper", "lower"}` with the curves' control points; the `feature` query and the `sketch` query's `airfoils[].section` give it so, and a wing's definition is sent back with it unchanged. `airfoils[].values` leaves the curves out.
- **No values of its own**, and no designation is read from the file's name or shape. The chord, the incidence, the pivot, the place and a custom trailing edge are parameters as for any profile: a dimension of `Chord * 0.25` is 75 mm at a chord of 300 mm and 100 mm at 400 mm.
- **Replacing** the source by an edit keeps those parameters, their names and what uses them, and every curve's id. A file that is refused leaves the design as it was; the refusal says what is wrong with it (the layout, a section that crosses itself, points no smooth curve follows).
- **At a wing's ends** a file goes with a generated profile or another file. With the `standard` trailing edge each end keeps its own: a file whose surfaces meet in a point and a NACA profile, which has a finite edge, are refused together; `sharp` or `custom` gives both the same. A file whose ends are nearly together is refused as a trailing edge that is too thin; `sharp` closes it.

The reading, the fit and its tolerances are in airfoils.md. `sketch.import_points` draws a file once, as ordinary geometry.
