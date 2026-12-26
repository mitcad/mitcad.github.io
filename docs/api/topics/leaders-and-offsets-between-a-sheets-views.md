# Leaders and offsets between a sheet's views

A sheet's **links** hold what two of its views show together: a design view of the model and a model space view of the 2D drafting (Plot to Sheet, Model Space View), two of either, or one of them and the sheet. A **linked leader** points from a symbol of the drafting at a part of the model (or the other way): a thin line from its second point to an arrowhead on its first, with its text, if it has one, beside the second. An **offset** places one view by another: its second point's view moves along the sheet's x or y so that the second point lies the offset's distance from the first, and stays so whenever the drawing changes (after every command, within that command's undo step: the first reference stays, the second view follows it). Two offsets of a view, one along x and one along y, hold it in place. A dimension placed between views measures them as before and moves nothing.

Each point is one of:

- a **design view's pick** (`{"view": 1, "pick": {…}}`, as the `drawing_pick` query answers it, a point along a centerline too), or a click on it (`{"view": 1, "at": [x, y]}`: the pick nearest it); found again through the view's projection whenever it is used, so it follows the model and the view;
- a **point of the drafting** a model space view shows: a drafted item of the model space by its handle and its point there (`{"view": 2, "entity": "2A", "point": [x, y]}`, the drawing's unit), or a click on the view (`{"view": 2, "at": [x, y]}`: the drafting's snap point nearest it, as `drafting_viewport_snap` finds it). Block references count with the entities of their blocks. The point is kept in the item's own frame (a block reference's block, a text's insertion point, another item's lower left corner), so that it follows the item when it is moved, and a block reference's when it is turned or scaled; it must lie inside what the view shows;
- a **point of the sheet** (`{"at": [x, y]}`, sheet millimetres).

