# `convert_sheet_parts`

Convert Solids to Sheet Parts: a Convert to Sheet Metal step for each given solid that is a plate, in its own component, with that component's Sheet Rules of the same thickness or new ones that follow the parameter its thickness was made with. A body keeps its id, name and place; a repeated component is converted once. A body that cannot be converted stays as it was and is listed; sheet parts are left alone. One undo step. The query detect_sheet_parts lists the solids.

A command of [Solids that are plates: detect_sheet_parts and convert_sheet_parts](../topics/solids-that-are-plates-detect_sheet_parts-and-convert_sheet_parts.md). Run as `{"cmd": "convert_sheet_parts", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` | array of string |  |  | yes | The solids to convert, by uid (F3.b0) |
| `limits` | object |  |  | no | What counts as a plate, as the query detect_sheet_parts takes it |

## Example

```json
{
  "bodies": [
    "F3.b0",
    "F4.b0"
  ],
  "cmd": "convert_sheet_parts"
}
```

## Result

converted (body, name, feature, rules), failed (body, name, reason), already, rules.

## In the reference

The query `detect_sheet_parts` lists every solid of the design and says which are plates; it changes nothing. The command `convert_sheet_parts` makes sheet parts of the given ones, one Convert to Sheet Metal step for each in its own component, all in one undo step.

```json
{"query": "detect_sheet_parts", "limits": {"min_thickness": 1, "max_thickness": 50, "min_width_ratio": 3}}
{"cmd": "convert_sheet_parts", "bodies": ["F3.b0", "F4.b0"]}
```

A solid is a plate when its largest flat face has flat parallel faces opposite, all at one distance, that together are as large, when the face's area times that distance is its volume with the center of mass halfway, when that distance is within `min_thickness` (1 mm) and `max_thickness` (50 mm), and when its shorter side is at least `min_width_ratio` (3) thicknesses. Holes and openings straight through are allowed; a groove, a pocket, a step or a bevel makes it no plate.

Each row has `body`, `name`, `component`, `component_name`, `quantity` (how many the design places), `material`, `state` (`plate`, `uncertain`, `not_plate` with a `reason`, or `sheet_part` for one that is a sheet part already), `convertible`, `proposed` (a certain plate, not imported), `imported`, `thickness`, `width` and `height` (the plate's sides) and `locked`, why a plate cannot be converted here (it is a linked design's). `to_convert` counts the proposed ones.

A converted body keeps its uid, name and place. It gets its component's Sheet Rules of the same thickness, or new ones; a thickness made with a parameter gives rules that follow the parameter. A repeated component is converted once. The answer lists `converted` (`body`, `name`, `feature`, `rules`), `failed` (`body`, `name`, `reason`; the others are converted all the same), `already` (`body`, `name`) and the new `rules`.
