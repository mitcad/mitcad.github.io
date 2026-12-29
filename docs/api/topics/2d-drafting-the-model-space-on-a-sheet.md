# 2D drafting: the model space on a sheet

A **model space viewport** is a base view of a sheet that shows a window of the drawing's model space at a scale: its subject is `model_space` (`window`, `scale`, `frozen_layers`; `drafting_viewport_layers` above freezes layers in it). A DXF or DWG file's layout viewports are read as such views; these commands make and change them. The **scale** is the sheet's ratio, sheet millimetres per model millimetre (`0.1` is 1:10, `2` is 2:1), as the view keeps it; the view's **frame** on the sheet is its window times the scale and the drawing's millimetres per unit (1 in a millimetre drawing, 25.4 in an inch one), about its **place** (the frame's middle, sheet millimetres). A model point `p` lies on the sheet at `place + (p - middle) × scale × mm per unit`, `middle` the window's middle (`drafting_view`'s `viewport` gives the last factor as its `scale`), in a view turned on the sheet (below) turned about `place`.

Each view has its frame as a paper space `VIEWPORT` of its sheet, as a file's own viewport does: the sheet's model space views (those not hidden, in the sheet's order) are its plain `VIEWPORT`s (seen from above, not turned, not the paper space's own, id 1) in draw order, one each, which is also how `drafting_export_dxf` writes them (a turned view's frame is upright, so its `VIEWPORT` is not turned: the view keeps the turn). Its **Display Locked** (the `VIEWPORT`'s Properties row, DXF 90 bit 16384) keeps the window and the scale.

**Turned** (`edit_drawing_view` with `rotation`, *Rotate 90° Left* and *Rotate 90° Right*): the view turns about its place, and with it the drafting it shows, its frame (as wide as it was high), its annotations and its drawing sketches, on the sheet, in print and in PDF, SVG, DXF and DWG files; `drafting_viewport_snap`, `drafting_viewport_curve` and linked leaders and offsets find the drafting where it is drawn. It turns by quarter turns only, as its frame stays upright; another angle is refused in words. A turned view of a file saved before its frame turned with it gets its frame turned when the file is opened.

A new sheet for it is `add_drawing_sheet` (`{"cmd": "add_drawing_sheet", "drawing": "D1", "size": "A3"}`, answering its `sheet`).

## `drafting_add_viewport`

```json
{"cmd": "drafting_add_viewport", "drawing": "D1", "sheet": 0,
 "window": [[0, 0], [200, 100]], "place": [210, 148.5], "scale": 0.1}
{"cmd": "drafting_add_viewport", "drawing": "D1", "sheet": 0,
 "window": [[0, 0], [200, 100]], "fit": [[20, 20], [400, 277]]}
```

