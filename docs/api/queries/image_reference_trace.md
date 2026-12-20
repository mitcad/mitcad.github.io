# `image_reference_trace`

Tells which lines, arcs, circles and splines tracing an image reference into a sketch would make, and the traced paths, without changing anything.

A query of [Image references › Trace Image](../topics/image-references.md#trace-image). Asked as `{"query": "image_reference_trace", …}`.

## Fields

the command's

## Example

```json
{
  "name": "Image1",
  "query": "image_reference_trace",
  "sketch": "F2"
}
```

## Result

`curves`: per traced path `{closed, curves}`, each curve `{type: line, start, end}`, `{type: arc, center, start, end, ccw}`, `{type: circle, center, radius}` or `{type: spline, control, knots, closed}` in the sketch's coordinates; `paths`: the traced paths before fitting, `{points, closed}`; and the counts and settings as the command's. Changes nothing (a tool's live preview)

## In the reference

The sketch's **Trace Image** command (`sketch.trace_image`, app/COMMANDS.md "Trace Image") previews the command with its panel's settings and keeps it on OK; the live piece of its magnetic path, from the last point to the pointer, is `image_reference_trace` with two `points`, `least_size` 0 and `constraints` false, read at each move of the pointer. The image decoded last is kept by its format and its file's SHA-256, so that tracing the same image again does not decode it again.

## Also described in

- [Image references › Trace Image](../topics/image-references.md#trace-image)
