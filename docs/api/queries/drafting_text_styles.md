# `drafting_text_styles`

Lists a drawing's 2D drafting text styles with their fonts and font kinds, fixed heights, width factors, oblique angles and mirroring, and the current style new texts are written in.

A query of [2D drafting › Texts, multileaders, tables and text styles › `drafting_text_styles`](../topics/2d-drafting.md#drafting_text_styles). Asked as `{"query": "drafting_text_styles", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "query": "drafting_text_styles"
}
```

## In the reference

```json
{"query": "drafting_text_styles", "drawing": "D1"}
```

- `styles` (`Standard` first, then by name): `handle`, `name`, `font`, `font_kind` (`sheet`, `true_type`, `shape`, `named`), `big_font`, `height`, `width_factor`, `oblique`, `backwards`, `upside_down`.
- `current`: the current style's name.
