# `plane_geometry_key`

Gives a key that changes whenever what `plane_geometry` reads for a sketch changes, so that an earlier answer can be reused while the key stays.

A query of [Body geometry in a sketch's plane](../topics/body-geometry-in-a-sketchs-plane.md). Asked as `{"query": "plane_geometry_key", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "plane_geometry_key",
  "sketch": "F3"
}
```

## Refusals and errors

- The kernel cannot stop inside one face's intersection with the plane, so a body's section goes on past the cancel: it runs over a detached copy of the body on a thread of its own while the read waits, the cancel fails the read within milliseconds, and the next read of the same body and plane takes the section that went on (or waits for its rest) instead of starting it again.
- Refused as `plane_geometry` is: an unknown feature, one that is not a sketch, a sketch with no plane yet.

## In the reference

`{"query": "plane_geometry", "sketch": "F3"}` lists the edges and vertices of the visible bodies before the sketch that lie in its plane, in sketch coordinates: what the sketch Dimension tool picks and the drawing tools snap to, each projected (`sketch.project`, linked) only when a dimension or a point is made from it. The answer is an array:

```json
[{"source": "E{F2:end(r{…})|F2:side(c1[c4,c2])}", "body": "F2.b0", "kind": "line",
  "geometry": {"start": [-30, -20], "end": [30, -20]}},
 {"source": "V{F2:end(r{…})|F2:side(c1[c4,c2])|F2:side(c2[c1,c3])}", "body": "F2.b0",
  "kind": "vertex", "geometry": {"at": [30, -20]}}]
```

- `source`, `body` and `occurrence` are what `sketch.project` takes to project the item; `occurrence` (the occurrence path from the root, as in [Geometry of other components](../topics/geometry-of-other-components.md)) only for a body of another component, which counts at each occurrence that shows it, moved into the sketch's coordinates, and only when the design policy lets the sketch reference that component's geometry. The sketch's own component's bodies come once, without `occurrence`.
- `kind`: `vertex`, or the sketch entity type the edge projects to ([Projected edges stored as splines](../topics/projected-edges-stored-as-splines.md)), `line`, `circle`, `arc`, `ellipse`, `elliptical_arc` or `spline`, with `geometry` as the `sketch` query gives a curve's (a circle's or an arc's `center` is where a centre pick lies).
- An edge counts when every point of it is in the plane within the model's linear tolerance (1e-6 times the body's size, at least 1e-6 mm): a line's ends, a conic as a whole (an arc of a circle that leaves the plane meets it in two points only), a B-spline's poles. Edges the kernel names none for are left out. A vertex counts when its point is in the plane.
- A body whose bounding box does not reach the plane is skipped. For a body the plane may cross, the tight box, whose size the tolerance grows with, is asked for only by an edge or vertex farther from the plane than a 1 mm body's tolerance and no farther than the enclosing box's.
- Visibility is the model's (the body and every occurrence on its path shown, as the `instances` query's `visible`); the Sketch Palette's Above Sketch, cleared, only cuts what the view draws, so the edges in the plane stay in the answer.
- A sketch on a cylindrical or conical face ([Sketches on round faces](../topics/sketch-commands.md#sketches-on-round-faces)): its face is its plane. An edge counts when its points (a line's ends and seven points between them, 25 points of another curve) lie on the face's (unbounded) surface within 1e-5 of the body's size, a vertex when its point does; each is its development, as `sketch.project` makes it (an end circle of a cylinder a line once around it). A body whose enclosing box, as a ball about its middle, stays off the surface is skipped. Out of the plane the others are developed as well, an edge across the face, whose development has no length, as `kind` `point`; `path` holds the sketch points of the face's points nearest to theirs with their heights above the face along its outward normal there (a line's nine points), `height` that of its middle point. An edge or vertex with a point on a cylinder's axis has no development and is left out. The key (`plane_geometry_key`) also follows the face's size and place.

### Out of the plane

With `"out_of_plane": true` (the sketch Dimension tool) the answer also lists every other named edge and vertex of the same bodies, after the items in the plane (which come first, as without it). Each also has:

```json
{"source": "E{…}", "body": "F2.b0", "kind": "line",
 "geometry": {"start": [30, -20], "end": [30, 20]},
 "in_plane": false, "height": -10,
 "path": [[30, -20, -10], [30, 20, -10]]}
