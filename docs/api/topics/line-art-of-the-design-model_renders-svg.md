# Line art of the design: model_render's SVG

- The bodies, their placements, `explode` and the camera are the PNG's, always orthographic: a view without a projection of its own is drawn orthographic, framed as the orthographic PNG of the same arguments; a perspective is refused.
- The lines are a drawing view's: the bodies placed where they are drawn, projected along the camera with hidden lines removed (exact edges with the drawings' quick path): the edges seen and the silhouettes of curved faces; with `hidden_edges` the hidden ones too. Edges where faces meet tangentially are left out, as a drawing view's default style leaves them.
- Each edge is one SVG `<path>` in the picture's pixels (`size`, y down, numbers to three decimals, so the same arguments give the same text): `<g id="visible">` black and solid, `<g id="hidden">` under it dashed, `<g id="highlight">` over everything in the selection blue.
- Each image reference shown is one grey path, its outline, in `<g id="images">` under the lines (`paths.images` counts them); decals are left out with a warning.
- An unknown reference is a warning, as in the PNG.
- `section`, `overlay`, `print_colors` and `edges: false` are refused: they are the PNG's.

```json
{"document": "D1", "view": "iso", "format": "svg", "hidden_edges": true}
→ {"format": "svg", "paths": {"visible": 9, "hidden": 3, "highlight": 0},
   "svg": "<?xml …", "camera": {"projection": "orthographic", …}, …}
```
