# `annotation_text_height`

Gives the text height of annotations: the one set, the one in use and the automatic one, with the series of heights to choose from.

A query of [Annotations' look: text height, Auto colour and placement › `annotation_text_height`](../topics/annotations-look-text-height-auto-colour-and-placement.md#annotation_text_height). Asked as `{"query": "annotation_text_height", …}`.

## Fields

none

## Example

```json
{
  "query": "annotation_text_height"
}
```

## Result

`{"text_height"` (the one set, `null` for the automatic one)`, "in_use"` (mm), `"automatic"` (the one the size gives), `"series": [2.5, 3.5, 5.0, 7.0, 10.0]}`

## Also described in

- [Annotations' look: text height, Auto colour and placement › `set_annotation_text_height`](../topics/annotations-look-text-height-auto-colour-and-placement.md#set_annotation_text_height)