```

- `in_plane`: false (the items in the plane have no such field);
- `path`: where it is, for a client that picks it where the view shows it: its points in sketch coordinates with their height above the plane along its normal (negative below), from its start to its end: a line's two ends, 25 points of a conic, a helix or a B-spline (its poles when its knots do not fit), a vertex's one point;
- `height`: a vertex's height, a conic's centre's, else that of the middle of `path` (where a client shows a circle's centre).

The bounding box test that skips a body is not made in this form; the enclosing box still saves a tight box for a body that stays off the plane. A job the query runs in stops between bodies when it is cancelled (the application reads this form off the UI thread).

The visible bodies are those the view shows: a body hidden by its light bulb or by one of an occurrence above it is left out, and so is one that Isolate (`set_isolation`) leaves out of the view, the sketch's own component's included when the isolation leaves it out. Isolate and Unisolate change the bodies looked at, so the [key](../topics/body-geometry-in-a-sketchs-plane.md#the-key-of-a-sketchs-body-geometry) too.

### Where the plane cuts the bodies

With `"section": true` (`out_of_plane` is then ignored) the answer is instead the curves where the sketch's plane cuts the same visible bodies, in sketch coordinates: what the drawing tools snap to besides the edges in the plane (a point on a section curve, its ends, the center of a circular or arc section), each projected only when a point is placed there, as the section of its face (`sketch.project` with `"section": true` and the face as `source`, linked; [Section curves in sketches](../topics/projections.md#section-curves-in-sketches)):

```json
[{"source": "F2:side0", "body": "F2.b0", "kind": "circle",
  "geometry": {"center": [40, 0], "radius": 11.18}, "section": true}]
```

- Only bodies whose bounding box the plane crosses (within the model's linear tolerance, the cheap enclosing box tested first) are cut; a body the kernel cannot cut gives nothing. Pieces on faces without names and B-splines joined across faces (no single face's section gives them) are left out: no section of a face could follow them.
- A sketch on a face gets the face's outline too (the plane cuts the body there); the client lets the edges in the plane win.
- It is read as a job that gives way: a cancel stops it between bodies, between the faces of one and inside a face's section (the kernel's call runs under the job's monitor), and the query answers an error. Each body's section is kept once made (a side cache keyed by the body, its shape's version and the plane in the body's coordinates), also by a read that is cancelled, so the next read cuts only the bodies left and a slow section completes over a few edits. A read drops what it does not need any more: the sections of bodies changed, moved against the plane, hidden or out of its reach, and of another plane. A section the kernel cannot make is kept as nothing.
- The kernel cannot stop inside one face's intersection with the plane, so a body's section goes on past the cancel: it runs over a detached copy of the body on a thread of its own while the read waits, the cancel fails the read within milliseconds, and the next read of the same body and plane takes the section that went on (or waits for its rest) instead of starting it again. A section left for a body or plane the next read does not ask for is given up when that read starts another. The kernel's time limit (`MITCAD_KERNEL_TIME_LIMIT`) counts from the section's start; a section given up at it is kept as nothing.
- The [key](../topics/body-geometry-in-a-sketchs-plane.md#the-key-of-a-sketchs-body-geometry) covers this answer as well: the same bodies and frame, the same section. A job that reads it in the background stops at a cancel between bodies.

### The key of a sketch's body geometry

`{"query": "plane_geometry_key", "sketch": "F3"}` answers `{"key": "<32 hex digits>"}`, a fingerprint of what the sketch's [`plane_geometry`](../topics/body-geometry-in-a-sketchs-plane.md) query reads: the sketch's frame and, for each body it looks at, the body, the version of its shape (the result that made it), the occurrence path it is seen at and the transform into the sketch's coordinates. The same key means the same `plane_geometry` answer, in the plane and with `out_of_plane` alike, so a client keeps what it read while the key stays. An edit of the sketch itself (an entity, a constraint or a dimension added) changes the document's revision but not the key, as the bodies before the sketch stay; a body before it built again differently, shown or hidden (by its light bulb or by Isolate), or an occurrence moved changes it. The key is cheap (no kernel call), unlike the out-of-plane answer of a large assembly: hundreds of thousands of items, seconds to list. Refused as `plane_geometry` is: an unknown feature, one that is not a sketch, a sketch with no plane yet.

## Also described in

- [Visibility and display › Selectable bodies, sketches and occurrences](../topics/visibility-and-display.md#selectable-bodies-sketches-and-occurrences)
