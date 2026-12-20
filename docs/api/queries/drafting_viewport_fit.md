# `drafting_viewport_fit`

Gives the scale (sheet millimetres per model millimetre) and the place at which a window of a drawing's model space fits a frame on a sheet, as drafting_add_viewport's fit takes it, without changing the design.

A query of [2D drafting: the model space on a sheet › `drafting_viewport_fit` query](../topics/2d-drafting-the-model-space-on-a-sheet.md#drafting_viewport_fit-query). Asked as `{"query": "drafting_viewport_fit", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "frame": [
    [
      20,
      20
    ],
    [
      400,
      277
    ]
  ],
  "query": "drafting_viewport_fit",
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

## Refusals and errors

- Refused as the command is for a window or frame of no size.

## In the reference

```json
{"query": "drafting_viewport_fit", "drawing": "D1",
 "window": [[0, 0], [200, 100]], "frame": [[20, 20], [400, 277]]}
```

The scale and place a window takes fitted into the frame, as `drafting_add_viewport`'s `fit` makes it, for a preview of Fit: `scale`, `place` and `frame` (the frame made, two corners). Refused as the command is for a window or frame of no size.
