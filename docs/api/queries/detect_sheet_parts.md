# `detect_sheet_parts`

Lists every solid of the design with whether it is a plate that convert_sheet_parts can make a sheet part: plate, uncertain, not_plate with the reason in words, or sheet_part already; with its size, thickness, quantity and material, and which are proposed. Nothing changes.

A query of [Solids that are plates: detect_sheet_parts and convert_sheet_parts](../topics/solids-that-are-plates-detect_sheet_parts-and-convert_sheet_parts.md). Asked as `{"query": "detect_sheet_parts", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "limits": {
    "max_thickness": 50,
    "min_thickness": 1,
    "min_width_ratio": 3
  },
  "query": "detect_sheet_parts"
}
```

## In the reference

The query `detect_sheet_parts` lists every solid of the design and says which are plates; it changes nothing. The command `convert_sheet_parts` makes sheet parts of the given ones, one Convert to Sheet Metal step for each in its own component, all in one undo step.

```json
{"query": "detect_sheet_parts", "limits": {"min_thickness": 1, "max_thickness": 50, "min_width_ratio": 3}}
{"cmd": "convert_sheet_parts", "bodies": ["F3.b0", "F4.b0"]}
```

A solid is a plate when its largest flat face has flat parallel faces opposite, all at one distance, that together are as large, when the face's area times that distance is its volume with the center of mass halfway, when that distance is within `min_thickness` (1 mm) and `max_thickness` (50 mm), and when its shorter side is at least `min_width_ratio` (3) thicknesses. Holes and openings straight through are allowed; a groove, a pocket, a step or a bevel makes it no plate.

Each row has `body`, `name`, `component`, `component_name`, `quantity` (how many the design places), `material`, `state` (`plate`, `uncertain`, `not_plate` with a `reason`, or `sheet_part` for one that is a sheet part already), `convertible`, `proposed` (a certain plate, not imported), `imported`, `thickness`, `width` and `height` (the plate's sides) and `locked`, why a plate cannot be converted here (it is a linked design's). `to_convert` counts the proposed ones.

A converted body keeps its uid, name and place. It gets its component's Sheet Rules of the same thickness, or new ones; a thickness made with a parameter gives rules that follow the parameter. A repeated component is converted once. The answer lists `converted` (`body`, `name`, `feature`, `rules`), `failed` (`body`, `name`, `reason`; the others are converted all the same), `already` (`body`, `name`) and the new `rules`.
