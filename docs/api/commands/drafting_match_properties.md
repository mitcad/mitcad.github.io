# `drafting_match_properties`

Match Properties: copies a source entity's properties onto entities of the same space, in one undo step: the general ones (layer, color, linetype, lineweight, linetype_scale, transparency, plot_style), or those named, the special ones too, each only between entities of the kinds that have it: text (a text's or multiline text's style and height; a text's width factor and oblique angle from a text), dimension (its style and overrides, laid out again), hatch (pattern, angle, scale and spacing, or the fill; its boundary stays), polyline (its width), viewport (its scale and frozen layers), table (its style), multileader (its style, leader type, arrow, landing, dogleg and gap). Entities on a locked layer are refused.

A command of [2D drafting › `drafting_match_properties`](../topics/2d-drafting.md#drafting_match_properties). Run as `{"cmd": "drafting_match_properties", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `handles` | array of string |  |  | yes | Entities' handles (hexadecimal digits) |
| `source` | string |  |  | yes | An entity's handle (hexadecimal digits) |
| `properties` | array of one of `layer`, `color`, `linetype`, `lineweight`, `linetype_scale`, `transparency`, `plot_style`, `text`, `dimension`, `hatch`, `polyline`, `viewport`, `table`, `multileader` |  |  | no | Which properties; left out, the general ones (layer to plot_style) |
| `sheet` | integer |  |  | no | A sheet (from 0): the entities of its paper space; left out, of the drawing's model space |

## Example

```json
{
  "cmd": "drafting_match_properties",
  "drawing": "D1",
  "handles": [
    "2B"
  ],
  "properties": [
    "layer",
    "color"
  ],
  "source": "2A"
}
```

## Result

drawing, handles, and not_copied: the named special properties no entity took (the source or every entity of another kind).

## Refusals and errors

- Refused for an entity on a locked layer.
- Entities on a locked layer are refused.

## In the reference

```json
{"cmd": "drafting_match_properties", "drawing": "D1", "source": "2A",
 "handles": ["2B"], "properties": ["layer", "color"]}
```

- Copies the source's `layer`, `color`, `linetype`, `lineweight`, `linetype_scale`, `transparency` and `plot_style` (those named, else all) onto the entities. Refused for an entity on a locked layer.
- `properties` takes the special properties of the command line's Match Properties too, copied as it copies them, each only between entities of the kinds that have it: `text` (a text's or multiline text's style and height; a text's width factor and oblique angle from a text), `dimension` (its style and overrides, laid out again), `hatch` (pattern, angle, scale and spacing, or the solid or gradient fill; its boundary stays), `polyline` (its width), `viewport` (its scale and frozen layers; its center and size stay), `table` (its style) and `multileader` (its style, leader type, arrow and arrow size, landing, dogleg and landing gap). Left out, `properties` is the general ones only. One undo step. Answer: `drawing`, `handles`; `not_copied` (when there are any) lists the named special properties no entity took, because the source or every entity is of a kind without them.

## Also described in

- [2D drafting › 2D drafting: the command line's history, Undo and Redo typed, Line Type, Match Properties, Units and variables](../topics/2d-drafting.md#2d-drafting-the-command-lines-history-undo-and-redo-typed-line-type-match-properties-units-and-variables)
