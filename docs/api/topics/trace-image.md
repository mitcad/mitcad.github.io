# Trace Image

An [image reference](../topics/image-references.md) that lies on a sketch's plane, or on a plane parallel to it, traced into the sketch's own curves: ordinary lines, arcs, circles and splines that can be edited, dimensioned and profiled at once (closed outlines make profiles). One undo step, `Trace Image into Sketch1`; the image is not changed.

| Command / query | Fields | Result |
|---|---|---|
| `trace_image_reference` | `name` (the image reference), `sketch`; `mode` (`whole`, the default, `region`, `magnetic` or `corridor`) with its inputs; the settings below | the sketch edit's fields (`entities`, `constraints`, `status`, …), `curves` (the curves made, `c<n>`, path by path), `relations` (horizontal, vertical and tangent relations added), `lines`, `arcs`, `circles`, `splines`, `loops` (closed outlines), `deviation` (mm: the largest distance of a traced point from its curves), `tolerance`, `least_size`, `pixel_size` (mm, the image's pixel in the sketch), `detected` (what `auto` chose, or null), `level` (the ink's level used, 0 to 1), `left_out` (outlines and lines smaller than the least size), `warnings`, `notes` |
| `image_reference_trace` query | the same | `curves`: per traced path `{closed, curves}`, each curve `{type: line, start, end}`, `{type: arc, center, start, end, ccw}`, `{type: circle, center, radius}` or `{type: spline, control, knots, closed}` in the sketch's coordinates; `paths`: the traced paths before fitting, `{points, closed}`; and the counts and settings as the command's. Changes nothing (a tool's live preview) |

Every place is in the sketch's coordinates (mm).

- **`whole`**: every outline (or middle line, or edge) of the image.
- **`region`**: only what lies inside `box` (two opposite corners along the sketch's axes), `polygon` (its corners) or `strokes` (polylines painted `brush_width` mm wide); an outline that leaves the region is cut where it leaves.
- **`magnetic`** (live wire): `points`, at least two, in order; `closed` runs back to the first. Each point moves to the strongest edge within six of the image's pixels, and between neighbouring points the path follows the strongest edge: the least-cost path over the pixels, an edge pixel costing little and a strong gradient less than a weak one.
- **`corridor`**: the polyline `corridor` brushed `brush_width` mm wide. When the ink inside the corridor is one thin stroke (narrower than half the brush, meeting the corridor's sides only where it enters and leaves) that joins its two ends, its middle line; else the one edge that runs inside the corridor from its start to its end (refused when the path found runs mostly off edges).

What the whole image or a region is traced into, `detect`:

- `outline`: the ink's outlines at a brightness `level` (0 black to 1 white; Otsu's level when left out), by marching squares between the pixels' centres: closed loops at sub-pixel places. The ink is the darker side unless the darker pixels are most of the image (a light drawing on a dark ground); the image's border counts as paper, so ink that runs off the image is closed along it.
- `centerline`: the middle lines of thin strokes (the ink thinned to lines one pixel wide, after Zhang and Suen), as chains between their ends and where they branch; chains that meet share their end point.
- `edges`: the image's edges after Canny (Gaussian smoothing, Sobel's gradient, thinning to its ridge at sub-pixel places, two contrast thresholds with hysteresis), for a photo.
- `auto` (the default): `centerline` when the ink is thin strokes (twice its area over its border, about a stroke's width, at most eight pixels), else `outline`.

The settings:

| Field | Default | What it does |
|---|---|---|
| `tolerance` | 1.5 pixels | Straightness: the largest distance of the curves from the traced path (mm, at least half a pixel). Small follows the pixels closely, large gives long straight lines and wide arcs |
| `corner_angle` | 30 | Degrees: where the path turns more sharply than this within a short stretch (two pixels or the tolerance on each side, the turn gathered at one place), a corner is kept sharp |
| `curves` | `lines_arcs` | `lines_arcs`: lines, arcs and circles only; `splines`: a stretch between corners whose lines and arcs have three arcs in a row (a freeform curve) becomes one cubic spline fitted within the tolerance; fillets and slots stay lines and arcs |
| `least_size` | 10 pixels | mm: loops whose bounding box is smaller on both sides, and open lines shorter, are left out (`left_out`) |
| `sensitivity` | 0.5 | Edges (the `edges`, `magnetic` and `corridor` modes): the brightness step an edge needs, from 0.5 at 0 to 0.02 at 1 |
| `level` | automatic | The ink's level for `outline` and `centerline` |
| `constraints` | true | Relations where they are evident: a line within three degrees and the tolerance of the sketch's horizontal or vertical is constrained so; an arc or spline that joins its neighbour smoothly (no corner, within ten degrees) is tangent to it; a closed spline is smooth where it closes. Neighbouring curves share their end points always. When the sketch does not solve with the relations, the curves are added without them and a warning says so |

The fit: a closed path whose points all lie within the tolerance of one circle is a circle. Otherwise the path is cut at its corners, and each stretch between them into runs from its start on, each as long as a straight line between its ends or an arc through its ends (its centre on their bisector) stays within the tolerance of every point; the arc is taken where it reaches clearly further. A line is then the best line through its points (total least squares); two lines meeting at a corner end where they cross; a line and an arc that join smoothly end where the line touches the arc's circle, both fitted without the few points a run reaches past its curve. A closed path without corners starts where it bends most, and once more inside its last piece when that piece and its first are one line or arc.

Images: PNG (every colour type, depth and interlacing), BMP (1 to 32 bits, RLE) and baseline JPEG are decoded by the model itself; colours count by their brightness, transparent pixels as white paper. A progressive JPEG, WebP and HEIF image is refused in words (insert it as a PNG or baseline JPEG image). An image of more than 16 million pixels is traced whole at a whole fraction of its size (a note says so); a region, the magnetic path and a corridor are traced at full size in the part of the image around them.

Refused in words: an image reference or a sketch that is not there, an image on a plane that is not parallel to the sketch's ("the image does not lie on the sketch's plane or a plane parallel to it"), a mode without its inputs, a tolerance or brush width not greater than zero, a sensitivity or level outside 0 to 1, a corner angle outside 1 to 179 degrees, and a trace that finds nothing ("the image has no outlines or lines to trace", "the region holds no outlines or lines to trace", "no edge was found between the points", "no edge or stroke runs along the corridor"; for the whole image and a region, followed by "all it has (holds) is smaller than the least size" when that is why).

```json
{"cmd": "trace_image_reference", "name": "Image1", "sketch": "F2"}
{"cmd": "trace_image_reference", "name": "Image1", "sketch": "F2", "mode": "region", "box": [[0, 0], [60, 40]], "tolerance": 0.2}
{"cmd": "trace_image_reference", "name": "Image1", "sketch": "F2", "mode": "magnetic", "points": [[0, 0], [40, 0], [40, 25]], "closed": true}
{"cmd": "trace_image_reference", "name": "Image1", "sketch": "F2", "mode": "corridor", "corridor": [[0, 5], [30, 6], [60, 5]], "brush_width": 4}
```

The sketch's **Trace Image** command (`sketch.trace_image`, app/COMMANDS.md "Trace Image") previews the command with its panel's settings and keeps it on OK; the live piece of its magnetic path, from the last point to the pointer, is `image_reference_trace` with two `points`, `least_size` 0 and `constraints` false, read at each move of the pointer. The image decoded last is kept by its format and its file's SHA-256, so that tracing the same image again does not decode it again.

Classes: both are the model's own.
