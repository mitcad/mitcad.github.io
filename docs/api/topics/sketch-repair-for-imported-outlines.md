# Sketch repair for imported outlines

Imported drawings (`sketch.import_svg`, `sketch.import_dxf`) often have small gaps, repeated curves and overlapping outlines that keep their profiles from being closed regions for Extrude, Pocket, Contour and V-Carve. These commands repair them; Insert SVG and Insert DXF themselves stay as they were (their own joins within 0.0001 mm). Each repair works on the sketch's own profile curves: not construction geometry, center lines, projected curves or the axes, nor the curves of offsets, patterns, texts' paths, linked Convert to Curve records and block instances. `curves` (`["c3", …]`) limits a repair to those curves; picked curves none of which a repair takes are refused in words.

How curves join: two ends join where they are one point, or where an active point-to-point `coincident` holds them together. An **outline** is a set of curves joined end to end; it is **open** when it has a **loose end** (an end no other curve ends at), closed otherwise. A circle, an ellipse and a closed spline are closed outlines of their own.

| Command | Fields | What it does |
|---|---|---|
| `sketch.join_open_ends` | `curves`, `tolerance` (mm, default 0.05), `bridge` (mm, none by default) | loose ends of different curves at most `tolerance` apart become one point, nearest pairs first, each end once (a spline's two ends may join; a line's or an arc's may not). A line's or a spline's end moves onto an arc's or an elliptical arc's end, which stays; two ends of one kind meet halfway, the point a constraint or dimension names (else the older) kept; a fixed end (a fixed or projected point, an end of a fixed curve) stays where it is and the other moves onto it; a Bézier's next control point moves with its end. A `fitted_spline`'s own two ends, one or both with a tangent of their own, meet halfway and a `coincident` holds them together (below). With `bridge`, the gaps wider than `tolerance` up to `bridge` are then closed with lines, nearest first. Refused in words: a `tolerance` not above 0, a `bridge` not above `tolerance` |
| `sketch.close_with_line` | `curve` | the two loose ends of the open outline `curve` is in joined by a new line; ends that meet already are only joined. Refused in words: a closed outline, an outline with more than two loose ends, a single line |
| `sketch.remove_duplicates` | `curves` | pieces of no length (at most 1e-7 of the sketch's size) go, their two ends joined into one; curves of any kind the same as another (fit point splines and conics too) go into the older; lines lying on a longer collinear one go, and two collinear lines that overlap become one, as Clean Up Projections does. Constraints, dimensions, other curves' ends, text frames and pattern centres on a removed curve move to the kept one |
| `sketch.merge_regions` | `curves` | closed outlines that cross each other are welded into the outline of the area they cover together (below) |
| `sketch.fit_lines_and_arcs` | `curves`, `tolerance` (mm, default 0.01), `max_angle` (degrees, default 30), `keep_originals` (default false) | splines, Bézier curves, conics, ellipses, elliptical arcs and polylines become lines, arcs and circles within `tolerance` (below) |
| `sketch.check` | `curves`, `v_carve` (default false), `repair` (default false) | lists the places that keep the outlines from being closed regions (below); changes nothing unless `repair` |
| `sketch.clean_up` | `curves`, `tolerance`, `bridge`, `merge_regions` (default false), `fit` (default false), `fit_tolerance`, `max_angle`, `keep_originals`, `v_carve` | Remove Duplicates, Join Open Ends, Merge Regions (with `merge_regions`), Fit to Lines and Arcs (with `fit`), then Check Sketch, as one undo step |

```json
{"cmd": "sketch.clean_up", "sketch": "F1", "tolerance": 0.05, "merge_regions": true}
```

**What a joined point keeps.** Two points the repairs make one keep what named either, as a `coincident` that merges two ends does: constraints, dimensions, text frames and a circular pattern's centre name the kept point, which is fixed when either was; a `symmetric` pair that becomes one point becomes a `coincident` on its axis. A point of a pattern's originals or copies, of a block instance or of an offset of a spline or an ellipse is the one kept; where both are such points, Join Open Ends holds them together with a `coincident` instead, and Remove Duplicates leaves the curve.

**A Fit Point Spline's own two ends.** A fit point has one tangent, so as one point both ends would run along the same tangent. When either end has a tangent of its own (a dragged handle, or one a handle constraint solved), Join Open Ends therefore keeps both points, puts them at one place and adds a `coincident` between them, as `sketch.add_constraint` does for the two ends of one curve: the outline is closed, each end keeps its tangent, its handle and the constraints on it, and the corner between them stays. A constraint or dimension that then says nothing (a distance between the two ends) goes. With automatic tangents at both ends they become one point. The same holds where Clean Up joins them, where Close with a Line finds them at one place, and where Remove Duplicates takes a piece of no length between them.

**Merge Regions.** The closed outlines that do not branch (exactly two curves meet at each place) are compared: two overlap where a curve of one passes into the other (its points just before and after the meeting point lie on different sides of the other outline). Outlines that overlap, directly or through others, are one group; an outline that crosses no other (a counter inside a letter) stays as it is, so the counters are kept. Each curve of a group is split where the others cross it with Split at Point's own operation (a closed curve, a spline whose own two ends meet among them, first broken between its first two crossings); a piece stays where the group's area lies on one of its sides and not on the other, so pieces inside another outline and pieces two outlines share back to back go. The kept pieces' ends at each crossing are joined, and pieces two outlines share the same way round become one. Outlines that branch or are open are left out (`branched` counts the branching ones).

**Fit to Lines and Arcs.** The curves are followed end to end into stretches through places where exactly two curves meet and turn by at most `max_angle`; a sharper turn is a corner and stays where it is. A stretch is fitted when it has a spline, a conic, an ellipse or an elliptical arc, or three lines or more (a polyline, fitted through its corners); one of lines and arcs alone that the fit would not make fewer stays as it is, and circles stay. The points along each curve are close enough that `tolerance` is the new curves' distance from the old; the fit is Trace Image's (splines off), so a closed stretch within the tolerance of one circle becomes that circle. The new curves of an open stretch end at its old end points, so its neighbours stay joined. `keep_originals` keeps the fitted curves as construction geometry, with their points and constraints; otherwise they go with the points nothing else uses. A `coincident` that only held the ends of the curves that go together (a Fit Point Spline's own two ends, above) goes too, with each of the two points nothing else names; where something else names both, both points and the `coincident` stay. The same holds for the pieces Merge Regions removes.

The same holds for a loop with one sharp corner, a stretch that starts and ends at one place: the new outline ends at the old corner point, so a line that ended there stays joined, and constraints and dimensions on the point hold the new outline. Where the corner is two points that a `coincident` holds together (a Fit Point Spline's own two ends, above), the two become one point without `keep_originals`, as lines and arcs have no tangents to keep apart: a fixed one stays, else the one more constraints and dimensions name, and what named the other names it. With `keep_originals` both points and the `coincident` stay, and the new outline ends at both.

**Check Sketch.** Each problem is one place:

| `kind` | `message` |
|---|---|
| `loose_end` | an outline ends here without meeting another curve (an end lying on another curve, a T, is no problem) |
| `crossing` | two outlines cross here (curves of different outlines crossing between their ends) |
| `self_intersection` | an outline crosses itself here (curves of one outline crossing, or a spline crossing itself) |
| `duplicate` | a curve lies on another here (what Remove Duplicates removes) |
| `zero_length` | a piece of no length is here |

Curves that only touch (their directions the same where they meet) are no crossing. With `v_carve`, a crossing of two closed outlines that do not cross themselves is a valid overlap (V-Carve carves the area they fill together, as a font's overlapping strokes) and is told with `tolerated` true, not counted. With `repair`, exact duplicates (`same`) and pieces of no length are removed first, as one undo step; nothing else changes.

**Answers.** Every repair is worked out on a copy first: when it would change nothing the design stays as it is, with no undo step, and the answer has `changed` false and `made` `[]`. Otherwise it is one undo step (`Join Open Ends in Sketch1`, `Close with a Line in …`, `Remove Duplicates in …`, `Merge Regions in …`, `Fit to Lines and Arcs in …`, `Check Sketch in …`, `Clean Up in …`) with the editing commands' fields and `changed` true. `repair` holds what it did:

- outline counts `{"open", "closed", "loose_ends"}` (`before`, `after`, Check Sketch's `counts`);
- `sketch.join_open_ends`: `joined` (`[{"point", "gone", "held", "gap", "at", "place"}]`; `gone` is the point that became `point`, or null when `held` names the `coincident` that holds a Fit Point Spline's own two ends together), `bridged` (the lines), `wider` (the gaps still open between `tolerance` and the larger of 1 mm, 20 tolerances and `bridge`, mutual nearest, `[{"width", "at", "place", "ends"}]`: what a person may bridge), `tolerance`, `bridge`;
- `sketch.close_with_line`: `line`, `gap`;
- `sketch.remove_duplicates`: `removed` (`[{"curve", "kept", "how", "at", "place"}]`, `how` `zero_length`, `same`, `on` or `joined`);
- `sketch.merge_regions`: `groups`, `outlines`, `removed`, `pieces` (the new curves the splits made), `branched`;
- `sketch.fit_lines_and_arcs`: `replaced`, `made`, `lines`, `arcs`, `circles`, `deviation` (mm), `tolerance`, `max_angle`, `keep_originals`;
- `sketch.check`: `problems` (`[{"kind", "message", "at", "place", "curves", "point", "tolerated"}]`, by kind and then along x), `kinds` (how many of each are left), `unresolved`, `tolerated`, `counts`, `repaired` (as `removed`), `v_carve`;
- `sketch.clean_up`: `before`, `after`, `duplicates`, `joined` (Join Open Ends' `repair`), `merged` and `fitted` (null when not run), and Check Sketch's `problems`, `kinds`, `unresolved`, `tolerated`.

`at` is in the sketch's coordinates; `place` is the same place in the design, a notice place `{"kind": "point", "at": [x, y, z]}` that the application paints and zooms to.

`sketch.import_svg` and `sketch.import_dxf` give `outlines` (the counts of the sketch's own profile curves after the insert, from the definition alone): the application offers Clean Up when one is open.

The app: **Join Open Ends…**, **Close with a Line**, **Remove Duplicates**, **Merge Regions**, **Fit to Lines and Arcs…**, **Check Sketch** and **Clean Up…** in the sketch's Modify group (app/COMMANDS.md).
