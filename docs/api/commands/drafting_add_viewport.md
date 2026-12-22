# `drafting_add_viewport`

Puts a window of a drawing's 2D model space on a sheet as a model space viewport, one undo step (Add Model Space View): the window at a scale (sheet millimetres per model millimetre, 0.1 is 1:10) with its frame's middle at place (the sheet's middle when left out), or fitted into a frame on the sheet (fit: the largest scale at which it fits, in the frame's middle); give scale or fit. Its frame is a paper space VIEWPORT on layer (the current layer when left out), written to DXF and DWG as a file's own viewport.

A command of [2D drafting: the model space on a sheet › `drafting_add_viewport`](../topics/2d-drafting-the-model-space-on-a-sheet.md#drafting_add_viewport). Run as `{"cmd": "drafting_add_viewport", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `sheet` | integer |  |  | yes | The sheet (from 0) the view goes on |
| `window` | array of array of number |  |  | yes | Two opposite corners of the window of the model space it shows, in the drawing's unit |
| `fit` | array of array of number | mm |  | no | Instead of scale: two opposite corners of a frame on the sheet, millimetres, into which the window is fitted |
| `layer` | string |  |  | no | The paper space layer of its frame, by name (any case) or handle |
| `place` | array of number | mm |  | no | The frame's middle on the sheet, millimetres, with scale; the sheet's middle when left out |
| `scale` | number | mm |  | no | Sheet millimetres per model millimetre: 0.1 is 1:10, 2 is 2:1 |

## Example

```json
{
  "cmd": "drafting_add_viewport",
  "drawing": "D1",
  "place": [
    210,
    148.5
  ],
  "scale": 0.1,
  "sheet": 0,
  "window": [
    [
      0,
      0
    ],
    [
      200,
      100
    ]
  ]
}
```

```json
{
  "cmd": "drafting_add_viewport",
  "drawing": "D1",
  "fit": [
    [
      20,
      20
    ],
    [
      400,
      277
    ]
  ],
  "sheet": 0,
  "window": [
    [
      0,
      0
    ],
    [
      200,
      100
    ]
  ]
}
```

## Result

drawing, sheet, view, handle (the frame's VIEWPORT), window, scale, place, frame (two corners, sheet millimetres), locked.

## Refusals and errors

- Refused in words: a window or frame of no width or height, a number that is not finite, a scale or a fit that is not positive, both or neither of `scale` and `fit`, `place` with `fit`, a sheet the drawing lacks, a layer it lacks, a drawing without 2D drafting (nothing drawn in it yet) or whose 2D drafting is not read (its files missing).

## In the reference

```json
{"cmd": "drafting_add_viewport", "drawing": "D1", "sheet": 0,
 "window": [[0, 0], [200, 100]], "place": [210, 148.5], "scale": 0.1}
{"cmd": "drafting_add_viewport", "drawing": "D1", "sheet": 0,
 "window": [[0, 0], [200, 100]], "fit": [[20, 20], [400, 277]]}
```

- `sheet` (from 0), `window`: two opposite corners of the model space (the drawing's unit), in any order.
- `scale` (a positive number) with `place` (the sheet's middle when left out), or `fit`: two opposite corners of a frame on the sheet; the window takes the largest scale at which it fits the frame, its place the frame's middle (the frame made is the window's shape, inside the one given). One of `scale` and `fit`; `place` only with `scale`.
- `layer`: the frame's `VIEWPORT`'s layer, by name or handle; the current layer (`CLAYER`) when left out. It takes the other properties new entities take.
- One undo step, `Add Model Space View`. Answer: `drawing`, `sheet`, `view` (the view's id), `handle` (its `VIEWPORT`'s), `window` (two corners, the least first), `scale`, `place`, `frame` (two corners, sheet millimetres), `locked` (Display Locked) and `show_frame` (Show Frame, below).
- Refused in words: a window or frame of no width or height, a number that is not finite, a scale or a fit that is not positive, both or neither of `scale` and `fit`, `place` with `fit`, a sheet the drawing lacks, a layer it lacks, a drawing without 2D drafting (nothing drawn in it yet) or whose 2D drafting is not read (its files missing).

## Also described in

- [2D drafting › `drafting_view`](../topics/2d-drafting.md#drafting_view)
- [2D drafting: the model space on a sheet › `drafting_edit_viewport`](../topics/2d-drafting-the-model-space-on-a-sheet.md#drafting_edit_viewport)
- [2D drafting: the model space on a sheet › `drafting_viewport_fit` query](../topics/2d-drafting-the-model-space-on-a-sheet.md#drafting_viewport_fit-query)
