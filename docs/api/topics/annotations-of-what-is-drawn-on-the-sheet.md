# Annotations of what is drawn on the sheet

The lines, arcs and circles drawn on a sheet (its sketch items, a rectangle's four sides, a circle an arc of a whole turn) are picked, snapped to and dimensioned as a view's edges are. Such an annotation belongs to the sheet, not to a view.

**Picks.** A drawn pick is `{"item": <id>}` (the line, arc or circle whole) or `{"item": <id>, "point": "start" | "end" | "center"}` (a line's or an arc's end, a circle's or an arc's center; a line's `center` is its middle). A circle has no ends.

**`drawing_pick` with `"view": 0`** answers on what is drawn on the sheet (`pick` and `tangent` are refused there):

```json
{"query": "drawing_pick", "drawing": "D1", "sheet": 0, "view": 0,
 "at": [60, 40.4], "want": "dimension"}
```

answers `{"view": 0, "pick": {"item": 1}, "seen": "line", "at": [60, 40], "items": [...], "drawn": "line", "drawn_item": "line"}`, with `alone` (and `next`, the words of what comes after) for the Dimension tool's Auto. A point within reach (an end, a center) is taken before the curve it is on, where `want` takes points; `"want": "point"` takes a circle's center by its rim. `drawn` says what was found: `end`, `middle`, `center`, `line`, `arc` or `circle`. Nothing in reach: `"pick": null`.

With `"want": "snap"` it answers the point a tool's click snaps to: ends and corners, a line's middle, a circle's or an arc's center and quadrants (`end`, `middle`, `center`, `quadrant`), where two drawn curves cross or one crosses a view's visible edge (`intersection`), else the nearest point on a curve (`nearest`). `"except": [<ids>]` leaves the items out (the ones being dragged).

**`add_drawing_annotation`** without a `view` (or with `"view": 0`), on a `sheet`, of the type `dimension`, `linear`, `angle`, `radius`, `diameter`, `center_mark` or `centerline`, takes drawn picks, or sheet points `[x, y]` found as `drawing_pick` finds them:

```json
{"cmd": "add_drawing_annotation", "drawing": "D1", "sheet": 0,
 "type": "dimension", "picks": [{"item": 1}], "at": [60, 30]}
```

- `dimension` (Auto): one line, its length (kept as its two ends); one arc, its radius; one circle, its diameter; two crossing lines, their angle; otherwise the distance between the two picks. `along` (`horizontal`, `vertical`, `aligned`) as for a view's dimensions; by default the place `at` chooses it.
- `angle` needs two lines that are not parallel; `radius`, `diameter` and `center_mark` a circle or an arc (its center pick counts); `centerline` two parallel lines or two circles.
- Refused in words: nothing drawn at a point ("nothing drawn on the sheet there: …"), a drawn pick together with a view's pick, a point alone, picks that make no such annotation.
- The undo label: `Add dimension <id> to <drawing>`.

**`edit_drawing_annotation`** of one takes `picks`, `color`, `along`, the value's format and tolerance, `line_offset`, `text_offset`, `height`, `at`, `shift`, `supplementary` and the dimension's own fields of a view's dimension; others are refused in words ("… has a value's format, a tolerance, a height, a color and a place only").

**Following.** The annotation is laid out from its items each time: a line's ends moved, a rectangle's corner dragged or a circle's radius changed change it. Deleting an item deletes the annotations that pick it; copying annotations without the items they pick is refused; a copied sheet or pasted items carry them with fresh ids. The sheet's entry in the `drawing` query lists it with `"view": null`, its `drawn` picks, `value`, `label` and `box`; an item gone leaves it `broken` with the error in words.

File form: the sheet's `drawn_annotations`, each `{"drawn": [<drawn picks>], "annotation": {<a view annotation without picks>}}`; files without it read as before.

The application: app/COMMANDS.md.
