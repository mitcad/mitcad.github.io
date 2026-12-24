# A point that slides along a line to the grid

[`drawing_snap`](../topics/drawing-annotations-commands-and-queries.md#drawing_snap) of a `point` takes `slide`, a direction on the sheet (`[dx, dy]`, any length but none):

```json
{"query": "drawing_snap", "point": {"drawing": "D1", "at": [232.4, 177.1], "slide": [0, 1]}}
```

While the drawing's Snap to Grid is on and the query is not `free`, the point stays on the line through `at` along that direction and goes to the nearest place on it where the coordinate that changes most along the direction (x where both change alike) lies on the grid, the sheet's or that of `view`: along the sheet's y the nearest grid y, `at`'s x kept; on a diagonal through a grid point the nearest grid point on it. Answer as for any point: `{"at": [232.4, 175], "snapped": true, "grid": 5}`; while Snap to Grid is off or `free`, `at` as given with `"snapped": false`. Refused in words: `slide` with `along` (*a point to snap keeps one coordinate or slides along a direction, not both*) and a direction without a length (*the direction a point to snap slides along has a length*).

The application asks it for a section's line on the sheet's grid, near no point of its parent: an end turned onto a multiple of 45 degrees from the corner before it (`slide` the line's direction), an offset section's end along its leg and a leg's middle across the leg; a point of the line that is not turned asks without `slide`. `add_drawing_view` and `edit_drawing_view` take the section's `line` or `path` exactly as given.

The application: app/COMMANDS.md.
