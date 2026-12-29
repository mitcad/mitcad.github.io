# Shaded drawing views

A view's style takes `shaded`: the view fills the faces under its lines from the kernel's triangles. Base, projected and auxiliary views, a detail of one, several bodies or components in one view and local sections can be shaded; a cross-section never is.

## The bodies' colours and light

A shaded view paints each body in its display colour, as the 3D view does (shared with `model_render`): the appearance's display colour, else the colour its import gave it, else the neutral body colour; a face with an appearance of its own in that one's. A Flat Pattern view paints the blank in its body's colour. The faces are meshed with the surface's normals at their corners (each face its own corners, 0.1 mm and 0.2 rad), and each triangle is lit by how squarely the surface faces the eye at its corners, interpolated linearly across it: a curved face shades smoothly across its triangles and an edge between two faces stays sharp. The light is affine in that facing, so each triangle is painted exactly by a linear gradient of two colours: the sheet's `shade` items carry it (`{"shade": points, "from", "to", "colors"}`: `colors[0]` at `from`, `colors[1]` at `to`, sRGB 0–1), the application paints it with a gradient brush, the SVG with a `<linearGradient>` per face (a face of one colour without one), the PDF with one triangle mesh shading (type 4) per run of faces, each corner in its colour. The sheet and the SVG outline each face in its own paint, a hair wide, so that no seam of the paper shows between neighbours; the view's lines are drawn over the faces. The shading is kept in the projection cache by the bodies' shapes, placements, the view and their colours: a new appearance shades the view anew when the sheet is drawn again. A view without `shaded` draws its lines only.

## The nearest face in front

A shaded view paints at each point the face nearest the eye there. Its faces' triangles turned to the eye are painted one over another as vector polygons (the sheet, the SVG and the PDF paint them in order), in an order worked out from where they overlap on paper:

- **Pairs compared where they overlap.** Two triangles whose outlines on paper overlap are compared over their common part; the one nearer the eye there is painted after the other, so a long thin triangle (a fillet's strip) in front of a small one whose middle lies nearer (a hole's wall behind it) stays in front.
- **Faces that pass through each other** (two bodies that overlap) are split along the line where they cross, so each part is in front or behind.
- **A circle of three or more** triangles each in front of the next is broken by painting the farthest one left and cutting what it hides away from those still waiting behind it.

Each polygon (a triangle or a convex piece of one) keeps its triangle's gradient and light, so the sheet's `shade` items, the SVG's polygons and the PDF's mesh shading are made of them; a view without overlapping faces paints its triangles whole, the farthest first. The order changes nothing else: the Edges option and the strokes, unshaded views, the DXF and the DWG, and a view's box, picks and annotations do not depend on it. The shading's cache key is `drawing-shade-v3`; it leaves out the view's Hidden Edges and Tangent Edges and its [per-body choices](../topics/lines-of-a-view.md#hidden-and-tangent-edges-per-body), which change nothing of the faces, so changing them shades nothing anew.