- `sheet` (from 0), `window`: two opposite corners of the model space (the drawing's unit), in any order.
- `scale` (a positive number) with `place` (the sheet's middle when left out), or `fit`: two opposite corners of a frame on the sheet; the window takes the largest scale at which it fits the frame, its place the frame's middle (the frame made is the window's shape, inside the one given). One of `scale` and `fit`; `place` only with `scale`. `"scale": "sheet"` is the sheet's scale, which the view then follows ([Views at the sheet's scale](../topics/views-at-the-sheets-scale.md)); refused on a sheet without a base view.
- `layer`: the frame's `VIEWPORT`'s layer, by name or handle; the current layer (`CLAYER`) when left out. It takes the other properties new entities take.
- `anchor` (instead of `place`): `{"model": [x, y], "at": [x, y]}`, a point of the model space (a symbol's connection point) and the sheet point it goes on (a centerline's point): the view is placed by that point, at the scale given or fitted, rather than by its middle. It places once; the view moves freely afterwards.
- One undo step, `Add Model Space View`. Answer: `drawing`, `sheet`, `view` (the view's id), `handle` (its `VIEWPORT`'s), `window` (two corners, the least first), `scale`, `place`, `frame` (two corners, sheet millimetres), `locked` (Display Locked), `show_frame` (Show Frame, below) and `sheet_scale` (whether it follows the sheet's scale).
- Refused in words: a window or frame of no width or height, a number that is not finite, a scale or a fit that is not positive, both or neither of `scale` and `fit`, `place` with `fit`, a sheet the drawing lacks, a layer it lacks, a drawing without 2D drafting (nothing drawn in it yet) or whose 2D drafting is not read (its files missing).

## `drafting_edit_viewport`

```json
{"cmd": "drafting_edit_viewport", "drawing": "D1", "view": 1, "scale": 0.2}
{"cmd": "drafting_edit_viewport", "drawing": "D1", "view": 1,
 "frame": [[100, 100], [160, 140]]}
{"cmd": "drafting_edit_viewport", "drawing": "D1", "view": 1, "pan": [10, 0], "zoom": 2}
```

- `view`: the model space viewport by its view id; `sheet` (optional) must be its sheet.
- What changes, in this order: `window` (a new window, the scale kept: the frame grows or shrinks about the place), `scale` (the window kept: the frame grows or shrinks about the place; `"sheet"`: the sheet's, followed as it changes), `zoom` (a positive factor about the window's middle, the frame kept: 2 shows half the window twice as large), `pan` (`[dx, dy]` model units: the window moves so, the model the other way on the sheet, turned as the view is), `frame` (two corners of a new frame on the sheet, the scale kept: the window becomes what the new frame covers, so the model stays where it is on the sheet and the place becomes the frame's middle), `place` (moves the frame, and the model in it, to a new middle), `anchor` (`{"model": [x, y], "at": [x, y]}`, instead of `place` and `frame`: moves the view, as the other changes leave it, so that that point of the model space lies on that sheet point). At least one; `frame` with neither `window` nor `place`.
- **Display Locked** refuses `window`, `scale`, `zoom`, `pan` and `frame` in words (unlock it in the frame's Properties first); `place` moves a locked view. One at the sheet's scale still changes with it.
- A view at the sheet's scale stays at it through `window`, `pan`, `frame` and `place`; a `scale` of its own and `zoom` end it.
- `show_frame` (Show Frame): `false` hides the frame's outline, `true` shows it again; the view keeps it as its subject's `hide_frame` (`true`, left out when shown), saved with it. A hidden frame's `VIEWPORT` stays, on its layer: `drafting_view` of the sheet leaves it out (its `style` names the hidden frames, so that an asker holding the sheet's tiles asks again), as do prints and PDF and SVG files; `drafting_export_dxf` writes it on the layer `Defpoints`, which is not plotted (added to the file, not to the drawing, when the drawing has none), and a file read back shows it, on that layer. Alone it is one undo step of its own, `Hide Model Space View Frame` or `Show Model Space View Frame`, and nothing when it is as given; a display locked allows it.
- The view's `VIEWPORT` follows (its middle, width, height, view middle and view height; a file's own view target stays, the `view_center` measured from it); a view without one (a sheet whose `VIEWPORT`s were erased) gets one, as `drafting_add_viewport` makes it.
- One undo step, `Edit Model Space View`. Answer as `drafting_add_viewport`'s. Refused in words as it is, and for a view that is not a model space viewport, nothing to change, a hidden view.

## `drafting_viewport_fit` query

```json
{"query": "drafting_viewport_fit", "drawing": "D1",
 "window": [[0, 0], [200, 100]], "frame": [[20, 20], [400, 277]]}
```

The scale and place a window takes fitted into the frame, as `drafting_add_viewport`'s `fit` makes it, for a preview of Fit: `scale`, `place` and `frame` (the frame made, two corners). Refused as the command is for a window or frame of no size.

## `drafting_extents` query

```json
{"query": "drafting_extents", "drawing": "D1"}
{"query": "drafting_extents", "drawing": "D1", "sheet": 0}
```

`extents`: two corners round what the model space's entities take (the drawing's unit), or with `sheet` (from 0) its paper space's (sheet millimetres); `null` for an empty space (or one of only infinite lines). For Plot to Sheet's Extents and a Model Space View centred on the model.
