# `drafting_view`

Gives what a window of a drawing's model space, a sheet's paper space or a model space viewport shows at a pixel size, tessellated, as tiles by chunk token, leaving out the tiles of the chunks the asker already holds, and the place's current UCS with the UCS icon's setting.

A query of [2D drafting › The drafting view › `drafting_view`](../topics/2d-drafting.md#drafting_view). Asked as `{"query": "drafting_view", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "known": [
    "17",
    "18"
  ],
  "pixel": 0.5,
  "query": "drafting_view",
  "view_height": 300,
  "window": [
    [
      0,
      0
    ],
    [
      400,
      300
    ]
  ]
}
```

## In the reference

```json
{"query": "drafting_view", "drawing": "D1", "window": [[0, 0], [400, 300]],
 "pixel": 0.5, "view_height": 300, "known": ["17", "18"]}
```

- `drawing`: by id or name. `sheet` (from 0) gives that sheet's paper space, left out the model space; `sheet` with `view` (a model space viewport's id on it) gives the model space as that viewport shows it: its window (unless `window` is given), its scale for `$PSLTSCALE` and its frozen layers; drawn faded while a block or an external reference is edited in place in that sheet's paper space.
- `window`: two opposite corners in the space's units; only the chunks it meets are looked at (the space's spatial index), and only what it covers is drawn.
- `pixel`: a pixel's size in the space's units; curves are drawn as segments within half of it, and an entity smaller than it is left out (`culled`), a point never.
- `view_height`: the height a point's size in percent (`$PDSIZE` below 0) is of; left out, the window's.
- `known`: the tokens of the tiles the asker holds; their tiles are left out of the answer.
- Drawn as the drawing's header has it: dash lengths by `$LTSCALE`, the entity's own scale and `$CELTSCALE`, in a viewport by its scale when `$PSLTSCALE` is on, in the model space by the annotation scale (`$CANNOSCALE`) when `$MSLTSCALE` is on; a pattern finer than the pixel drawn as a continuous line; points by `$PDMODE` and `$PDSIZE`; line weights only with `$LWDISPLAY`. Colors, line types and line weights by layer and by block resolved; block references, dimensions (their blocks), hatches (filled, or their pattern lines clipped to their boundary and the window; filled too where the lines lie closer than a pixel and a half), texts (as runs), construction lines clipped to the window. A sheet's own items (the sheet's sketch) are left to the `drawing` query.
- Answer: `drawing`, `units` (the drawing's `DrawingUnits`), `style` (a key of the header and tables the tiles were drawn with: when it changes, every tile is to be asked for again), `chunks` (the tokens of the chunks the window meets, in draw order), `tiles` (those not in `known`: `token`, `position`, `entities` drawn, `groups` by pen: `color` `#rrggbb` or none for the view's ink, `weight` in millimeters with `$LWDISPLAY`, `alpha`, `lines` as flat `[x0, y0, x1, y1, …]` polylines, `fills` as lists of rings (even-odd), `bands`, the areas polylines' widths cover, as lists of overlapping rings (filled by the nonzero rule), `dots`, `texts` with `at`, `height`, `rotation`, `width`, `text`, and `wipeouts`), `shown`, `culled`, `extents` of the whole space; for a viewport `viewport`: `window`, `middle`, `place` on the sheet, `scale` (sheet millimeters per unit) and `rotation` (the view's turn, degrees counter-clockwise): a model point p lies on the sheet at `place + (p - middle) * scale`, turned by `rotation` about `place`; the tiles are the model space's, not turned; `locked`: whether the view's frame `VIEWPORT` has Display Locked, as `drafting_add_viewport` and `drafting_edit_viewport` answer it.

The `drawing` query's `"drafting_drawn": true` leaves the lines of model space viewports out of the sheet's answer (their groups come with no items and `"drafting": true`): the application draws them from `drafting_view`, and a model space edit leaves the sheet's answer as it was.

The drafting command line's **Zoom** (`Z`) and **Pan** (`P`) are transparent: typed during another command (`Z`, `'zoom`) they run and the command goes on. They change no drawing; their last response carries `view`, what the view is to do: `{"change": "window", "min": […], "max": […]}`, `{"change": "extents"}`, `{"change": "scale", "factor": 2}` (Zoom's In; Out 0.5), `{"change": "previous"}` or `{"change": "pan", "by": [dx, dy]}` (what is shown moves by it).

## Also described in

- [Drawing sketches › Editing overlays of a drawing sketch](../topics/drawing-sketches.md#editing-overlays-of-a-drawing-sketch)
- [2D drafting › Selection and grips › `drafting_selection`](../topics/2d-drafting.md#drafting_selection)
- [2D drafting: a long multiline text panned](../topics/2d-drafting-a-long-multiline-text-panned.md)
- [2D drafting: live previews of the running command › `drafting_preview`](../topics/2d-drafting-live-previews-of-the-running-command.md#drafting_preview)
- [2D drafting: the model space on a sheet](../topics/2d-drafting-the-model-space-on-a-sheet.md)
- [2D drafting: the model space on a sheet › `drafting_edit_viewport`](../topics/2d-drafting-the-model-space-on-a-sheet.md#drafting_edit_viewport)
- [2D drafting: details of a model space view](../topics/2d-drafting-details-of-a-model-space-view.md)
