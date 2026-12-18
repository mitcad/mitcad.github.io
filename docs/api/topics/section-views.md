# Section views

A section view (`"type": "section"`, [Views](../topics/views.md) lists its fields when added) shows its parent's subject cut by a plane through a line drawn on the parent and the parent's direction. Its cutting line may have more than one leg (an offset or an angled section); it is a **section view** (what lies in the cutting plane, hatched, and what is seen behind it) or a **cross-section** (only what lies in the plane), and a cross-section is **removed** (a view of its own) or **revolved** onto its line. It cuts the whole plane or only along its line. Its line, arrows and letters are drawn on the parent; the letters' height is the drawing's View Label Height ([Drawing settings](../topics/drawing-settings.md)).

## The cutting line

`add_drawing_view` with `"type": "section"` takes `line` (two sheet points on the parent) or `path` (three sheet points or more on the parent) with `cut`; giving both `line` and `path` is refused.

- `"cut": "offset"` (Offset Section, the default with `path`): legs along the line at different depths, joined by jogs across it. The corners are squared to the first leg (each step taken along or across it, steps the same way joined, jogs at the ends left out); at least two legs along the line, running one way, are needed (`an offset section has legs along its line at two depths at least, joined across it`).
- `"cut": "angled"` (Angled Section): exactly three corners, the start, the bend and the end, the legs at an angle of a degree or more (`an angled section's legs meet at an angle`).

The section's `origin` is the first corner, its `normal` the first leg's (turned as for `line`, `flip` the other way), `span` the corners' run along the line.

**Stored.** A section with a path keeps in its `kind` `path: {"kind": "offset" | "angled", "corners": [[x, y, z], …]}` in the model's coordinates (the parent's turns and frame changes carry them as they carry the plane). A straight section has no `path`; a file without it reads as a straight section.

An offset section's legs each clip their stretch and cut their stretch of their plane; an angled section's shape is split by the plane halving the legs' angle, each side cut by its own leg, the second side turned about the bend axis into the first leg's plane. Lines on a jog's or the bend's line in the view with cut faces on both sides are left out. An offset section cuts bodies with surfaces only, as a section limited to its line does.

**Mark.** The cutting line is drawn on the parent as a chain line through the corners, thick at its ends and 3 mm along both legs at each corner. A section of the whole plane runs its line (its end legs, for a path) across the whole parent view's box; a section limited to its line runs it along the line as drawn. The arrows stand `ARROW_REACH` (6 mm) beyond the line's ends on the sheet, plus their own offsets; an angled section's second arrow looks square to its own leg.

**Editing a section's line and arrows.** `edit_drawing_view` on a section takes:

- `line: [[x, y], [x, y]]`: its line drawn again straight (sheet points on the parent); `path` (with `cut`, the section's own kind, or `offset` when left out): drawn again with more legs; an offset path is squared along its line as it runs. The view keeps its id, letter, label, hatching, details and annotations (picks that are gone are broken); it keeps looking the way it looked (its new normal on its old normal's side), and its letters and arrows keep their offsets. Undo step `Edit the section line of view N of D`.
- `arrow_move: {"end": 0 | 1, "by": mm}`: an arrow moved along its end leg on the sheet (away from the view positive), its letter following; never closer than the end of the cut (`-ARROW_REACH`). `arrow_reset: 0 | 1` puts it back. Kept in the view's `arrow_offsets` (sheet mm, the line's start's first; left out when both are zero); nothing is projected again. Undo steps `Move an arrow of view N of D`, `Reset an arrow of view N of D`. Refused on other views (`only a section view has arrows on a cutting line`); an auxiliary view's viewing arrow takes the same fields with end 0 ([Views](../topics/views.md)).
- `flip`: a section with a path keeps its corners, letters and arrows at their own ends; a straight one swaps them.

The `drawing` query gives each section view `cut` (`straight`, `offset`, `angled`), `arrow_offsets`, and in the sheet's layout `cut_line`: `kind`, `corners` (the cut's corners on the sheet; a straight one's two ends as drawn), `ends` (where each arrow stands) and `outward` (each end leg's direction away from the view on the sheet).

## A section limited to its line

A section cuts the whole plane through its line unless it is limited to it: what lies on the normal's side goes across the whole part, however short the line drawn on the parent, and its mark runs across the whole parent view. `bounded` (`add_drawing_view`; when left out, the drawing's `sections_along_line`, [Drawing settings](../topics/drawing-settings.md), off unless set) limits it to its line: only what lies on the normal's side **and** within the line's stretch goes (the prism of that stretch of the plane along the normal, as deep as the part), and only that stretch of the plane is cut and hatched; the rest of the part stays whole and is drawn as seen. A flange cut along a radius from beyond its rim to near its middle shows the upper profile hatched and the lower half seen from outside, its holes hidden. The mark on the parent runs along the line as drawn. With a path, `bounded` limits the first leg to its start and the last to its end, else they run on across the parent.

`edit_drawing_view` takes `bounded` (true or false) for a section that has its line on a parent (`view 3 has no line on a parent view to limit its section to` otherwise); any other view refuses it (`view 1 has no section line`). The `drawing` query gives a section's `bounded`. A section without a parent (an export's) cannot be limited.

The projection cache keys on the bound, so a change of `bounded` projects again.

File: the view's `kind` has `"bounded": true`, left out when false; a section without it cuts the whole plane.

UI: Section View's option **Only Along the Line**, and the same check box in a section view's panel.

## Cross-sections

