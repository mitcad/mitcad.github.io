# `drafting_dim_styles`

Lists a drawing's 2D drafting dimension styles, each with the dimension variables its dimensions are drawn with by their DXF names (DIMTXT, DIMDEC, DIMTOL, DIMTP, DIMTM, DIMLIM, DIMTDEC and the others), and the current style new dimensions take.

A query of [2D drafting › A dimension style's own variables › `drafting_dim_styles`](../topics/2d-drafting.md#drafting_dim_styles). Asked as `{"query": "drafting_dim_styles", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "query": "drafting_dim_styles"
}
```

## In the reference

```json
{"query": "drafting_dim_styles", "drawing": "D1"}
```

- `styles` (`Standard` first, then by name): `handle`, `name`, `variables`: every variable above by its DXF name with the value the style's dimensions are drawn with (its default where the style has none of its own): a number, DIMPOST's text, DIMDSEP's character.
- `current`: the current style's name. A drawing without drafting shows a new one's `Standard`.

## Also described in

- [2D drafting › A dimension style's own variables › `drafting_edit_dim_style`](../topics/2d-drafting.md#drafting_edit_dim_style)
