# `drafting_set_properties`

Sets properties of entities of a drawing's model space, or with sheet of that sheet's paper space (the Properties palette), in one undo step: their layer, color, line type, line weight, line type scale, transparency and, in a drawing of named plot styles, plot style, and with entities of one kind their own rows (as drafting_properties lists them, typed in the drawing's units). The entities are handles, or with selected the space's selection. Entities on a locked layer are refused.

A command of [2D drafting › Layers, line types and the Properties palette › `drafting_set_properties`](../topics/2d-drafting.md#drafting_set_properties). Run as `{"cmd": "drafting_set_properties", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `color` | integer or string |  |  | no | A color: 1 to 255 (the standard index colors), "#rrggbb" (a true color); for an entity also 256 (by layer) or 0 (by block) |
| `geometry` | object |  |  | no | The rows of entities of one kind by key (start, end, length, center, radius, diameter, start_angle, end_angle, at, height, rotation, text, width, ...), each as typed: lengths in the drawing's unit, points x,y |
| `handles` | array of string |  |  | no | Entities' handles (hexadecimal digits) |
| `layer` | string |  |  | no | A layer, by name (any case) or handle |
| `linetype` | string |  |  | no | ByLayer, ByBlock, or a line type the drawing has loaded, by name or handle |
| `linetype_scale` | number |  |  | no |  |
| `lineweight` | integer |  |  | no | A line weight in hundredths of a millimeter, one of 0, 5, 9, 13, 15, 18, 20, 25, 30, 35, 40, 50, 53, 60, 70, 80, 90, 100, 106, 120, 140, 158, 200, 211; -3 the default; for an entity also -1 (by layer) or -2 (by block) |
| `plot_style` | string |  |  | no | ByLayer, ByBlock or a named plot style of the drawing's table, in a drawing of named plot styles |
| `selected` | boolean |  |  | no | the space's selection instead of handles |
| `sheet` | integer |  |  | no | A sheet (from 0): the entities of its paper space; left out, of the drawing's model space |
| `transparency` | one of `by_layer`, `by_block` or object |  |  | no | by_layer, by_block or {alpha: 0 to 255} |

## Example

```json
{
  "cmd": "drafting_set_properties",
  "drawing": "D1",
  "handles": [
    "2A",
    "2B"
  ],
  "layer": "Walls",
  "linetype": "DASHED"
}
```

```json
{
  "cmd": "drafting_set_properties",
  "drawing": "D1",
  "geometry": {
    "radius": "12.5"
  },
  "handles": [
    "2C"
  ]
}
```

## Result

handles (at most 1000), count.

## Refusals and errors

- Refused for an entity on a locked layer.
- Entities on a locked layer are refused.

## In the reference

```json
{"cmd": "drafting_set_properties", "drawing": "D1", "handles": ["2A", "2B"],
 "layer": "Walls", "color": 256, "linetype": "DASHED", "lineweight": -1,
 "linetype_scale": 0.5, "transparency": "by_layer"}
{"cmd": "drafting_set_properties", "drawing": "D1", "handles": ["2C"],
 "geometry": {"diameter": "25", "center": "10,20"}}
```

- The Properties palette's change of a selection (of `sheet`'s paper space, else the model space): `layer`, `color` (256 by layer, 0 by block, an index or `"#rrggbb"`), `linetype` (`ByLayer`, `ByBlock` or a loaded one), `lineweight` (-1 by layer, -2 by block, -3 the default or a standard weight), `linetype_scale`, `transparency` (`"by_layer"`, `"by_block"` or `{"alpha": 0…255}`); fields left out stay.
- `geometry` (entities of one type): their own values by key, each typed as the command line reads it (lengths in the drawing's unit, angles in its format, points `x,y`); the keys are those `drafting_properties` marks `editable` (every type's rows, the selection instead of `handles` and `plot_style`: "The Properties palette by entity kind" below).
- Refused for an entity on a locked layer. One undo step, `Change the properties of 2 entities of the model space of Drawing1`. Answer: `drawing`, `handles`.
