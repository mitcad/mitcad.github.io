# `drafting_edit_viewport`

Changes a model space viewport of a sheet, one undo step (Edit Model Space View): window (a new window, the scale kept: the frame follows about its place), scale (the window kept, the frame follows), zoom (a factor about the window's middle, the frame kept), pan (moves the window by model units), frame (a new frame on the sheet, the scale kept: the window follows, the model staying where it is on the sheet), place (moves the frame's middle), show_frame (false hides the frame's outline on the sheet, in prints, PDF and SVG, a DXF or DWG file writing it on Defpoints; true shows it again; alone its undo step is Hide or Show Model Space View Frame). A viewport whose display is locked refuses window, scale, zoom, pan and frame; place and show_frame change it. Its paper space VIEWPORT follows. Result as drafting_add_viewport's, with show_frame.

A command of [2D drafting: the model space on a sheet › `drafting_edit_viewport`](../topics/2d-drafting-the-model-space-on-a-sheet.md#drafting_edit_viewport). Run as `{"cmd": "drafting_edit_viewport", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `view` | integer |  |  | yes | The model space viewport's view id |
| `anchor` | object |  |  | no | Instead of place or frame: the view moved, after the other changes, so that a point of the model space lies on a sheet point |
| `frame` | array of array of number | mm |  | no | A new frame on the sheet (two opposite corners, millimeters) |
| `pan` | array of number |  |  | no | Moves the window by these model units |
| `place` | array of number | mm |  | no | A new place of the frame's middle on the sheet, millimeters |
| `scale` | number or string | mm |  | no | A new scale, sheet millimeters per model millimeter (0.1 is 1:10); or "sheet": the sheet's scale, followed as it changes |
| `sheet` | integer |  |  | no | The sheet (from 0) the view is on; found by view when left out |
| `show_frame` | boolean |  |  | no | Show Frame: false hides the frame's outline on the sheet and in prints and files, true shows it again |
| `window` | array of array of number |  |  | no | A new window of the model space (two opposite corners, the drawing's unit) |
| `zoom` | number |  |  | no | Zooms about the window's middle by this factor: 2 shows half the window twice as large |

## Example

```json
{
  "cmd": "drafting_edit_viewport",
  "drawing": "D1",
  "scale": 0.2,
  "view": 1
}
```

```json
{
  "cmd": "drafting_edit_viewport",
  "drawing": "D1",
  "frame": [
    [
      100,
      100
    ],
    [
      160,
      140
    ]
  ],
  "view": 1
}
```

```json
{
  "cmd": "drafting_edit_viewport",
  "drawing": "D1",
  "pan": [
    10,
    0
  ],
  "view": 1,
  "zoom": 2
}
```

## Refusals and errors

- **Display Locked** refuses `window`, `scale`, `zoom`, `pan` and `frame` in words (unlock it in the frame's Properties first); `place` moves a locked view.
- Refused in words as it is, and for a view that is not a model space viewport, nothing to change, a hidden view.
- A viewport whose display is locked refuses window, scale, zoom, pan and frame; place and show_frame change it.

## In the reference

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

## Also described in

- [Views at the sheet's scale](../topics/views-at-the-sheets-scale.md)
- [Leaders and offsets between a sheet's views › `drafting_viewport_snap` query](../topics/leaders-and-offsets-between-a-sheets-views.md#drafting_viewport_snap-query)
- [2D drafting › The drafting view › `drafting_view`](../topics/2d-drafting.md#drafting_view)
- [2D drafting: details of a model space view](../topics/2d-drafting-details-of-a-model-space-view.md)
