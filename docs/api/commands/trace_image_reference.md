# `trace_image_reference`

Trace Image: an image reference that lies on the sketch's plane (or a plane parallel to it) traced into the sketch's own lines, arcs, circles and splines, one undo step; the image is not changed. mode whole: every outline of the image; region: only inside box, polygon or painted strokes (brush_width); magnetic: the path along the strongest edges through points (each moved to the strongest edge near it), back to the first when closed; corridor: the one edge, or the middle of one thin stroke, that runs inside the corridor brushed along the polyline, brush_width wide. detect (whole and region): outline (the ink's outlines, closed loops), centerline (the middle lines of thin strokes), edges (a photo's edges), auto (middle lines for a line drawing, else outlines). Every place is in the sketch's coordinates (mm). Refused in words when the image lies on another plane or nothing is found.

A command of [Image references › Trace Image](../topics/image-references.md#trace-image). Run as `{"cmd": "trace_image_reference", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The image reference by its name (Image1) |
| `sketch` | string |  |  | yes | The sketch the curves go into (F<n>) |
| `box` | array of array of number |  |  | no | region: two opposite corners of a box along the sketch's axes |
| `brush_width` | number | mm |  | no | The brush's width, mm (painted strokes and the corridor) |
| `closed` | boolean |  | `false` | no | magnetic: back to the first point |
| `constraints` | boolean |  | `true` | no | Horizontal, vertical and tangent relations where they are evident |
| `corner_angle` | number | ° |  | no | Sharper turns than this are kept as corners, degrees (default 30) |
| `corridor` | array of array of number |  |  | no | corridor: the brushed polyline |
| `curves` | one of `lines_arcs`, `splines` |  |  | no | lines_arcs: lines, arcs and circles only (default); splines: freeform stretches as splines |
| `detect` | one of `auto`, `outline`, `centerline`, `edges` |  |  | no | whole and region: what the image is traced into (default auto) |
| `least_size` | number | mm |  | no | Outlines and lines smaller than this are left out, mm (default ten pixels) |
| `level` | number |  |  | no | The ink's brightness level, 0 black to 1 white; automatic (Otsu) when left out |
| `mode` | one of `whole`, `region`, `magnetic`, `corridor` |  |  | no | What is traced (default whole) |
| `points` | array of array of number |  |  | no | magnetic: the points the path runs through, in order |
| `polygon` | array of array of number |  |  | no | region: a polygon's corners |
| `sensitivity` | number |  |  | no | Edge sensitivity: 0 only strong contrast is an edge, 1 faint contrast too (default 0.5) |
| `strokes` | array of array of array of number |  |  | no | region: painted strokes, brush_width wide |
| `tolerance` | number | mm |  | no | Straightness: the largest distance of the curves from the traced path, mm (at least half a pixel; default one and a half pixels) |

## Example

```json
{
  "cmd": "trace_image_reference",
  "name": "Image1",
  "sketch": "F2"
}
```

```json
{
  "closed": true,
  "cmd": "trace_image_reference",
  "mode": "magnetic",
  "name": "Image1",
  "points": [
    [
      0,
      0
    ],
    [
      40,
      0
    ],
    [
      40,
      25
    ]
  ],
  "sketch": "F2",
  "tolerance": 0.2
}
```

## Result

curves (c<n>), lines, arcs, circles, splines, loops (closed outlines: profiles), relations, deviation and tolerance (mm), detected, level, left_out (smaller than least_size), and the sketch edit's fields. The image_reference_trace query takes the same fields and changes nothing.

the sketch edit's fields (`entities`, `constraints`, `status`, …), `curves` (the curves made, `c<n>`, path by path), `relations` (horizontal, vertical and tangent relations added), `lines`, `arcs`, `circles`, `splines`, `loops` (closed outlines), `deviation` (mm: the largest distance of a traced point from its curves), `tolerance`, `least_size`, `pixel_size` (mm, the image's pixel in the sketch), `detected` (what `auto` chose, or null), `level` (the ink's level used, 0 to 1), `left_out` (outlines and lines smaller than the least size), `warnings`, `notes`

## Refusals and errors

- Refused in words when the image lies on another plane or nothing is found.

## In the reference

```json
{"cmd": "trace_image_reference", "name": "Image1", "sketch": "F2"}
{"cmd": "trace_image_reference", "name": "Image1", "sketch": "F2", "mode": "region", "box": [[0, 0], [60, 40]], "tolerance": 0.2}
{"cmd": "trace_image_reference", "name": "Image1", "sketch": "F2", "mode": "magnetic", "points": [[0, 0], [40, 0], [40, 25]], "closed": true}
{"cmd": "trace_image_reference", "name": "Image1", "sketch": "F2", "mode": "corridor", "corridor": [[0, 5], [30, 6], [60, 5]], "brush_width": 4}
```

The sketch's **Trace Image** command (`sketch.trace_image`, app/COMMANDS.md "Trace Image") previews the command with its panel's settings and keeps it on OK; the live piece of its magnetic path, from the last point to the pointer, is `image_reference_trace` with two `points`, `least_size` 0 and `constraints` false, read at each move of the pointer. The image decoded last is kept by its format and its file's SHA-256, so that tracing the same image again does not decode it again.

## Also described in

- [Image references › Trace Image](../topics/image-references.md#trace-image)
