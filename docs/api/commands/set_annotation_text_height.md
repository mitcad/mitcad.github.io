# `set_annotation_text_height`

Sets the height of the annotations' texts in the design.

A command of [Annotations' look: text height, Auto colour and placement › `set_annotation_text_height`](../topics/annotations-look-text-height-auto-colour-and-placement.md#set_annotation_text_height). Run as `{"cmd": "set_annotation_text_height", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `text_height` | number or null | mm |  | no | mm, or null (left out) for the automatic height by the size of what is annotated |

## Example

```json
{
  "cmd": "set_annotation_text_height",
  "text_height": 3.5
}
```

```json
{
  "cmd": "set_annotation_text_height",
  "text_height": null
}
```

## Result

undo step `Annotation Text Height` (nothing to recompute), none when nothing changes; out of range refused (`an annotation text height is 0.1 to 1000 mm, got 0`)

## Refusals and errors

- undo step `Annotation Text Height` (nothing to recompute), none when nothing changes; out of range refused (`an annotation text height is 0.1 to 1000 mm, got 0`)

## Also described in

- [Annotations' look: text height, Auto colour and placement](../topics/annotations-look-text-height-auto-colour-and-placement.md)
