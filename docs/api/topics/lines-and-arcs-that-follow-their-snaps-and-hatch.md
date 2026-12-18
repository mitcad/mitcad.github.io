# Lines and arcs that follow their snaps, and Hatch

A line or an arc drawn in a view (*Lines, arcs and texts outside the model*, commands-2.md) may refer to the points of the model its clicks snapped to, and follows them; a hatch fills a closed area of a view.

**References.** `add_drawing_annotation` of a `line` or an `arc` with a `view` takes `refs`: one per point of `points` (a line's two ends; an arc's centre, start and end), each the `pick` a `drawing_pick` with `"want": "snap"` answered for that click (an edge's end, a straight edge's middle, a circle's or an arc's centre: a pick with `point`, or an extreme point) or `null` where the click snapped to nothing or onto a centre line's foot (a pick alone does not find that again). Each given pick is checked on the view: refused when it is a whole edge or face ("its second end refers to a point of the model: …"), when the view does not show it, or when the point is not where it lies (an arc's end: not in its direction from the centre). The points are kept as before: where the item was drawn.

On every draw each reference is found again on its view (as an annotation's pick) and the item drawn there: a line's ends; an arc about its centre, its radius from its start point, its start and end angles from its start and end points (`end` gives the direction only). Points without a reference keep their view coordinates, so they still move, scale and turn with the view. A reference that is not found (its edge gone, or not seen by the view any more), or references that now fall together, leave the item drawn at its stored points, its entry `broken: true` with `error` and a warning notice in words ("the point its second end refers to is no longer in the view; it is drawn where it was placed"), and a line of the sheet's `warnings` (`line 4 on view 1: …`).

`edit_drawing_annotation` keeps the references when the pen changes. An item that refers is edited where it is drawn now: given new `points`, a point left where it was keeps its reference and a point moved drops its own, unless `refs` comes with the `points` (then those, checked as when added); a `move` (a drag of the whole item) drops them all. `refs` alone, on the sheet, or on a text or a hatch is refused. Paths and names of the references follow the design as annotations' picks do (an occurrence moved to another parent, a component's drawing copied).

**Hatch.** `"type": "hatch"` with a `view`, `at` (a sheet point inside the area), `angle` (45 (default) or 135 degrees) and `spacing` (paper mm, 0.5 to 20; default 2.5, section hatching's plain one): the area of the view around `at` that its visible edges (lines, arcs and circles as they are, polylines as lines, B-splines as themselves) and its own lines and arcs as drawn close, found with the sketches' region finder: the area the point lies in, its holes left out. The point is kept in the view's coordinates and the area found again on every draw, so it follows the design. Where no area closes around the point it is `broken: true` with "no closed area lies around its point: …" and listed beside the view. `edit_drawing_annotation` takes `angle`, `spacing`, `at` and `move`; `delete_drawing_annotation` deletes it. Refused: on the sheet ("a hatch is drawn in a view"), `points`, a pen, a text or a height, a spacing out of range, `angle` or `spacing` on anything else.

The `drawing` query lists a hatch in its file form with `view`, `label` (`hatch`) and `box`, and each line's and arc's references in its file form. Files: a line's `from_ref` and `to_ref`, an arc's `center_ref`, `start_ref` and `end_ref`, each left out when none (a file of before reads, draws and saves as it was; a file with references is not read by an older MitCad, `deny_unknown_fields`); a hatch `{"type": "hatch", "id": 7, "at": [x, y], "angle": 45, "spacing": 2.5}` in a view's `sketch`; a sheet's own `sketch` holds neither.

```json
{"cmd": "add_drawing_annotation", "drawing": "D1", "view": 1, "type": "line",
 "points": [[130, 165], [150, 135]],
 "refs": [{"body": "F2.b0", "edge": "E{…|…}", "point": "end"},
          {"body": "F2.b0", "edge": "E{…|…}", "point": "center"}]}
{"cmd": "add_drawing_annotation", "drawing": "D1", "view": 1, "type": "hatch",
 "at": [135, 160], "angle": 135, "spacing": 2.5}
```
