# Projections

How `sketch.project` and the edits of projected geometry behave. The commands' fields are their rows in the Sketch commands table of sketch-geometry.md; a sketch's `projections` records are described there too ([Projections stored in a sketch](../topics/feature-definitions.md#projections-stored-in-a-sketch)).

## Projecting a curved face

`sketch.project` of a face gives the face as it is seen along the sketch's normal, its outline, not only its boundary edges.

- The curves are the face's boundary edges without a seam edge that is not on the outline (a seam is where the surface's parameters close, no edge to see), and the face's silhouettes: the curves along which its normal is at right angles to the sketch's normal, clipped to the face. A seam on the outline comes once (a silhouette along an edge is that edge), and so does a seam seen end on: not at all (no point).
- A cylinder or a cone (its axis parallel to the plane or slanted) has the generator lines where it turns away from the view, worked out exactly and clipped to the face's boundary: a whole one two, a part of one as many as its angle holds (0, 1 or 2; one on a straight side of the face is that side); a face cut slanted gets each line up to the cut. A cylinder's side face on a plane parallel to its axis is the rectangle, a tube's inner face too, a cone's the trapezoid. Seen along its axis (or from inside a cone's angle) a face has no silhouettes: its circles only.
- Other curved faces (spheres, tori, surfaces of revolution, B-spline faces) have the outline curves of the geometry kernel's hidden line removal of the face alone, visible and hidden ones; a plane has none. The curves are projected as edges are (lines, conics, B-splines).
- A linked projection of a face records `"outline": true` and follows the outline: its silhouettes are worked out again at every evaluation with its boundary edges, so the rectangle follows a change of the cylinder's radius or place. A projection without it (files written without the field, imports, a kernel without outlines) follows the face's boundary edges, its seam line included, with no warning. Edges, vertices and section curves (`"section": true`) have no outline.

## Projecting a whole body

`sketch.project` with a `body` and neither `source` nor `section` gives the outline of the whole body as it is seen along the sketch's normal, wherever the sketch's plane lies:

```json
{"cmd": "sketch.project", "sketch": "F5", "body": "F2.b0", "linked": true}
```

- The curves are closed loops round what the body covers, and one round each opening that a line along the normal passes through without meeting the body. Steps, blind pockets, seams and edges between two covered places give no curve. A line, circle or ellipse that other edges cut into pieces is one curve, and no curve comes twice.
- Lines, circles and ellipses are exact, also of a round edge seen edge on (the line it covers) or at an angle. The outline of a curved face is the one [Projecting a curved face](../topics/projections.md#projecting-a-curved-face) gives.
- `linked`, `keep_source`, `construction`, `occurrence`, `context`, `position` and `unlink_if_moved` as for a face. Link to Assembly (`assembly_link`) is refused: it takes faces, edges and vertices.
- One record in the sketch's `projections` (without a link and with `keep_source`, `unlinked_projections`): `"source": {"whole_body": true}` with the projection's `"body"`. Every evaluation works out the outline again from the body where it is then, and each entity follows the curve most like it. A curve that the outline gains later is not added: Project Again adds it.
- A surface body is taken too. Refused in words: a body that covers nothing because it is a surface seen edge on, a mesh body, and an outline that does not close.
- A 3D sketch's Convert does not keep such a projection linked.

How the outline is found: the edges and the outlines of curved faces that the hidden-line removal calls visible divide a plane at right angles to the normal into regions, a ray through each tells whether the body covers it, and the edges with a covered region on one side only are the outline.

## Projected outlines and their offsets

Projected geometry is joined so that an outline stays one chain, for `sketch.offset` and Chain Selection:

- `sketch.project` joins the new entities to the projected geometry already in the sketch (`join_existing`): a curve the same as one there is not added again (the result's `warnings` name it), and ends and loose points where an end or a loose point is are that point.
  - A linked projection joins only the entities of linked projections of the same body and link, an unlinked one only projected entities in no projection, so a static curve never ends on a point that follows a source.
  - Points of arcs are never shared between linked projections (a line takes either place when two sources part, an arc would not fit its centre then); an arc the same as one there is left out only when no other new curve ends on it.
  - A join that would make three non-construction curves end at one point is not made: a face projected beside one it shares an edge with keeps its own line on that edge, so that each outline stays a chain (Chain Selection stops where three curves meet). The curves the same as one in the sketch are weighed together: a face's outline projected again is left out whole, each curve with a warning that it is in the sketch already, since its neighbours that are left out too do not count as curves that would make three end at one point. A twin whose neighbours stay keeps its own line (a face beside a face projected before).
  - A projection that adds nothing gets no record. Within one projection, ends closer than half of 1e-7 of its size share a point (a model's edges meet within its tolerance), as following allows.
  - With `construction` ([Projected curves as construction geometry](../topics/projections.md#projected-curves-as-construction-geometry)) a new curve is left out as the same as one there only when both are of the same kind.
- `sketch.offset` counts curves that are the same (within 1e-7 of the sketch's size, a line or a spline either way round) once: of such a pair, picked or not, it takes the one that shares its ends with more of the other listed curves, the listed one when that is as good, and `warnings` says so ("c3 lies on c9 (the same curve twice): c9 is offset"). Curves that are no chain are refused with the reason: where they branch, or the curve that does not join and how far its nearest end is from theirs (two ends within 0.01 mm that are two points: a Coincident constraint joins them; held by an inactive one: turn it on). An open chain whose free end lies within 0.01 mm of another curve's end on a point of its own (of the same construction kind) warns. The exact offset's refusal at a corner names the two curves.
- A sweep's or a pipe's sketch path takes a curve the same as an earlier one once, chained or listed.
- Chain Selection in the application (Offset) starts from the curve a picked one lies on when the picked one joins nothing and that one does.

## The face's outline in a sketch on a face

A sketch on a planar face of a body can start with the face's outline, and a profile can be converted whole:

- `sketch.create` with `"project_face": true` on a planar face (`{"face": …, "body": …}`, also another component's with `occurrence`) projects the face's outline into the new sketch as `sketch.project` with the face as `source` and `"linked": true` does, in the undo step that adds the sketch (`Add Sketch2`). The result lists the outline's entities in `projected`; a projection that fails leaves the sketch empty, with the reason in `warnings`. Origin planes, construction planes and curved faces get nothing, and so does every call without the field (scripts, imports). Create Sketch in the application sets it from its Sketch preference.
- The outline is a linked projection of the face marked `"automatic": true` in the sketch's `projections`, saved with the design: like the face's own edges, its curves do not split an area the sketch's own curves close (see [Profile selections](../topics/profiles.md#profile-selections)); a face outline the user projects with `sketch.project` has no mark and splits as any projection does. Project Again keeps the mark, Convert to Unlinked Sketch Geometry (which takes the projection away) drops it, and the converted curves are the user's from then on. `sketch.redefine_plane` keeps the projection (it stays a projection of the old face, which `sketch.clean_up_stale_projections` handles once that face is gone).
- The outline lies on the face's edges that bound the sketch's regions ([face-bounded regions](../topics/profiles.md#profile-selections)). Each piece counts once: a stored curve on a face edge stands for it (the regions and their count are those of the sketch without the outline), and a region key that names a face edge a stored curve stands for finds the region by that curve. So a key taken before the face's edges were projected, or before their projections were converted, keeps resolving.
- `sketch.convert_projected` with `profiles` converts the projected curves on the boundaries (outer and inner loops) of those regions, with their projected points, as `entities` of those curves would; with `entities` too, the union. A face edge that bounds such a region (a face-bounded region of a sketch without the outline, `face_bounded` in `profiles`) is projected first, linked, and converted in the same step. One undo step `Convert to Unlinked Sketch Geometry in Sketch2`, the result as with `entities`. Refused for a key the sketch has no region for and for a region bounded only by ordinary sketch geometry.
- The `sketch` query's `regions` carry `"projected": true` for a region whose boundary has projected curves; with `face_bounded` it tells the application where Convert to Unlinked Sketch Geometry applies.

## The face's outline as construction geometry

`sketch.create` takes `"project_face_construction": true` beside `"project_face": true`: the outline of the planar face ([The face's outline in a sketch on a face](../topics/projections.md#the-faces-outline-in-a-sketch-on-a-face)) is projected, linked, marked `"automatic": true` and in the undo step that adds the sketch, but its curves are construction geometry, as `sketch.project` with `"construction": true` makes them: the same `construction` flag of the entities, saved with the design, no new kind of geometry. Its points stay points. The curves follow the face when the body changes and keep the flag; they bound no profile, so the sketch's profiles are those the face's own edges and the sketch's curves bound (face-bounded regions), as with the normal outline, whose curves do not split an area the sketch's own curves close either. Without `project_face` the field adds nothing; left out or `false`, the outline is normal geometry. The application sends it while Project's saved Geometry Type is Construction (app/COMMANDS.md, "Project's face outline and Geometry Type settings").

## Projecting another sketch

`sketch.project` takes a curve or a point of an earlier sketch as its `source`, in the form the [references to geometry](../topics/references-to-geometry.md) give sketch entities:

```json
{"cmd": "sketch.project", "sketch": "F4", "source": {"sketch": "F1", "curve": "c3"}, "linked": true}
{"cmd": "sketch.project", "sketch": "F4", "source": {"sketch": "F1", "point": "p7"}}
{"cmd": "sketch.project", "sketch": "F4", "source": {"sketch": "F1"}, "linked": true}
```

- Any entity of the source sketch: lines, arcs, circles, ellipses and elliptical arcs, splines (by control points and through fit points) and points, construction and projected ones too. `{"sketch": "F1"}` without `curve` or `point` (a whole sketch picked in the browser) takes every curve of it, each as a projection of its own; its loose points are not curves and are left out. [Project Sketch Again](../topics/projections.md#project-sketch-again) brings such a whole sketch up to date.
- The geometry is where the source sketch's last evaluation solved it, in model space, projected along the sketch's normal onto its plane as body edges are: on the same plane an exact copy, on a parallel plane the same shapes, on an oblique plane lines shorter, circles and arcs ellipses and elliptical arcs, splines with their poles projected; a curve seen edge on is a line, a point stays a point. The entities are fixed reference geometry, joined to the projected geometry already there as [projections of model geometry](../topics/projections.md#projected-outlines-and-their-offsets) are, but only to that of the same source sketch.
- Linked (`"linked": true`), each entity's projection is recorded in the sketch's `projections` with the entity as its `source`: `{"source": {"sketch": "F1", "curve": "c3"}, "entities": [...], "by_geometry": true}`. Entity ids stay with a sketch's entities across its edits, so the record follows the same curve when the source sketch is edited, solved again or its parameters change: at every evaluation its entities take the fresh geometry, each the fresh curve of its kind most like it. A source entity removed from its sketch makes the projection lost, as a body edge that is gone: its entities keep their last geometry, the `sketch` query marks the record `"lost": true`, and the sketch warns `the projection of F1/c3 does not follow it: it is gone, ...` (messages name the entity `F1/c3`). Unlinked, the entities are fixed copies with no record.
- Order: only a sketch before the edited one in the timeline. A later sketch is refused (`Sketch3 (F3) comes after Sketch2 (F2) in the timeline; only the curves and points of a sketch before it can be projected`), so no sketch follows one that follows it; a linked projection whose source the timeline later puts after it fails the sketch's check, as a reference to a later feature does. The sketch's own geometry is refused (`a sketch does not project its own geometry`), as is an entity the sketch does not have (`Sketch1 has no c99`) and a `body` with a sketch's geometry. With `"section": true` the entities are where the sketch's plane crosses the curves ([Section curves in sketches](../topics/projections.md#section-curves-in-sketches)).
- Another component's sketch, and a sketch of a component placed more than once, come through `occurrence` and `context` as its bodies' edges do ([Geometry of other components](../topics/geometry-of-other-components.md)): the record keeps the link and the geometry is moved by the occurrence's placement. Without the occurrence such a sketch is refused (`Sketch1 is a sketch of A, not of …; pick it where an occurrence of A shows it`).
- In the design file the source of a projection of model geometry is the name's text; a sketch entity's source is the object above. A copied sketch's projection of a copied sketch names the copy.

## Section curves in sketches

`sketch.project` with `"section": true` adds the curves where the sketch's plane cuts a face (`source`, a face name; every face of a name without `#k`) instead of the face's projected boundary:

```json
{"cmd": "sketch.project", "sketch": "F5", "source": "F2:side(c3)", "body": "F2.b0",
 "linked": true, "section": true}
```

- The fields are `sketch.project`'s: `body`, `linked`, and `occurrence` and `context` for a face of another component ([Geometry of other components](../topics/geometry-of-other-components.md)); the sketch's plane is moved into that component's coordinates, cut there, and the curves moved back.
- The kernel cuts each face by itself: a line, circle or ellipse per piece; B-spline pieces that meet end to end where no other piece ends (a thread's faces cut along its axis) become one B-spline, exactly. The curves come in as `sketch.project` makes entities: fixed reference geometry, ends that meet sharing a point.
- A linked section is recorded as a projection with `"section": true` in the sketch's `projections`; it is recomputed from the body at every evaluation and its entities follow it as a linked projection's do (each the fresh curve of its kind most like it; one that finds none keeps its last geometry and the sketch warns). A face the plane does not cut any more is a lost source.
- Linked, the record is a projection with `"section": true` whose source is the edge, and its points follow the fresh crossings.
- Another sketch's curve or point: `source` as in [Projecting another sketch](../topics/projections.md#projecting-another-sketch), without `body`; the entities are the points where the plane crosses the curve where its sketch solved it (lines and conics exactly, splines and helices by sign changes refined by bisection; a curve lying in the plane gives its ends, a point on the plane itself), in the curve's order. A single curve the plane does not cross is refused (`the sketch's plane does not cross c4 of Sketch1`); of a whole sketch, the curves it does not cross are left out. Linked, each is a projection with `"section": true` whose source is the curve, and its points follow the fresh crossings when the source sketch changes. One edit, one undo step (`Section Curves to Sketch2`). The application's Intersect sends it for another sketch's curves and points, or a whole sketch picked in the browser.
- A whole body (Intersect): no `source`, `body` given. The kernel cuts all of the body's faces (`section_curves` without a face) and the pieces come in grouped by the face they lie on: each face's pieces are a section of that face of their own (linked: one projection record per face, as a face's section would be), a B-spline joined across faces one of its first face with the others as its `chain`, and pieces on faces without names unlinked. One edit, one undo step (`Section Curves to Sketch1`). Each record follows its face; a face the body gains later in the plane adds nothing.
- Refused: a vertex (`a section's source is a face, an edge or a body`); a face or edge that is not before the sketch or that the plane does not cut (`the sketch's plane does not cut it (or nothing named so is before the sketch)`); a body the plane does not cut (`the sketch's plane does not cut the body`); `sketch.project` without `source` and without `body` (`needs a source`). A `body` without `source` and without `section` is [projected whole](../topics/projections.md#projecting-a-whole-body).

## Projections of a part of an edge

A linked projection of an edge (or of a `chain` of edges) may follow a part of the source's curve: `"part": [a, b]`, from and to as fractions of the curve's parameter range (0 its start, 1 its end, `a < b`); of a chain, of the edges' curves joined into one.

```json
{"source": "E{F15:start(r{c27})|F9:side(c60[c59,c62])#17}", "body": "F9.b0",
 "entities": ["p3", "p31", "p32", "p8", "c27"], "part": [0.0913, 0.4409]}
```

- The source's curve is cut there before it is projected: a line between its two points, a circle's, an ellipse's or a helix's arc between its two angles, a B-spline's piece as a clamped B-spline through the same points at the same parameters.
- A line's and a conic's part may reach past the curve's ends (a fraction below 0 or above 1), along the same line, circle or ellipse, a conic's by at most one turn in all: a part of a whole circle over its seam (`[0.9, 1.1]`), or an arc a fraction of a micrometre past its edge's end, to the corner where its neighbour starts.
- A source of several curves, or a part that does not fit (fractions not in order, a conic's over more than a turn, a helix's or a B-spline's outside 0 to 1), gives no curve and the projection keeps its last geometry, as a lost one does.
- Only with an edge source: not with `section` or `outline`. A projection with a part is not followed onto an edge that took its source's place and is no curve a 3D sketch keeps linked.

Only the `.f3d` import writes it: a linked curve the file projects from a whole edge of its own can lie on a part of a longer edge in the replay's model, whose sweep splits its side faces in other places than the file's.

- A linked line or spline that no edges follow whole is looked for on a part of one edge, or of edges end to end whose first starts before it or whose last ends past it, within the import's geometric tolerance (the edges in the sketch's plane first, then the sketch's own body), and becomes the projection of that part; a spline lying on a part of an arc (a side the replay makes an exact cylinder) or a line becomes that arc or line. A linked arc (a face's rim) is looked for the same way, on a part of an arc or of a whole circle, over its seam too.
- Where two such linked curves meet at a corner of the file's sketch but the replay's edges end apart there (micrometres where a part's end was placed where the file's corner lies nearest, a fraction of a micrometre where an edge ends short of the circle its neighbour follows), each end moves along its curve to where the two cross, a line's or a conic's past its edge's end if need be, a B-spline's only within it; the corner counts as closed when the two ends then lie within 2e-6 mm (a fifth of the 1e-5 mm at which a sketch's curves meet), and stays as it was otherwise.
- As with every linked curve, the move must keep the sketch's regions, all the curves at once or each alone, else the curve stays fixed reference geometry. The regions are kept when their keys stay the same, or when they stay the same areas within the import's geometric tolerance: every region wider than the tolerance (twice its area over its boundary's length) pairs with one of as many holes whose area lies within the tolerance times its boundary's length and whose centroid within the tolerance, and regions no wider are left out (the replay's exact arcs lying on a circle of the sketch's own where the file's splines run micrometres beside it, the sliver between them gone).
- A circle of the sketch's own that the file holds through a point of a fixed curve passes through that point there, as the solver makes it, rather than the point moving onto the circle.

## Projecting an open edge of a surface body

An open edge of a surface body (an edge of one face only, a free edge) has no topological name, so a projection keeps it as a Blend Curve end does: by its opening and a point on it. `source` of `sketch.project` may be the free edge in the form a Blend Curve end and a Composite Curve pick keep:

```json
{"cmd": "sketch.project", "sketch": "F3", "linked": true,
 "source": {"body": "F2.b0",
            "free_edges": {"opening": {"faces": ["F2:side(c1)"]}, "at": [[20, 0, 5]]}}}
```

- `free_edges`: `opening` (`faces`, `index`, as the surface features' openings) and exactly one point `at` (in the coordinates of the body's component; one point written bare, `[x, y, z]`, is taken too), which picks the opening's free edge nearest it. No `faces` narrowing; a whole opening (no point) is refused in words.
- The body is the source's `body` or the command's `body`; both given, they are the same body.
- `linked`, `keep_source`, `construction`, `occurrence` and `context` as for a named edge. Not as a section (`section`), not in a saved Position (`position`) and not with Link to Assembly: refused in words.
- The projection is stored in the sketch's `projections` (or, unlinked with `keep_source`, `unlinked_projections`) with `"body": "F2.b0"` and `"source": {"free_edges": {"opening": {...}, "at": [[x, y, z]]}}`. Each recompute of the sketch finds the opening again on the body (by its faces and index), and its free edge nearest the point, so the projection follows the surface when it changes. An opening or edge that is gone leaves the projection with a warning where the sketch's last edit left it (its stored definition), as a named source that is gone does. Copying the sketch with the surface renames the opening's faces; Reorient Design turns the point. A 3D sketch's Convert does not keep such a projection linked (refused in words).
- `sketch_curve_ends` and the Blend Curve feature take this form; the `at` of `OpeningEdgesRef` reads one bare point too, as the application names a picked free edge. `sketch.blend_curve` takes such an edge (and a named one) as an end and projects it first ([Blend Curve in a sketch](../topics/sketch-commands.md#blend-curve-in-a-sketch)).

## Projected curves as construction geometry

`sketch.project` takes `construction` (default false): the new curves are construction geometry, guides that bound no profile, in the same edit (one undo step) as the projection. Project sends it when the sketch's Construction (X) mode is on.

```json
{"cmd": "sketch.project", "sketch": "F4", "source": {"sketch": "F1"}, "linked": true, "construction": true}
{"cmd": "sketch.project", "sketch": "F3", "source": "F2:top", "body": "F2.b0", "construction": true}
```

- Every source takes it: body edges, faces and vertices, curves and points of earlier sketches, a whole sketch, an Intersection Curve, and sections (`section`). Points stay points (no construction flag); a pick of a point alone gives a projected point.
- `linked` stays its own choice. A linked construction curve follows its source as any projected curve does and keeps its flag; Project Again (`sketch.project_again`) of a projection whose curves are all construction geometry makes its new curves construction geometry too.
- Curves already in the sketch keep their flag. The projection is joined to the projected geometry there ([Projected outlines and their offsets](../topics/projections.md#projected-outlines-and-their-offsets)), but a new curve is left out as the same as one already there only when both are of the same kind: a construction projection over a normal projected curve adds a construction curve beside it (sharing its end points), and a normal projection over a construction curve adds a normal one. The rule that no three curves of the outline's kind end at one point counts the curves of the new curves' kind.

## Deleting a projected point a curve uses

`sketch.remove` of a projected point (reference geometry, or a point a linked projection lists) that a curve of the sketch's own (not projected) uses (its end, its centre or another of its points) does not take that curve: the point stays where it is, as an ordinary point of the curve, not reference geometry, not fixed and out of its projection (a projection with nothing left goes). Only the projection goes, with the projected curves that use the point (a projected edge whose end it is) and the points only those used. The curve stays when it is not removed itself and none of its other points is (other such projected points aside); removing the curve too takes the projected point. Constraints and dimensions on the point stay.

The application gives a curve drawn from a projected point (or a projected circle's centre) a point of its own there, held on the projected one by a Coincident, as at a body vertex ("Drawing from a projected point"); removing the projected point then takes it and the Coincident, and the curve stays by the ordinary rules. A curve that uses the projected point itself comes from a script or a file that made it so; files are not changed on opening.

## Projection Link and reused geometry

A Project result's link to its source can be turned off and on again, and the application's Project applies each pick at once (app/COMMANDS.md, "Project's picks applied at once and Projection Link"). The sketch keeps the projections with Projection Link off in `unlinked_projections`, each as a `projections` record: its source, body, link and entities.

```json
{"cmd": "sketch.project", "sketch": "F2", "source": {"sketch": "F1", "curve": "c5"},
 "linked": false, "keep_source": true}
{"cmd": "sketch.set_projection_link", "sketch": "F2", "entities": ["c9"], "linked": true}
```

| Command | Fields | Result |
|---|---|---|
| `sketch.set_projection_link` | `sketch`; `entities` (curves and points of the projections, `c<n>`, `p<n>`); `linked` (required: true follows the source again, false keeps the geometry where it is) | the sketch edit's report with `changed` (the entities of the projections that changed), `projections` (how many) and `linked`; one undo step, `Projection Link Off in <sketch>` or `Projection Link On in <sketch>` |

- **`sketch.set_projection_link`**: every Project result of the sketch that lists one of `entities` keeps its entities where they are and does not follow its source (`linked` false; the record moves to `unlinked_projections`), or follows it again (`linked` true; the record moves back to `projections`, the last ones). Entity ids stay, so the constraints, dimensions and profiles that use them stay; turned on, the entities move to where the source is at the next evaluation, each the fresh curve of its kind most like it, as a linked projection follows.
- Refusals, in words, nothing changed: an entity that does not exist; `the selected geometry follows its source already` and `the selected geometry does not follow its source already`; `the selected geometry has no recorded source to link to: project its source again` (an unlinked projection made without `keep_source`); section curves (Intersect), a sketch's face outline (`automatic`) and a projection seen in a saved Position keep their links (`the link of the selected geometry is not switched here: …`); geometry linked to an assembly's file is Freeze Projection's and Update Assembly Projections' (`the selected geometry is linked to the assembly's file: …`). Turned on, a projection whose source is gone (`Projection Link cannot turn on: the source of the selected geometry is gone; the geometry stays where it is, unlinked`) or whose curves do not match it is refused after the evaluation and the design stays as it was.
- **`sketch.project` with `keep_source`** (default false): without `linked`, the projection is made as an unlinked one (fixed reference geometry, joined to the unlinked projected geometry there) and its record goes to the sketch's `unlinked_projections`, so that its link can be turned on later. Ignored with `linked`, a `position` or `assembly_link` (linked anyway) and for a section. Without it an unlinked projection records nothing.
- **`reused`** in `sketch.project`'s answer (with or without a link): the sketch's entities the projection used instead of new ones, the curves it left out as the same (`a curve is in the sketch already: not projected again`) and the points its new curves end on or its new points joined. `entities` stays the new entities only. The application's per-pick Project keeps them when another pick is taken back.
- Deleting or converting an entity takes it out of its remembered record, which goes with its last entity, as with `projections`. Save Component and reparenting rewrite the records' links as the linked ones'; a copy of the sketch into another component remembers no sources. The `sketch` query lists `unlinked_projections` when there are any.
- A removal (`sketch.remove` and the edits that drop entities) that leaves a linked projection with no curve, only points the curves of other linked projections of the same kind use (a projection whose line was deleted while a later projection's line ends on its corner, as the application's Project takes a pick back), hands those points to the projection whose curve uses them, which follows them with that curve, and the emptied projection goes. A point no other projection's curve uses keeps its projection.

## Clean Up Projections

`sketch.clean_up_projections` tidies projected (reference) curves; nothing else does it automatically across projections, since two projections that coincide at one time may differ after a change (the region finder counts coincident curves once, so they make no slivers):

- a curve the same as another (either way round, its own points or shared) goes; the lower id stays, which keeps the regions' names;
- with `merge`, a line on a longer collinear one goes, and two collinear lines that overlap and follow no source become one (the lower id, from the outer ends);
- constraints, dimensions and other curves that used the removed curve or its points use the kept curve and its points there; constraints that then say nothing (a curve parallel to itself) go; a curve a pattern, an offset or a text uses stays;
- a kept curve follows its own projection's source only (`link` in `cleaned`, and a warning): a merged curve is not split again when the sources differ;
- a region whose name changes (names are made of curve ids) and that a later feature uses is a warning; the whole is one undo step, and it is refused when there is nothing to clean up. A feature uses a region of this sketch when it takes it as a profile or names a face or an edge made from it; a region of another sketch with the same name does not count, here and in the two commands below.

## Clean Up Stale Projections

`sketch.clean_up_stale_projections` tidies a sketch whose linked projections stopped following their sources (the source changed shape after the projection was made: an imported projection, a face edited upstream). It works on the curves the last evaluation found stale (the `sketch` query's `stale` of each projection), so the sketch must have evaluated:

- a stale curve goes when it matters to nothing: it bounds no region a later feature uses (the profiles later features sweep, as they find them, and the regions their definitions name) and names no segment of one (a curve at a segment's end), no pattern, offset or text uses it, no constraint or dimension ties it, or a point that goes with it, to geometry that stays, and no curve of the user's ends on it; the others stay, listed in `kept` with why;
- a stale line that stays because it bounds a used region, and runs past the region, is trimmed to where the region's last segment on it ends (the user's line that closes the profile, the new outline's corner); only an end that nothing else holds moves (an old corner that only other stale lines share gets a point of its own), only when the points constrained onto the line stay on what is left and no dimension measures it, and only when every used region keeps its name and area;
- a projection that would still not follow (kept, lost, or with stale or unfollowed entities left) is unlinked: its entities stay as fixed references and the sketch stops warning; one whose entities all go goes with them. A projection is never linked again by geometry (`by_geometry`): following by geometry moves its entities to the nearest curves of the source, which can change the profiles and faces later features and other sketches see;
- a region whose name changes and that a later feature uses is a warning; the whole is one undo step, and it is refused when there is nothing to clean up.

## Project Again

`sketch.project_again` repairs a linked projection that did not follow its source at the last evaluation: one that kept its geometry (`kept`: its curves do not match the source's) or has entities that found nothing like them (`unfollowed`) or that match nothing of the source (`stale`). Its source must be there (a `lost` one is for [Clean Up Stale Projections](../topics/projections.md#clean-up-stale-projections)). The projection is made anew from the source's curves as that evaluation found them, as `sketch.project` makes it (joined to the other projections of the same body, `by_geometry` from then on), and what the sketch tied to its old entities goes with them where that is unambiguous:

- the old outline is laid over the new one (its bounds moved and scaled onto the new outline's), so that an outline that moved or was resized covers itself;
- an old curve goes to the new curve of its kind (a circle and an arc count as one kind) that covers the most of it: the new curves nearest to more than half of 17 points along it, new curves on one line or one circle counted together (an arc split in two goes to its larger piece); a curve no new one covers so goes nowhere;
- a point of such a curve goes to the new curve's point in the same role (a line's end, either way round; an arc's centre and ends), another point to the new point nearest to where it lies; each only within a tenth of the new outline's size, and the nearest only when no other new point is within twice its distance;
- a constraint or dimension on them moves with them when every one of its entities of the projection moves (one that needs an arc's ends or length, as Arc Length or Midpoint, stays off an arc that became a circle), and so do the ends of the user's curves on its points and an offset whose curves all go one to one to curves of their kind; constraints that then say nothing (two arcs Equal that became one circle) go;
- a new entity that takes the place of old ones takes the lowest of their ids, so that the regions keep their names where their outline is the same; a region whose name changes and that a later feature uses is a warning;
- the old entities go; one that something still needs (a constraint or a dimension that did not move, a pattern, an offset or a text, a curve of the user's ending on a point that did not move) stays outside the projection, a curve as a construction reference, listed in `kept` with what holds it, so that nothing is dropped silently; points the projection shares with another projection stay as they are;
- the whole is one undo step; the sketch must solve after it, or it is refused.

A projection that only moved or was resized follows on its own, without Project Again: one recorded without `by_geometry` (an import's, or one in a file written without the field) whose source lists the same curves in another order or from another start, and one with `by_geometry` whose nearest-first pairing would tear its arcs from the curves they share points with, follows when another pairing (the order of the lists, or nearest once the old outline's bounds are laid over the new one's) pairs every entity with one of its kind, leaves none of the source's over and tears nothing. A pairing that puts an end two of its lines share in two places (a square face turned 90 degrees about its corner) gives way the same way, also to the order of the lists with every curve in its listed direction; where no pairing keeps the shared ends together (the source's edges came apart there), the lines follow each their own edge, the shared end with the first of them. A projection also follows whose arcs of one circle, joined end to end, come from the source as one arc of their whole sweep (the kernel does not split such a rounded end): that arc is split as the projection's are, at the same angles from its start, and the projection keeps its pieces (only where every such run of the projection splits that sweep the same way).

The `timeline` query's `project_again` counts the projections it repairs; the application offers it in the sketch's context menu, under the warning in the Sketch Palette and in the timeline's tooltip.

## Project Sketch Again

Brings a whole earlier sketch projected into a sketch up to date with that sketch: a master sketch of a parent component projected into sketches of its child components, or a sibling's sketch. A whole sketch projected (`sketch.project` with `source: {"sketch": "F1"}`) is one linked projection per curve. Evaluation follows a curve that changes (a dimension of the master sketch); a curve added to the source afterwards has no projection, and one taken out of it leaves its last geometry with a warning.

```json
{"cmd": "sketch.project_sketch_again", "sketch": "F4", "source": "F1",
 "replacement": "F2", "occurrence": "O1"}
```

| Command | Fields | Result |
|---|---|---|
| `sketch.project_sketch_again` | `sketch` (the sketch with the projection); `source` (the projected sketch); `replacement` (optional: another earlier sketch of the same component as `source`, followed in its place); `occurrence` (optional: the occurrence path the source is projected through, `""` for the sketch's own component) | the editing commands' fields and `sketch_again`: `source` (the sketch followed now), `added` (`{source, entities}` by the source's curve), `updated` and `missing` (`{source, carried, kept, left}` as `sketch.project_again` lists them), `unchanged` and `unsure` (curve ids); `notes` and `warnings` (below); one undo step (`Project Sketch Again in Sketch3`) |

- Only the linked projections of curves of `source` count (a projection of a point of it stays as it is).
- `occurrence` is needed when the sketch projects `source` through more than one occurrence (a component placed twice): the command never picks one of them, and the projections through the others stay as they are. New projections take the same link.
- Without `replacement`, each curve of `source` (as evaluated, before the sketch: the only place a source can be) is compared with the projections: one with a projection that follows it is `unchanged`; one whose projection does not follow it is projected anew (`updated`, as `sketch.project_again` does: ids, constraints and dimensions kept where they map); one without a projection is projected, linked (`added`, construction geometry when all the projected curves are); a projection whose curve is gone is taken out (`missing`): its entities go, and those a constraint, a dimension, a pattern, an offset, a text or a curve of the user's still uses stay as construction references.
- A projection that maps takes that curve as its source and is projected anew from it (its ids kept); one that does not is taken out as `missing` and listed in `unsure`; the replacement's curves nothing maps to are added.
- Refused in words, nothing changed: a sketch without a linked projection of `source` (with Projection Link off: "turn it on to project the sketch again"), two occurrence links without `occurrence`, a replacement that is the sketch itself, comes after it in the timeline ("edit the earlier sketch, or move one of the two in the timeline where what they use allows it"), uses its geometry (directly or through other sketches), is no sketch, does not evaluate, or is in another component than `source`.
- `notes` give the counts ("curves of the projected sketch added: 1"); `warnings` say what to check before keeping it: curves kept as construction references and what holds them, constraints and dimensions left on old geometry, unsure curves, and the regions later features use whose names change.
- The `timeline` query gives a sketch that projects whole sketches `sketch_projections` (how many sketches), which offers it in the Timeline's and Browser's menus.

## Project far from the sketch's origin

`sketch.project` (and every path that goes through other sketches' curves, Intersection Curves, the automatic face outline, the bodies' references that snaps and dimensions materialize), Project Again and the following of linked projections decide whether two projected curves or points are the same by the size of the projected geometry, not by its distance from the sketch's origin. The tolerance is each step's relative one (`SAME` = 1e-7 for repeats and joins, `MATCH` = 1e-6 for following, 1e-6 for Project Again's supports) of the diagonal of the box around the geometry (at least 1 mm), plus a floating-point allowance of 1e-11 of its distance from the origin. So 215 km from the origin (a body extruded from a DXF drawing at its own coordinates, or a sketch whose origin is there) a bore's two silhouettes 16 mm apart stay two, the edges of an extrusion picked one at a time each come in, and short lines stay lines:

- a line is a point when it is shorter than 1e-7 of its own length (seen end on), plus the allowance;
- the ends of a projection's curves share a point within 1e-9 of the largest curve's size plus the allowance (far from the origin the ends of curves that meet differ by more than 1e-9 of their size);
- a spline is seen edge on within 1e-9 of its size plus the allowance;
- the face outline's own point tolerance (`kSamePoint`) has the same allowance of the points' distance from the model origin.

### The application's matching and the Intersection Curve far from the origin

That match has the model's tolerance: 1e-6 of the item's size (the diagonal of the box round a curve's ends, middle, centre and control points, at least its diameter and at least 1 mm; nothing for a point) plus 1e-11 of its distance from the sketch's origin, so that 215 km from the origin a body corner 10 mm from one used before is not taken for it.

- The bore's face projected into a sketch on XZ is its two rims and two silhouettes, again nothing new with the warning; the side edges and the far face's edges picked one at a time into sketches on XZ and XY each come in as their line, point or circle, a line projected before again adding nothing with the warning; linked and unlinked. The far design is saved as `project-far-origin.mitcad` in the test's work folder.
