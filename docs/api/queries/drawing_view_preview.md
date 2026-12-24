# `drawing_view_preview`

Works out the view an add_drawing_view command would add, placed as the command places it, and gives its place, scale, box and visible lines without changing the design.

A query of [Previews of views being placed](../topics/previews-of-views-being-placed.md). Asked as `{"query": "drawing_view_preview", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "cached": false,
  "command": {
    "at": [
      200,
      120
    ],
    "cmd": "add_drawing_view",
    "drawing": "D1",
    "on_grid": true,
    "parent": 1,
    "type": "projected"
  },
  "limit": 20000,
  "pixel": 0.25,
  "query": "drawing_view_preview"
}
```

## Refusals and errors

- `command`: the `add_drawing_view` command, with `at`; refused for any other command (`drawing_view_preview previews an add_drawing_view`) and as the command itself is refused (a cut sheet, a linked view's parent, nothing of the design shown, …).

## In the reference

The `drawing_view_preview` query answers the view an `add_drawing_view` command would add, worked out and placed exactly as the command does it (the same code: its subject, direction or camera, frame, explode, style, scale with `"fit"`, a projected view's side from `at`, a section's plane, a detail's circle, an auxiliary view's edge, `on_grid` and the alignment with its parent), without keeping anything: no view, no undo step. The application draws it under the pointer while a view tool places a view.

```json
{"query": "drawing_view_preview",
 "command": {"cmd": "add_drawing_view", "drawing": "D1", "type": "projected", "parent": 1,
             "at": [200, 120], "on_grid": true},
 "pixel": 0.25, "limit": 20000, "cached": false}
```

- `command`: the `add_drawing_view` command, with `at`; refused for any other command (`drawing_view_preview previews an add_drawing_view`) and as the command itself is refused (a cut sheet, a linked view's parent, nothing of the design shown, …).
- `pixel` (sheet mm, 0.2 when left out, above zero): the lines' points lie that close to their curves, points closer than it to the one kept before are merged, and a line inside one pixel is left out. `limit` (20 000 when left out): past that many points the shortest lines are left out (`thinned`).
- `cached`: only from the projection cache; `{"uncached": true}` when the view (or a view it comes from) would need the kernel, which is not asked. The application asks so first, then without it in a job.

The answer: `drawing`, `sheet`, `view` (the id it would get), `type`, `place` (its place, as the command would keep it), `scale` (sheet mm per model mm), `box` (its box on the sheet, two corners), `lines` (its visible edges and its cut faces' outlines, each a polyline of sheet points relative to `place`; no hidden edges, no shading), `points`, `thinned`, `offset` (its place before the grid and its line, less `at`), `motion` (`free`; `along`, with `along` a unit direction on the sheet: kept in line with its parent, it moves along the line through `place` only; `fixed`: a revolved cross-section on its line), `grid` (the step its place was snapped to, when it was), a projected view's `side`, and `projections` as a drawing command's.

**Moved without asking again.** For another `at` with the same key (the command's other fields; for a projected view the same `side`, for an auxiliary view the same side of its edge) the view lands at `at + offset`, on the grid of step `grid` through the sheet's origin when the answer has one, then on the line through `place` along `along` (`motion: along`) or at `place` (`fixed`): where `add_drawing_view` puts it, with the same `lines` about its place. The projection's cache key has no place in it, so asking again at another point, and the command after the preview, project nothing again (the projections say `cached`). Nothing of the sheet is shaded for a preview: shading is no part of a projection's key.

## Also described in

- [Snap to Grid for a new view's place and a viewing arrow](../topics/snap-to-grid-for-a-new-views-place-and-a-viewing-arrow.md)