An offset's **distance** is a length of its first point's space: the drafting's unit at its model space view's scale (at 1:10 a plan's 1000 mm is 100 mm on paper), the model's millimetres at a design view's scale, paper millimetres on the sheet; signed, from the first point to the second along the axis. Changing the first view's scale changes the paper distance; the second view follows. `drawing_link_distance` writes and reads it in the units and format of that space.

A link whose view or item is gone, hidden, or outside what its view shows, is kept and said to be lost (`drawing_links`, the `drawing` query's sheet warnings): nothing moves and no other item is taken. An offset that cannot hold (its view kept in line with its parent along that axis, or offsets that contradict one another) is said so too.

## `add_drawing_link`

```json
{"cmd": "add_drawing_link", "drawing": "D1", "sheet": 0, "type": "leader",
 "first": {"view": 1, "at": [120, 140]},
 "second": {"view": 2, "entity": "2A", "point": [10, 5]}, "text": "V1"}
{"cmd": "add_drawing_link", "drawing": "D1", "sheet": 0, "type": "offset",
 "first": {"view": 2, "entity": "2A", "point": [0, 0]},
 "second": {"view": 1, "at": [120, 140]}, "axis": "x", "distance": 1000}
```

- `type`: `leader` or `offset`; `first` and `second` the two points as above, on views of `sheet`.
- A leader: `text` (optional), no `axis` or `distance`.
- An offset: `axis` (`x` or `y`) and `distance`; left out, the distance there is now (a view dropped in place and then held there). Its second point is on the view it moves, not on the first point's view.
- Refused in words: an offset of a view kept in line with its parent along that axis (a projected view beside or above it: hold it along the other axis or turn its alignment off), one held along that axis by another offset already, an offset whose first point would move with the view it moves (the view itself, a view from it, or one held to it), a point that is not found (nothing to hold on to near a click, an item gone, a point outside the view's window).
- One undo step, `Add Linked Leader` or `Add Offset`; the view moved by the offset with it. Answer: `drawing`, `sheet`, `link` (its id, the drawing's own, apart from its annotations' and views') and `entry` (as `drawing_links` lists it).

## `edit_drawing_link`

```json
{"cmd": "edit_drawing_link", "drawing": "D1", "link": 1, "distance": 1200}
{"cmd": "edit_drawing_link", "drawing": "D1", "link": 2, "text": ""}
```

`first`, `second` (picked again), a leader's `text` (an empty one takes it away), an offset's `axis` and `distance`; at least one. The view moves to hold the offset as edited. One undo step, `Edit Linked Leader` or `Edit Offset`. Refused as `add_drawing_link` is, and for an axis or a distance of a leader, a text of an offset.

## `delete_drawing_link`

```json
{"cmd": "delete_drawing_link", "drawing": "D1", "link": 1}
```

Removes it; the views stay where they are. One undo step, `Delete Linked Leader` or `Delete Offset`. Answer: `drawing`, `sheet`, `deleted`.

## `drawing_links` query

```json
{"query": "drawing_links", "drawing": "D1", "sheet": 0}
```

The sheet's leaders and offsets (`links`), each as it is kept (`id`, `type`, `first`, `second`, `text`, `axis`, `distance`) with `ends` (its two points on the sheet now, sheet millimetres, `null` for one lost), an offset's `scale` (paper millimetres per unit of its distance), `paper` (its distance on the paper) and `measured` (the distance there is now, in its unit), `held` and, when it is false, `error` (why: lost, or not holding).

## `drawing_link_distance` query

```json
{"query": "drawing_link_distance", "drawing": "D1", "link": 1, "text": "12'6\""}
{"query": "drawing_link_distance", "drawing": "D1", "sheet": 0,
 "first": {"view": 2, "entity": "2A", "point": [0, 0]},
 "second": {"view": 1, "at": [120, 140]}, "axis": "x"}
```

An offset's distance as the space it is measured in writes it, and one typed as it is read there: of an offset of the drawing (`link`: the distance it holds), or of one to be made (`first`, `second` and `axis` as `add_drawing_link` takes them: the distance there is now). Changes nothing. Answer:

- `distance`: in the offset's own measure, as the commands take it (the drafting's unit from a plan, the model's millimetres from a design view, paper millimetres from the sheet);
- `shown`: written so that it can be typed again: from a plan in the drawing's drafting unit and length format (`12'-6"`), from a design view in the design's length unit and Length Display, from the sheet as decimals of the drawing's Paper Units, else the sheet's Units, else the design's;
- `unit`: the unit a plain number is typed in there (`inches`, `millimeters`, …);
- `typed`, with `text`: the distance typed, in the same measure as `distance`; `null` for a text that is no length. Read as the drafting commands read a length: a number or a fraction in that unit, or feet and inches in any (`12'6"`, `1'-6 1/2"`, `6"`), signed.

Refused for a leader, which has no distance, and where a point is not found.

## `drafting_viewport_snap` query

```json
{"query": "drafting_viewport_snap", "drawing": "D1", "view": 2, "at": [150, 120]}
```

The point of the drafting a click on a model space view takes, as a link's point does: the nearest end, middle, centre, quadrant, node, crossing or insertion point of the drafting it shows (the entities of block references too, not those on a layer the view freezes) within `aperture` paper millimetres (2 when left out). Answer: `entity` (the drafted item's handle; a block reference's own for a point of its block; `null` where nothing is near), `point` (the model space point, the drawing's unit), `at` (where it is on the sheet) and `snap` (its object snap). Refused for a view that shows no drafting.

A model space view is placed by one of its points too: `anchor` (`{"model": [x, y], "at": [x, y]}`) of `drafting_add_viewport` and `drafting_edit_viewport` puts that point of the model space on that sheet point, instead of the view's middle on `place` ([the model space on a sheet](../topics/2d-drafting-the-model-space-on-a-sheet.md)). It places once: the view can be moved freely afterwards, unless an offset holds it.

The application: app/COMMANDS.md.

## Circles seen tilted

A circle or an arc whose plane is neither square to the line of sight nor along it (any circle of an isometric view that is not square to it, a hole in an inclined face) is drawn as an ellipse, or an arc's part of one, and seen as that ellipse (`SeenEllipse`; a plane within 1e-4 of the line of sight, as a sine, is edge on):

- **Picked** on the ellipse, all the way round, within the reach of an edge ([What a click picks](../topics/annotations-on-drawing-views.md#what-a-click-picks)); an arc only where it is drawn. A click inside the ellipse, on its long axis too, is not on it.
- **Marked** by the ellipse: `drawing_pick` answers `"seen": "circle"` and one item, `{"polyline": [[x, y], …], "closed", "pen"}`: points of the outline whose chords lie within 0.01 mm of paper of it, `closed` true for a whole circle (its first point is not repeated) and false for an arc, from one end to the other. Its centre is not among the `items`.
- **Leaders** (a note's or a balloon's arrow, a datum label's triangle) stand on the outline, at its point nearest the click, and slide along it.
- **Radii and diameters** keep the circle's true size and lie along the ellipse's long axis, where the diameter is seen at full length. A tangent or an extreme point of it is an end of that axis.
- **Edit Line** finds the ellipse's lines as the edge's.
- It counts by its centre in a centerline, makes no angle, and takes no crossing with another edge.