| Query | Fields | Result |
|---|---|---|
| `drawing_shading_check` | `drawing`, `sheet` (0), `view` (every shaded view of the sheet when left out), `samples` (1 to 4000, 400: sample points along the longer side of each view's faces) | `views` (each `view`, `triangles`, `polygons`, `samples`, `hidden_shown`, `unpainted`, `worst`), `errors` (by view: why a view chosen could not be drawn) |

`drawing_shading_check` tells whether a sheet's shaded views show the nearest face, for tests and for a report on a view that looks wrong. Each shaded view is drawn as the sheet draws it and its triangles are sampled on that grid: at each point inside a triangle, whether the polygon painted last there is of the nearest triangle. Points on a triangle's edge are left out.

```json
{"query": "drawing_shading_check", "drawing": "Drawing1", "view": 5, "samples": 400}
```

```json
{"views": [{"view": 5, "triangles": 41210, "polygons": 41380, "samples": 96012,
            "hidden_shown": 0, "unpainted": 0, "worst": 0.0}],
 "errors": {}}
```

`triangles` are those turned to the eye (the pieces a section leaves of one, where it cuts it, count each), `polygons` those painted (more where some were cut in pieces, fewer where a hidden one was cut away whole), `hidden_shown` the sample points where a triangle behind the nearest one is painted last, `worst` the most by which it lies behind (view millimetres), `unpainted` the points no polygon paints.

## Shaded views without their edges

A view's style takes `edges` (Edges in the application): whether a shaded view draws its projected model strokes over its faces. It is true unless given, and written in the file only when false, so a file without it reads with it on.

```json
{"cmd": "edit_drawing_view", "drawing": "D1", "view": 1,
 "style": {"shaded": true, "tangent_edges": false, "edges": false}}
```

- **Where it applies.** Only where the view is shaded: an unshaded view, and a cross-section, which is never shaded, draw their lines whatever `edges` says. A detail and the views that take their parent's style take its `edges` with the rest of it.
- **What goes.** Off, the view's sharp edges, outlines (hole rims, the silhouettes of round faces), tangent edges, hidden edges and thread roots are left off the sheet: the `drawing` query's view group, the PDF, the SVG and the print (which prints the SVG) show the shaded faces alone. What the drawing adds over the view stays: a section's hatching, a local section's boundary, an explode's trail lines, a Flat Pattern's bend lines, break lines, labels, the section lines and detail circles drawn on it, dimensions and the other annotations.
- **What stays.** The projection is made with the style's `hidden_lines` and `tangent_edges` (kept as they were set) whatever `edges` says: the view's box, its picks and its annotations' references to its edges do not depend on it. `edges` true again draws the strokes.
- **DXF and DWG.** `export_drawing` to `.dxf` or `.dwg`, which hold no shading, writes the strokes in the view's line work as with `edges` on.

A view of a linked design's drawing placed on a sheet ([Linked drawing views](../topics/views.md#linked-drawing-views)) whose view in that design is shaded with `edges` false shows its faces alone on the sheet, in the PDF, the SVG and the print, as there; `export_drawing` to `.dxf` or `.dwg` writes its projected strokes in the line work as with `edges` on, as for a view of the design's own bodies. A Base View of this design that shows a linked component is drawn as the design's own views are.

## Shaded areas sent once

A shaded view of a large assembly (hardware with modelled threads) has hundreds of thousands of shaded areas (`shade` items), and the answer of such a sheet can exceed the MCP server's 8 MiB response limit (`response_too_large`; `geometry: false` answers the sheet without its items). The `drawing` query answers every item to whoever asks without the two fields below; an asker that keeps the shaded areas it was sent (the application) asks with them:

- `known_shading`: an object of view group ids, each with the `shade_key` of the shaded areas it holds of that group. Given (an empty object too), each group that starts with shaded areas (a shaded view's group: its areas under its lines) says `shade_key`, a 128-bit key of those areas' points and paints in hex, and `shade_count`, how many there are. A group whose key is the one held comes without them (`shades_kept: true`), its other items as they are. The key changes with anything that changes an area: the bodies' shapes, placements, explode, the view's direction, scale, place, breaks, detail circle, style and the bodies' colours. An annotation's edit, its undo and a style change of another view keep it.
- `shade_limit` (with `cached`): a sheet that would send more shaded areas than this (those not held) is not drawn: the answer says `uncached` with `shaded_areas`, their number, so that the application reads it in a job of its own, as a sheet the kernel has to project. Without `known_shading` there is no limit.

## A dragged balloon's preview

`drawing_snap` of a balloon's drag (`edit_drawing_annotation` with its `move`) answers its `preview` as for a dimension or a hole callout: the balloon's group where the drag puts it (its circle with its number, the row's of the sheet's first parts list that lists its pick, its own view's lists first, `?` when none does, and its leader from its anchor) and its box. Off the grid the drag is not snapped (`snapped: false`, `move` as given, its `text_offset`); on the grid it is snapped, with the preview.
