# `sheet.parts_from_sketch`

Insert Sheet Parts: each chosen closed profile of a source sketch (an outline with its holes; a Face's profiles) becomes a sheet part in a component of its own, placed where the drawing has it: in it a sketch of its loops, Sheet Rules whose thickness is the layer's shared parameter Thickness_<layer> (group Sheet Parts), the material on the component and a Face; bend lines inside a part are construction lines of its sketch, each folded with a Fold (refused on a Laser Sheet part). Parts of one shape (turned, moved or mirrored within 0.01 mm) and settings, without bend lines, are occurrences of one component unless same_shapes is false. keep_layout adds a cut sheet with each part where the drawing has it (a folded part's blank) and a CAM nest of the flat parts of each thickness with the same places. The source sketch is hidden. One undo step (with with_source_step one with the source sketch's own).

A command of [Insert Sheet Parts](../topics/insert-sheet-parts.md). Run as `{"cmd": "sheet.parts_from_sketch", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `profiles` | array of object |  |  | yes | The chosen profiles |
| `sketch` | string |  |  | yes | The source sketch (sheet.insert_source's) |
| `bend_lines` | array of object |  |  | no | Straight lines of the source sketch inside parts, each folded |
| `bend_radius` | number or string | mm or rad |  | no | The inside bend radius of parts whose layer gives none; the thickness when left out: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `keep_layout` | boolean |  | `false` | no | A cut sheet and nests with the parts where the drawing has them |
| `layers` | array of object |  |  | no | Settings by layer |
| `layout_margin` | number | mm |  | no | The room round the parts on the layout's sheet, mm; 10 when left out |
| `material` | string |  |  | no | The material of parts whose layer gives none |
| `process` | one of `metal`, `board`, `laser_sheet` |  |  | no | The sheet process of the parts' rules; left out, the material decides (wood and plastics are Laser Sheet, which does not fold) |
| `same_shapes` | boolean |  | `true` | no | Parts of one shape as occurrences of one component |
| `texts` | array of object |  |  | no | The drawing's texts as sheet.insert_source answers them ({text, at, layer}): a part is named by the text inside it |
| `thickness` | number or string | mm or rad |  | no | The thickness of parts whose layer gives none: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `with_source_step` | boolean |  | `false` | no | One undo step with the source sketch's (when that is the last step) |

## Example

```json
{
  "cmd": "sheet.parts_from_sketch",
  "keep_layout": true,
  "layers": [
    {
      "material": "plywood_birch",
      "name": "PLY10",
      "thickness": "10 mm"
    }
  ],
  "profiles": [
    {
      "layer": "PLY10",
      "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"
    }
  ],
  "sketch": "F1"
}
```

## Result

components (component, name, layer, sketch, rules, face, body, folds, thickness, parameter, occurrences), parts, parameters, layout (cut_sheet, width, height, margin, parts, nests), source, warnings.

`components`, `parts`, `parameters`, `layout`, `source`, `warnings`; undo step `Insert Sheet Parts` (with `with_source_step` the source step's)

## Refusals and errors

- Insert Sheet Parts: each chosen closed profile of a source sketch (an outline with its holes; a Face's profiles) becomes a sheet part in a component of its own, placed where the drawing has it: in it a sketch of its loops, Sheet Rules whose thickness is the layer's shared parameter Thickness_<layer> (group Sheet Parts), the material on the component and a Face; bend lines inside a part are construction lines of its sketch, each folded with a Fold (refused on a Laser Sheet part).

## Also described in

- [Insert Sheet Parts › Insert Sheet Parts: the parts](../topics/insert-sheet-parts.md#insert-sheet-parts-the-parts)