A section's type (ISO 128-44): a **section view**, what lies in the cutting plane (hatched) and what is seen behind it; or a **cross-section**, only what lies in the cutting plane: the cut faces, hatched as a section view's, and their outlines, nothing behind the plane. A cross-section is **removed** (a view of its own beside its parent, as a section view is) or **revolved**: turned a quarter about its line onto the parent and drawn there.

- `add_drawing_view` with `"type": "section"` takes `section_type` (`"view"`, the default, or `"cross_section"`) and `placement` (`"removed"`, the default, or `"revolved"`). A revolved section is a cross-section: `placement: "revolved"` alone makes one, and `"section_type": "view"` with it is refused (`only a cross-section is revolved onto its line`). A revolved section needs its line on a parent the parent sees edge on, and ignores `at`.
- `edit_drawing_view` takes the same two fields and changes the view in place (one undo step): its letter, line, hatching and annotations stay. `"section_type": "view"` makes a revolved section removed again; `"placement": "revolved"` makes the section a cross-section. A removed section made revolved goes onto its line; a revolved one made removed goes beside its parent as a new section would; a revolved section whose line is drawn again (`line`) is centred on it again. Another kind of view refuses them (`view N has no section type`).
- A removed cross-section may have a `path` of more than one leg: `add_drawing_view` with `"section_type": "cross_section"` and a `path` makes one, and `edit_drawing_view` with `"section_type": "cross_section"` makes a section view along such a line one (one undo step). A revolved cross-section is turned about its line, which is straight: `"placement": "revolved"` with a `path` is refused when added or edited (`a revolved cross-section is cut along a straight line, not one of more than one leg`), and the view stays as it was.
- The `drawing` query's section views carry `section_type` and `placement`.
- The file keeps them in the section's `kind` only when they are not the defaults: a section without them is a removed section view, and is written again as it was read.

Where the plane cuts no solid (a surface body, a mesh whose triangles do not close), the curves where it meets the faces are drawn. A shape the section leaves whole (`uncut`, [Section hatching per body](../topics/section-hatching-per-body.md)) gives its outline in the plane, not hatched.

So each leg's cut faces are drawn within the leg's stretch of the line, hatched, with their sides and nothing behind them: an offset section's legs each in its own plane parallel to the first, seen along the section's normal; an angled section's second leg turned about the bend into the first leg's plane. Where the line moves from one leg to the next (an offset section's jogs, an angled section's bend) no line is drawn across the cut, also for a shape the section leaves whole, which gives its outlines in the legs' planes, not hatched.

**A revolved section on the sheet.** Its axes are its plane turned a quarter about the line's direction (`normal x the parent's eye`), the side its eye is on towards the parent's eye, so that it reads on the parent as the plane turned onto it, not mirrored (`revolved_section_axes`). It takes its parent's scale, has no turn of its own and no label (one given in `label` is written), and its line is not marked on the parent (no arrows or letters). The axis it turns about runs along its line through the plane's `origin`; when the section is made revolved, `origin` is moved along the parent's direction into the middle of the cut faces' depth, so that the section lies centred on its line. Its anchor is that point in its own coordinates, and its place the parent's sheet point of it: it is put there whenever the sheet's views are aligned, and it moves, turns and scales with its parent. PDF, DXF and SVG draw it as the sheet does.

**Pens.** A revolved cross-section is drawn in continuous narrow lines (ISO 128-44: it lies over its parent's lines): the wide pen its outlines would take is the narrow one (set for a revolved view by `line_pens`); a pen the view's own line choices give an edge or a body ([Line styles in drawing views](../topics/line-styles-in-drawing-views.md)) still applies. A removed cross-section keeps the wide pen.

## A fillet's cut in a section through its axis

A section whose plane runs through a torus face's axis (a fillet round a turned part, between a bore and a shoulder; within 0.001 mm of the axis, the planar cut lines' tolerance) cuts the face along a circle of its tube's radius on each side of the axis; a section cuts a sphere face along a circle (the sphere's radius through its centre, smaller off it). Where the cut faces' outlines run along such a circle, its pieces are picks of the section view (`drawing_pick`, a dimension's clicks), as a planar face's cut line pieces are:

- `{"body", "face", "on_cut": [a, b]}`: the piece whole, seen end on as an arc of the circle (a whole circle where nothing breaks it). `on_cut` is the piece's middle in the face's own coordinates: on a torus the angle round its axis (radians, from the first of `face_axes(axis)` towards the second) and the tube's angle there (0 out from the axis, a quarter turn along it); on a sphere its longitude and latitude about the body's z axis. Each draw finds the piece that point lies on again, so a dimension on it follows the model (the fillet's radius changed).
- With `"point": "start"` or `"end"`: an arc's ends, which a click takes where no edge's end is seen there; `"center"`: its centre.
- **Radius** on a piece is the fillet's radius, **Diameter** twice it; `dimension` (Auto) makes a radius of an arc, a diameter of a whole circle. `drawing_pick` answers `"seen": "circle"`, and `alone: true`.
- Where the view's torus outline arc seen from the side (`side`) lies on such a piece, the piece stands for it in the section's picks; a saved `side` pick still resolves. Views that are no sections, the straight cut lines of planar faces and of cylinders cut along their axis keep their own picks. A torus cut off its axis leaves curves that are no circles, and offers no such pick. A piece has no extreme points of its own (its ends stand for them).
- A pick that does not lie on a piece: `the point picked on the cut of the rounded face lies on no piece of it`; a section whose plane does not cut the face in a circle: `the section's plane no longer cuts the rounded face in a circle`.
