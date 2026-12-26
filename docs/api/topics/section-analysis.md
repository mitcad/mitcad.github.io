# Section Analysis

A section analysis is `{"type": "section", "plane": <plane reference>, "offset": mm, "flip": bool}` (`offset` default 0, `flip` default false): the bodies cut at `plane` moved by `offset` along its normal, the side the normal points to cut away; `flip` reverses the normal. The plane is a [plane reference](../topics/references-to-geometry.md) (origin plane, construction plane, planar face, fixed plane) or a pick ([A section through a pick](../topics/section-analysis.md#a-section-through-a-pick)); `add_analysis` and `edit_analysis` refuse one that is no plane at the marker, and other fields than those below.

```json
{"cmd": "add_analysis", "def": {"type": "section", "plane": "xz", "offset": 10}}
```

- **`occurrence`** (optional) is the selected plane's UID path from the design root, for example `"O1/O3"` (empty for the root). Component-owned faces and construction planes are transformed through that path into design coordinates before applying the offset. Flip reverses only the normal, after offsetting, and leaves the physical plane in place. Without a path, a component's reference is taken at its only placement; repeated components require an explicit path. A path that does not own the referenced face or datum is refused. Fixed planes and origin planes without a path are in design coordinates.
- **`angle`, `axis`, `axis_occurrence`**: a section can be turned by an angle about an axis: `angle` (radians, default 0, not written when 0), `axis` (a line reference: a straight edge, a sketch line, a construction axis or an origin axis) and `axis_occurrence` (the axis' UID path from the design root, as `occurrence` is the plane's; inferred and checked the same way). The picked plane is first turned rigidly by `angle` about the axis, right-handed about the axis' direction, in design coordinates after both occurrence paths; then it is moved by `offset` along the turned normal; `flip` then reverses only the normal. An axis with angle 0 leaves the plane as it is. `add_analysis` and `edit_analysis` refuse a non-zero `angle` without an `axis`, and an axis along the plane's normal; an analysis whose axis cannot be found at the marker gets the `analyses` query's `error` and cuts nothing, as a plane that cannot be found. Drawing section views cut by a Section Analysis follow its angle.
- The `analyses` query gives each section its `section`: {`origin`, `normal`} (the plane in design coordinates at the marker, offset, angle and flip applied; the origin is the plane's origin, see [References to geometry](../topics/references-to-geometry.md)), or `error` when the plane (or the axis) cannot be found there (a face of a body that is gone or rolled back).
- The file form: `{"name", "visible" (only when false), "type", "plane", "occurrence" (when supplied), "offset", "flip"}`, and `angle`, `axis` and `axis_occurrence` when the angle is not 0.

## section_plane

| Query | Fields | Result |
|---|---|---|
| `section_plane` | `plane`, `occurrence`, `offset`, `flip`, `angle`, `axis`, `axis_occurrence` (as a section analysis; the optional ones with its defaults) | the plane of that definition without adding an analysis: design-space `origin`, `normal`, and the resolved `occurrence`; with an axis also `axis` (`{"origin", "direction"}` in design coordinates) and the resolved `axis_occurrence`; for a pick the picked axis as `axis` (without `axis_occurrence`) |

```json
{"query": "section_plane", "plane": "F5", "occurrence": "O1/O3", "offset": -5, "flip": false}
```

## A section through a pick

`plane` also takes one face or edge that places a plane, stored as the reference (with its `occurrence`) so that the section follows the model:

- **a cylindrical face** (also a conical or toroidal one: a hole, a boss, a countersink, a fillet): the plane contains the face's axis;
- **a circular edge or arc**: the plane contains the circle's axis (through its center, along its normal);
- **a straight edge**: the plane passes through the edge's midpoint, normal to the edge (its normal runs from the edge's start to its end).

For the first two the axis points along its largest component (as an [axis reference](../topics/references-to-geometry.md)) and the plane's turn about it starts at the first of the origin planes XY, XZ and YZ (of the reference's component) whose normal is at least 45 degrees from the axis: that normal, made square to the axis, is the plane's. For an axis along a model axis this is the first origin plane that contains it (XZ for a hole along Z, XY for one along X or Y); it never depends on the view. `angle` then turns the plane about that axis without an `axis` field (an `axis`, when given, is used instead); `offset` and `flip` work as for any plane. A straight edge's plane needs an `axis` for an angle, as a plane does. The `section_plane` query returns the picked axis as `axis` (without `axis_occurrence`), so that a panel can draw the Angle's ring about it. A face that is neither planar nor round about an axis, or an edge that is neither straight nor circular, is refused; an analysis whose face or edge is gone at the marker gets the `analyses` query's `error`, as a plane that cannot be found.

## The section query and the shapes

| Query | Fields | Result |
|---|---|---|
| `section` | `plane`, `bodies` (default all), `world` (default false) | `plane`, per body `edges`, `faces`, `length`, `area`, `holes` (the faces' inner loops: one for each opening or passage the plane passes through, so a ring is 1 face with 1 hole), `clip`, and the totals with `cut`, `kept` and `removed` ([Section Analysis past every body](../topics/section-analysis.md#section-analysis-past-every-body)) |

By default the `section` query and the `section`/`clip` shapes work in component-local coordinates. With `world:true`, the `section` query resolves its plane in design coordinates and measures each visible occurrence separately; entries also include `occurrence` (UID path) and `component`. Repeated bodies contribute once per visible occurrence. Resolve an ambiguous plane reference with `section_plane` first and pass its fixed `origin`/`normal` to this query. A section `plane` is a plane reference; a section's `area` is integrated as [How volumes and areas are computed](../topics/physical-properties.md#how-volumes-and-areas-are-computed) says.

`analysis_shape(request)` returns a shape handle for display, null when there is none:

| `shape` | Fields | Shape |
|---|---|---|
| `datum` | `uid` (`F3`, `xy`), `size` (default 100) | a square face, an edge or a vertex |
| `section` | `plane`, `body`, `occurrence` (optional), `curves` (default false) | the section faces, or curves |
| `clip` | `plane`, `body`, `occurrence` (optional) | the body without the half-space on the plane's normal side; what is left of its faces, edges and vertices keeps the body's names (picks on the clipped view refer to the body), faces on the plane stay whole, and the caps have no names. A body the plane does not reach is not cut: one behind the plane (touching it at most) is the body's own shape, one wholly on the normal side an empty compound |
| `interference` | `a`, `b` (each a body uid, its component's only placement, or `{"body", "occurrence"}`) | their overlap where the design places them, in the design's coordinates ([Interference](../topics/interference.md)); with `"threads": true` what is left of it without the overlap of [mating threads](../topics/threaded-joints-in-the-interference-check.md) |

The `section` and `clip` shape requests accept an optional `occurrence` UID path for the **body**. When supplied, their input plane is in design coordinates and is transformed into that occurrence's local coordinates. The returned shape remains local: display it using the body's original placement. The path must own the body; one that does not is refused with the paths that do ([Selections by names and as entities](../topics/measure.md#selections-by-names-and-as-entities)). This gives every displayed component the same physical cutting plane without applying placement twice.

Mesh bodies (triangles without surfaces, from STL, OBJ and the meshes of imported models) are sectioned and clipped triangle by triangle: the `section` edges are one straight edge per triangle the plane crosses (an edge of triangles lying in the plane counts once), and it has faces and an area only when the mesh is closed. The `clip` shape keeps the triangles behind the plane, cut along it, with the section faces as planar caps when the mesh is closed; when the plane removes nothing it is the body itself. A body that mixes mesh faces with faces on surfaces is an error.

When the kernel cannot intersect the plane with a face it crosses, the `section` query and shape fail with `the section could not be computed: the plane could not be intersected with one of the faces` instead of giving a section without that face's curve (its faces and area wrong or missing). A failed intersection with a face the plane only touches, or does not reach within the face's own boundary, changes nothing. The `clip` shape tries its next way of cutting then, as when a boolean fails, and is an error when none works. It does the same when a cut reports nothing but leaves material beyond the plane (`the cut left material beyond the plane`): the body is never given back whole as its clip.

## Section Analysis of many bodies

The result has one entry per body in the request's order (`count`, `shape(i)`, `error(i)`): the clipped shape, or null with the error the `clip` request would give that body (an unknown body, an occurrence that does not own it, a failed boolean); one body's error does not stop the others. Section Analysis and Hide Above Sketch clip the bodies shown with it.

A body the plane does not reach needs no boolean: its kept bounding box tells the bridge that the clip keeps or removes it whole, or that the plane passes it farther than the body's tolerances, which gives an empty section.

## Section Analysis off the UI thread

The section worker of the application runs them. What they hold is detached from the bodies when they are prepared (whose default takes the shapes as they are): a body the plane may cut or touch as a copy that shares no face, edge or vertex with it, with the same face names, its box and its mesh faces' triangles; a body the plane passes farther than its tolerances as itself, its box measured then, which alone tells its clip (kept or removed whole) and its empty section. So `run()` never reads a sub-shape the application's view or a model job may write into meanwhile (meshes), and what it clips can be meshed on its thread. A clipped body is what is left of its copy (the copy itself when the clip leaves it whole after all); a body the plane passes and keeps is its own shape, as with `analysis_clips`. `input(i)` and `detached(i)` tell what the clip of body `i` reads. Both stop when the running thread's geometry is told to: the bodies not started by then fail as cancelled.

## Section Analysis over a feature preview

`{"plane": {"origin": [10, 0, 0], "normal": [1, 0, 0]}, "bodies": [{"body": "F2.b0", "preview": true, "transform": {"linear": [[1, 0, 0], [0, 1, 0], [0, 0, 1]], "translation": [0, 0, 0]}}]}`. The application clips the bodies a feature preview draws with their new shapes or placements this way while Section Analysis is on or the Sketch Palette's Above Sketch is cleared, prepared while the document holds the preview and run on the section worker.

## Section Analysis past every body

`cut`, `kept` and `removed` count them; with `world` they count the visible occurrences the query measures, a body once per occurrence. A plane that cuts none of the bodies (`cut` 0) leaves the view empty (all `removed`) or shows the bodies uncut (all `kept`), with a zero `area` and `length`; a plane on a face of a body behind it keeps the body (`kept`) while its section is that face. `prepare_query` answers the same: the boxes are read when it is prepared. The text answer (`mitcad-cli`) adds `The plane cuts no body: <n> kept whole, <m> removed whole` then. Section Analysis' panel shows a warning instead of the zero totals in that case.

The box of a body with faces whose surfaces have no value beyond them (a shelled body's inner offset faces) is read like any other, so such a body is sectioned like any other.
