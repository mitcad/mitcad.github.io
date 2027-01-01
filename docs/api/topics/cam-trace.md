# CAM: Trace

`{"type": "trace", "sideways": "off" | "left" | "right", "axial_offset", "line_width", "one_way", "repeat", "preserve_order", "fade_in", "fade_out", "fade_shape": "linear" | "smooth"}`, mills only: the tool along lines, open or closed (docs/cam.md "Trace"). Every field may be left out: `sideways` is then `off` (the tool's center on the line), the others none and false.

- Inputs: sketch `curves`, model `edges`, a `face`'s or `region`'s outlines, a whole `sketch` (its curves that are not construction, open ones too, and its texts), a whole sketch text (the region `r{t<n>}`) and a typed `text`, as a V-Carve's. Every line must be level in the work; each is cut from its own height.
- `sideways`: `left` and `right` stand beside the line by the tool's radius, seen the way it is drawn, with a flat or bull nose end mill.
- The depth: `depths.bottom` for every line; else `line_width` (a V-bit's only, more than its tip's width and at most its diameter), moved by the `axial_offset`, or the `axial_offset` alone (below the line when less than 0). None of them: 0.2 mm below a line on the stock's or the part's top and below a text, a V-bit as deep as a 0.3 mm wide line needs; on the line itself elsewhere. `line_width` beside `depths.bottom` is refused.
- `depths.step_down` left out: the tool's diameter, or its flutes when they are shorter. `one_way` true: every pass the way the line is drawn (false: back and forth along an open line). `repeat` 0 to 20 more passes at the full depth. `order_by_depth` true: every line at one depth before the next. `preserve_order` true: the lines in the order of the inputs.
- `tangential_extension`: past both ends of an open line. `entry`: a plunge or a ramp, no helix. No `stepover`, `stock_to_leave`, `tabs` or `lead`.
- `fade_in`, `fade_out` (lengths, 0 or more; none when left out) and `fade_shape` (`linear`, the default, or `smooth`): an open line slopes from `depths.top` down to its full depth over `fade_in` from the start it is drawn from, and up again over `fade_out` at its end, measured along the tool's way with the `tangential_extension`. Together longer than the line they are made shorter by one factor; closed lines do not fade; the notes tell both. `smooth` with a fade shorter than the line is deep is refused.
- `cam_operation_auto` gives `trace_line_width`, `trace_axial_offset` and `trace_depth` (below the line) with the source `set` or `default`, and `bottom` with the source `lines`, or `lines_by_line` as `{min, max}` when the lines differ.
- Its notes (`cam_generate`'s `notes`) tell of an outline font cut round both sides of its strokes, of letters whose lines run together, of lines at or over Top and of a cut deeper than the flutes.
- The speeds and feeds calculator works a Trace out as a slot, a V-bit's as wide as the mean of its tip's width and the line's.

```json
{"cmd": "cam_operation_add", "setup": 1, "operation": {"kind": {"type": "trace", "line_width": 0.4}, "tool": 3, "inputs": [{"kind": "curves", "sketch": "F2", "curves": ["c1", "c2"]}]}}
```
