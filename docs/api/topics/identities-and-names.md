# Identities and names

| What | Form | Notes |
|---|---|---|
| feature | `"F7"` | assigned when created and saved in the design file; its timeline position is separate |
| body | `"F7.b0"` | the creating feature and a number; its display name (`Body1`) is separate and can be renamed |
| component, occurrence | `"C2"`, `"O3"` | `C0` is the root component; names `Plate` and `Plate:2` are separate (see [Components and occurrences](../topics/components-and-occurrences.md)) |
| sketch point, curve | `"p4"`, `"c3"` | one id space per sketch; `sketch.add_rectangle` makes lines `c<k>`..`c<k+3>` (line i from corner i to i + 1, corners counter-clockwise from the anchor) and then their corner points, a circle a curve and its centre |
| sketch constraint, dimension | `"k2"` | one id space per sketch |
| sketch text | `"t5"` | numbered with the points and curves |
| glyph contour of a text | `"t5.g2.c1"` | contour 1 of character 2 (spaces and line breaks counted) of text t5; usable wherever a curve id can stand in a name (`r{t5.g2.c0}`, `F3:side(t5.g2.c0)#1`, `#k` numbering the contour's pieces) |
| profile region | `"r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"` | the sorted segments of its outer boundary; a circle alone is `"r{c5}"`; an end where several curves meet is `c2+c5`, a free end `-` |
| face | `"F3:side(c1[c4,c2])"`, `"F3:end(r{…})#1"` | named by the feature that made it; each feature type lists its face names below; `#k` numbers the pieces of a split face |
| edge | `"E{<face>\|<face>}"` | the two faces that meet there, sorted by text; `#k` when several edges lie between the same faces |
| vertex | `"V{<face>\|<face>\|…}"` | the faces that meet there, sorted |

A reference without `#k` means every piece: `"E{F2:end(…)|F2:side(c1[c4,c2])}"` rounds both halves of an edge a cut divided. A segment `c3[c2,c4]` is the piece of curve c3 between the curves c2 and c4, in the curve's own direction.

## Faces, edges and vertices a sketch change renamed

A side face is named by its segment, so a sketch edit that gives the segment another neighbour renames the face although it is the same face: deleting the arc `c72` at a corner and adding the circle `c103` there turns `F31:side(c71[c104,c72])` into `F31:side(c71[c104,c103])`. Features find such faces, edges and vertices again, wherever they resolve a name on a body: fillet and chamfer edges, faces and reference faces, the faces of shell, draft, offset, delete, replace and split face, tools and targets on faces, extents to faces, sketch planes and projections, hole placements, threads, loft sections, sweep guide surfaces and paths of edges, patterns of faces, construction geometry, alignments, joints and assembly constraints:

1. A name that finds what it names is used as it is.
1. A face name that finds no face finds the faces of the same feature and role whose key has the most curves in common with it: a side face's segment must have the same own curve (then the most end curves, those at the same end first), a region key the most shared curves; names in keys (a fillet's edge, a shell's face) compare the same way. A reference takes the best match only when it is the only one (the pieces `#k` of one face count once); a tie fails with the candidates: `F31:side(c71[c104,c72]) is ambiguous after a sketch change: F31:side(c71[c103,c72]), F31:side(c71[c104,c103])`.
1. An edge name `E{A|B}` that finds no edge finds A and B each by rule 2 and takes the edges between the faces found: one with `#k`, all without. Of tied faces only those that meet the other face count; several edges so found fail as a tie does, except where geometry settles the tie: a joint origin reads only a circular edge's centre and axis, so several arcs of one and the same circle (a ring's circle that a shortened face's end now cuts where its long edge cut it before) give it one frame, and the first is taken, without a warning (the joint still means the circle it meant). Arcs of different circles and straight pieces still fail with the candidates. A feature's edge (a fillet's, a chamfer's, a path's) whose name found its edge before is settled by where that edge was: the candidate whose middle is nearest to it is taken, with the warning of a renamed edge (Tied edges and where they were); candidates equally near fail with the candidates.
1. A vertex finds each of its faces by rule 2.
1. A name with nothing like it fails as before (`the body has no face …`).

A modelled thread's pieces are renumbered when the thread gets more or fewer turns ([A modelled thread's end pieces](../topics/feature-definitions.md#a-modelled-threads-end-pieces)). For their names:

- An edge name between a piece of a thread (`<f>:thread(<face>)#n`, `<f>:low_thread(<face>)#k`, `<f>:high_thread(<face>)#k`) and another face that finds no edge, also where the piece still exists elsewhere on the thread, finds the edge with the same `#k` between a piece of the same thread and that face (the other face by rules 1 and 2). Of several pieces at that end, the one nearest the end. A name counted from one end never finds the other end; when nothing tells the end, or the edges found are several, the name is not found (with suggestions, below).
- A face name in a key (a chamfer's or a fillet's face of such an edge, `F4:chamfer(E{…|F3:thread(…)#22}#0)`) takes another piece of the same thread as like it (rule 2), least alike, and a key's edge `#0` as like the same edge without a number (one edge where there were two), less alike than the same number.
- A face name of a piece that is gone finds the thread's piece only when the thread has one: a face alone says nothing of its neighbours.

The feature warns as for a sketch change (`edge E{…#22…} found as E{…high_thread(…)#0…} after a change in Thread1`), and Auto Fix writes the new name into the definition.

The feature keeps the name it was given (undo and the comparison of versions see no change) and succeeds with a warning (`timeline` status `warning`, the feature's `warnings`), shown in the timeline and the browser as other warnings: `edge E{…c72…} found as E{…c103…} after a change in Sketch10` (the sketch of the profiles of the feature that made the face). Its notice says it in plain words, "an edge found again after a change in Sketch10" (one notice for several edges: "2 edges found again …"), the names its places (Notices). Profile regions and face appearances follow the same rule ([Profile references after a sketch change](../topics/feature-definitions.md#profile-references-after-a-sketch-change), [Appearances of faces](../topics/commands.md#appearances-of-faces)).

## A sketch's face split or joined by an earlier edit

Where an edit splits the face into pieces that no longer lie in one plane (a draft made symmetric about a plane across the face: its two pieces lean away from the plane), the name means several planes; the sketch then lies on the largest planar piece, the piece most of the face is on, and warns `face F2:side(…) is split into 2 pieces that do not lie in one plane; the sketch lies on the largest, F2:side(…)#1 (Redefine Sketch Plane puts it on another)`. Where a sketch on a piece (`…#k`) finds its face no longer split (the draft one-sided again), the sketch lies on the whole face and warns `face F2:side(…)#0 is no longer split; the sketch lies on the whole face F2:side(…)`. Pieces that lie in one plane (a face a cut divided) are one plane: the sketch lies on it as before, with no warning. The stored name stays as it is; Redefine Sketch Plane stores another. 3D sketches on a face take their plane the same way.

## A face sketch keeps its place when the face tilts

Every planar face's default frame takes its x axis from the model X axis projected onto the face (+Y for a face facing ±X) and its origin from the design origin's foot on the face, so a face facing nearly ±X whose tilt changes side (a Draft's pull direction flipped, its angle's sign changed) would turn the frame half a turn, and a sketch's curves would land elsewhere, even off the face.

So when an edit places a sketch on a planar face (`sketch.create`, Redefine Sketch Plane onto another face, a sketch added or pasted with a face plane), the edit's recompute finds the frame by the default rule and the plane stores it in the same undo step: `"plane": {"face": …, "body": …, "placed": {"origin": [..], "x_axis": [..], "y_axis": [..]}}`, in the sketch's component's coordinates (for another component's face, after the move into them). At every later evaluation the placed frame is carried onto the face as it is then, the way the face moved:

- tilted (the planes meet in a line, a draft's hinge): turned about that line by the angle between the two normals, so the sketch's curves go where the tilt takes the face, on the same side of it for a tilt of either sign;
- moved along its normal (parallel planes, an extrusion made longer): moved along the normal, the same frame the default rule gives;
- as it was placed: the placed frame itself.

Nothing moves when the sketch is placed (the placed frame is the frame it has). A face turned over (its normal opposite to the placed one's), which no tilt does, gets the default frame. A move of the face within its own plane is not seen (the plane is the same) and moves the sketch no more than the default rule does.

- Redefine Sketch Plane onto another face stores one.
- Redefine Sketch Plane with the same face (`placed` given or not) is the same plane: the own frame and the placed frame stay. An edit whose definition leaves `placed` out on the same face keeps the stored one.
- Reorient Design turns the placed frame with the design, also of a sketch on another component's face: seen in the sketch's coordinates, that face turns with the design too.
- A 3D sketch on a planar face keeps its frame the same way: the edit that places it on the face (`sketch3d.create` with a face `support`, an edit of its definition whose `support` is another face, a 3D sketch added or pasted on a face) stores the frame in the support, `"support": {"face": …, "body": …, "placed": {…}}`, in the same undo step, and later evaluations carry it onto the face, so its points and curves stay on the same side of a face whose tilt changes side. The frame stored is the support's, before the 3D sketch's own frame and its placement on the support, which apply on the carried frame as before. A planar face sketch converted to 3D keeps its plane as the support, with its placed frame or without one, and converted back keeps it the same way.
- A client may give `placed` itself (`sketch.create`, Redefine Sketch Plane): the frame is then carried from it from the start. A developed plane takes none, and a frame whose axes lie along each other is refused.

## Suggestions for an edge that is not found

An edge name that finds no edge by these rules still fails. Its error (`the body has no edge E{…}`, `edge E{…} no longer exists after Chamfer1`, `edge E{…} does not exist because Fillet1 failed`) is followed by at most five existing edges of the body that share one of the name's faces as rules 1 and 2 find them, each with the face it has in place of the name's other face, and how many more there are:

```text
edge E{F2:end(r{…})|F2:side(c1[c4,c2])} no longer exists after Chamfer1;
existing edges of body F2.b0 that share a face with it (suggestions only,
not applied): E{F2:end(r{…})|F3:chamfer(E{…})} (F3:chamfer(E{…}) instead
of F2:side(c1[c4,c2])), E{F2:side(c1[c4,c2])|F3:chamfer(E{…})}
(F3:chamfer(E{…}) instead of F2:end(r{…})), … and 3 more
```

- They are suggestions only: the feature fails, its stored reference is not changed and no feature takes a suggested edge. Pick one and edit the feature. A name found again by rule 3 (one edge) is used with its warning, and a tie fails with its candidates, as above.
- Best first: edges between the same two faces (another `#k`), then, for a missing piece of a modelled thread, the edges between another piece of that thread and the name's other face (the thread's pieces renumbered, before the edges that keep the piece number), then edges whose other face was made on the name's other face (a chamfer or fillet of the edge, an offset of the face), then edges whose other face is like it by rule 2, then the rest; each group in text order.
- None when neither face of the name is found (a face found only as a tie counts as not found), when the faces found have no edges, or when the geometry kernel cannot list edges.
- The lookup reads the body's edge list once, reads only the names that hold a found face, and keeps only the best five: a large body's edges never fill the message.
- The `tangent_chains` query's error for an edge the body lacks lists them the same way.
