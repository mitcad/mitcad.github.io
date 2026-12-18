# `sketch.explode_text`

Explode Text: a text or QR code becomes plain, unconstrained sketch curves where it is laid out now, one line per straight piece of its outlines and one spline (degree 2 or 3, by its control points) per Bezier piece, the pieces of a contour sharing their end points; its frame or path curve stays. Later features' names of its pieces (regions, side faces, edges) are rewritten to the new curves; a name that cannot be mapped is a warning.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "sketch.explode_text", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `text` | string |  |  | yes | The text (t<n>, the sketch query's texts) |

## Example

```json
{
  "cmd": "sketch.explode_text",
  "sketch": "F1",
  "text": "t2"
}
```

## Result

the editing commands' fields, made (the new curves in order), rewritten ({uid, name} of each feature), warnings.

Notes: the text becomes plain, unconstrained, not construction lines and splines (degree 2 or 3, by their control points) where it is laid out at the command, the pieces of each contour sharing their end points; its frame or path curve stays; later features' names of its pieces rewritten to the new curves (a name that cannot be mapped is a warning); result: the editing commands' fields (`entities`, `removed`: the text), `made` (the new curves in order: contour by contour, piece by piece), `rewritten` (`{"uid", "name"}` of each feature changed), `warnings`; undo step `Explode Text in Sketch1`; refused in words for a text that does not exist or has no outlines; see [Explode Text](../topics/sketch-commands.md#explode-text)

## Refusals and errors

- the text becomes plain, unconstrained, not construction lines and splines (degree 2 or 3, by their control points) where it is laid out at the command, the pieces of each contour sharing their end points; its frame or path curve stays; later features' names of its pieces rewritten to the new curves (a name that cannot be mapped is a warning); result: the editing commands' fields (`entities`, `removed`: the text), `made` (the new curves in order: contour by contour, piece by piece), `rewritten` (`{"uid", "name"}` of each feature changed), `warnings`; undo step `Explode Text in Sketch1`; refused in words for a text that does not exist or has no outlines; see [Explode Text](../topics/sketch-commands.md#explode-text)

## Also described in

- [Sketch commands › Sketch texts and QR codes](../topics/sketch-commands.md#sketch-texts-and-qr-codes)
- [Sketch commands › Sketch texts and QR codes › Explode Text](../topics/sketch-commands.md#explode-text)
- [CAM: an operation's fields › Tool and inputs](../topics/cam-an-operations-fields.md#tool-and-inputs)
