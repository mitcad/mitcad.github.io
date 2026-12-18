# Shaded drawing views without their edges

A drawing view's style takes `edges` (Edges in the application): whether a shaded view draws its projected model strokes over its faces. It is true unless given, and written in the file only when false, so drawings saved before it read with it on and draw as before.

```json
{"cmd": "edit_drawing_view", "drawing": "D1", "view": 1,
 "style": {"shaded": true, "tangent_edges": false, "edges": false}}
```

- **Where it applies.** Only where the view is shaded: an unshaded view, and a cross-section, which is never shaded, draw their lines whatever `edges` says. A detail and the views that take their parent's style take its `edges` with the rest of it.
- **What goes.** Off, the view's sharp edges, outlines (hole rims, the silhouettes of round faces), tangent edges, hidden edges and thread roots are left off the sheet: the `drawing` query's view group, the PDF, the SVG and the print (which prints the SVG) show the shaded faces alone. What the drawing adds over the view stays: a section's hatching, a local section's boundary, an explode's trail lines, a Flat Pattern's bend lines, break lines, labels, the section lines and detail circles drawn on it, dimensions and the other annotations.
- **What stays.** The projection is made as before with the style's `hidden_lines` and `tangent_edges` (kept as they were set): the view's box, its picks and its annotations' references to its edges are unchanged. `edges` true again draws the strokes as before.
- **DXF and DWG.** `export_drawing` to `.dxf` or `.dwg`, which hold no shading, writes the strokes in the view's line work as with `edges` on.
