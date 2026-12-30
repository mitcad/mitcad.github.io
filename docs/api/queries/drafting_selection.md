# `drafting_selection`

Gives the selection of a drawing's model space or a sheet's paper space (count, handles, previous, whether a running command asks for it), the selected entities' grips (up to 100 entities) and, for a window and pixel size, their highlight as the view draws them.

A query of [2D drafting › Selection and grips › `drafting_selection`](../topics/2d-drafting.md#drafting_selection). Asked as `{"query": "drafting_selection", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "pixel": 0.5,
  "query": "drafting_selection",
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
{"query": "drafting_selection", "drawing": "D1",
 "window": [[0, 0], [400, 300]], "pixel": 0.5}
```

- `drawing`, `sheet` as above. What is gone or can no longer be selected leaves the selection once after each change of the design (the selection is walked, not the space).
- Answer: `drawing`, `count`, `handles`, `previous`, `selecting`; `grips` (`handle`, `at`, `kind`: `end`, `mid`, `center`, `quadrant`, `vertex`, `control`, `insertion`, and a dimension's `definition` and `text`) when at most 100 entities are selected; with `window` and `pixel`, the `highlight` of the selected entities the window shows as `drafting_view` draws them (`lines`, `fills`, `bands`, `dots`, `texts`, in one group: the view paints it in its selection color; a wide polyline with the line along its middle too), how many it `drawn` (at most 10 000) and `more` when some were left out.

## Also described in

- [2D drafting › Model space and paper spaces › `drafting_pick`](../topics/2d-drafting.md#drafting_pick)
- [2D drafting: live previews of the running command › `drafting_preview`](../topics/2d-drafting-live-previews-of-the-running-command.md#drafting_preview)
