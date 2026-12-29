# `drafting_viewport_curve`

Gives the line, arc, circle or polyline segment of the 2D drafting that a click on a model space view of a sheet picks, a block reference's contents too, as projecting it into a drawing sketch takes it, and where the sheet shows it.

A query of [Drawing sketches on a model space view › `drafting_viewport_curve` query](../topics/drawing-sketches-on-a-model-space-view.md#drafting_viewport_curve-query). Asked as `{"query": "drafting_viewport_curve", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "at": [
    175,
    170
  ],
  "drawing": "D1",
  "query": "drafting_viewport_curve",
  "view": 1
}
```

## Refusals and errors

- Refused for a view that shows no 2D drafting.

## In the reference

The drafted line, arc, circle or polyline segment a click on a model space view picks, as `project` takes it, for a pointer over the sheet:

```json
{"query": "drafting_viewport_curve", "drawing": "D1", "view": 1, "at": [175, 170]}
```

Its answer for a line of a block reference:

```json
{"drawing": "D1", "sheet": 0, "view": 1,
 "drafted": {"entity": "2F", "references": [{"reference": "3A"}]},
 "seen": "line", "items": [{"line": [[160, 170], [190, 170]]}]}
```

- `at`: the click, sheet millimetres; `reach`: how far from it a curve is taken, paper millimetres (3 when left out).
- `drafted`: what names it, null with nothing there (then no `seen` and no `items`). `seen`: `line`, `arc` or `circle`. `items`: the curve on the sheet, as `drawing_pick` marks an edge.
- Refused for a view that shows no 2D drafting.

The application: its command note.

## Also described in

- [2D drafting: the model space on a sheet](../topics/2d-drafting-the-model-space-on-a-sheet.md)
