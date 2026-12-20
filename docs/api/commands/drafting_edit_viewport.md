# `drafting_edit_viewport`

Changes a model space viewport of a sheet, one undo step (Edit Model Space View): window (a new window, the scale kept: the frame follows about its place), scale (the window kept, the frame follows), zoom (a factor about the window's middle, the frame kept), pan (moves the window by model units), frame (a new frame on the sheet, the scale kept: the window follows, the model staying where it is on the sheet), place (moves the frame's middle). A viewport whose display is locked refuses window, scale, zoom, pan and frame; place moves it. Its paper space VIEWPORT follows. Result as drafting_add_viewport's.

A command of [2D drafting: the model space on a sheet › `drafting_edit_viewport`](../topics/2d-drafting-the-model-space-on-a-sheet.md#drafting_edit_viewport). Run as `{"cmd": "drafting_edit_viewport", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `view` | integer |  |  | yes | The model space viewport's view id |
| `frame` | array of array of number | mm |  | no | A new frame on the sheet (two opposite corners, millimetres) |
| `pan` | array of number |  |  | no | Moves the window by these model units |
| `place` | array of number | mm |  | no | A new place of the frame's middle on the sheet, millimetres |
| `scale` | number | mm |  | no | A new scale, sheet millimetres per model millimetre (0.1 is 1:10) |
| `sheet` | integer |  |  | no | The sheet (from 0) the view is on; found by view when left out |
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
- A viewport whose display is locked refuses window, scale, zoom, pan and frame; place moves it.

## In the reference

```json
{"cmd": "drafting_edit_viewport", "drawing": "D1", "view": 1, "scale": 0.2}
{"cmd": "drafting_edit_viewport", "drawing": "D1", "view": 1,
 "frame": [[100, 100], [160, 140]]}
{"cmd": "drafting_edit_viewport", "drawing": "D1", "view": 1, "pan": [10, 0], "zoom": 2}
```

- `view`: the model space viewport by its view id; `sheet` (optional) must be its sheet.
- What changes, in this order: `window` (a new window, the scale kept: the frame grows or shrinks about the place), `scale` (the window kept: the frame grows or shrinks about the place), `zoom` (a positive factor about the window's middle, the frame kept: 2 shows half the window twice as large), `pan` (`[dx, dy]` model units: the window moves so, the model the other way on the sheet), `frame` (two corners of a new frame on the sheet, the scale kept: the window becomes what the new frame covers, so the model stays where it is on the sheet and the place becomes the frame's middle), `place` (moves the frame, and the model in it, to a new middle). At least one; `frame` with neither `window` nor `place`.
- **Display Locked** refuses `window`, `scale`, `zoom`, `pan` and `frame` in words (unlock it in the frame's Properties first); `place` moves a locked view.
- The view's `VIEWPORT` follows (its middle, width, height, view middle and view height); a view without one (a sheet whose `VIEWPORT`s were erased) gets one, as `drafting_add_viewport` makes it.
- One undo step, `Edit Model Space View`. Answer as `drafting_add_viewport`'s. Refused in words as it is, and for a view that is not a model space viewport, nothing to change, a hidden view.
