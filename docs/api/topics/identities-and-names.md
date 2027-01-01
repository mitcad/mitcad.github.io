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

## Names after a sketch change

A side face is named by its segment, so a sketch edit that gives the segment another neighbour renames the face although it is the same face: deleting the arc `c72` at a corner and adding the circle `c103` there turns `F31:side(c71[c104,c72])` into `F31:side(c71[c104,c103])`. Features find such faces, edges and vertices again, wherever they resolve a name on a body: fillet and chamfer edges, faces and reference faces, the faces of shell, draft, offset, delete, replace and split face, tools and targets on faces, extents to faces, sketch planes and projections, hole placements, threads, loft sections, sweep guide surfaces and paths of edges, patterns of faces, construction geometry, alignments, joints and assembly constraints:

1. A name that finds what it names is used as it is.
1. A face name that finds no face finds the faces of the same feature and role whose key has the most curves in common with it: a side face's segment must have the same own curve (then the most end curves, those at the same end first), a region key the most shared curves; names in keys (a fillet's edge, a shell's face) compare the same way. A reference takes the best match only when it is the only one (the pieces `#k` of one face count once); a tie fails with the candidates: `F31:side(c71[c104,c72]) is ambiguous after a sketch change: F31:side(c71[c103,c72]), F31:side(c71[c104,c103])`. The error speaks of a sketch change only where no candidate has the sketch keys (the segments and regions) of the reference; a tie of names that differ otherwise, such as in the piece of a modelled thread a chamfer was made on, reads `… is ambiguous after an earlier change: …`.
1. An edge name `E{A|B}` that finds no edge finds A and B each by rule 2 and takes the edges between the faces found: one with `#k`, all without. Of tied faces only those that meet the other face count; several edges so found fail as a tie does, except where geometry settles the tie: a joint origin reads only a circular edge's centre and axis, so several arcs of one and the same circle (a ring's circle that a shortened face's end cuts in two where its long edge cut it once) give it one frame, and the first is taken, without a warning (the joint means the same circle). Arcs of different circles and straight pieces fail with the candidates. A feature's edge (a fillet's, a chamfer's, a path's) whose name found its edge in an earlier evaluation is settled by where that edge was: the candidate whose middle is nearest to it is taken, with the warning of a renamed edge ([Tied edges and where they were](../topics/identities-and-names.md#tied-edges-and-where-they-were)); candidates equally near fail with the candidates.
1. A vertex finds each of its faces by rule 2.
1. A name with nothing like it fails (`the body has no face …`).

A hole that an ordinary feature (an Extrude cut, a Combine) cut into a sheet has two names: the cut's own wall, `F5:side(c1)`, and, once a later sheet feature built the sheet again, the sheet's, `F3:sheet_side0(F5:sheet_curve(0))`. Before rule 2 a face name by either finds the wall by the other, as the sheet records them (`cut_walls` of [`sheet_state`](../topics/queries.md#sheet_state)), also for an edge or a vertex of it and in a key; the feature does not warn, as nobody changed the hole. So a projection, a joint origin or a fillet on the hole holds when a Sheet Cut is put before it, suppressed or deleted. On a mirrored or patterned copy of the sheet the two names are the copy's, `F6:inst1(F5:side(c1))`, and the sheet's; where a join makes one sheet of the two, the copy's name finds the copy's wall only, never the original's. A hole that is gone stays gone, and a name that several walls of the sheet carry fails with the candidates (`a reference is ambiguous after the sheet was built again: it could be any of 2 walls`). The same holds for a cut across a bend, in the bend and in the panels beside it, where its wall is square to the sheet. Such a wall is one face as the cut leaves it, and one in each panel and bend it runs through once the sheet is built again: an edge or a vertex of it finds the one that meets its other faces, the whole wall as a face is then any of several walls (the error above), and a face reference to one of them finds the cut's whole wall when the sheet feature goes, with the warning `… after an earlier change joined its pieces`. A wall that leans in the bend, which `sheet_walls` `square` makes square there, is another wall and has no record: rule 5.

A join makes one face of those of its bodies that lie in one surface, and one edge of their edges along it. A name from before that (a design saved while the kernel could not merge the faces, or whose bodies touch only since) that finds nothing now, or an edge name without `#k` that finds several edges, means what it meant in the bodies before the join, where that was exactly one place:

- The same edge, face or vertex as then is taken, with the warning `… after an earlier change joined its pieces`.
- An edge or face that is only a part of a longer edge or a larger face now is taken where the feature lists every part of it, where a fillet or chamfer has Tangent Chain on, and by a reference that reads only its plane, surface, line or circle (a sketch plane, an extent to a face, an axis, a joint origin on a circle).
- Any other reference to such a part fails: `the body has no edge E{…} of its own any more: an earlier join made it one of the 3 parts of edge E{…}; pick it again`. The whole edge would take more than was picked.

A modelled thread's pieces are renumbered when the thread gets more or fewer turns ([A modelled thread's end pieces](../topics/feature-definitions.md#a-modelled-threads-end-pieces)). For their names:

- An edge name between a piece of a thread (`<f>:thread(<face>)#n`, `<f>:low_thread(<face>)#k`, `<f>:high_thread(<face>)#k`) and another face that finds no edge, also where the piece still exists elsewhere on the thread, finds the edge with the same `#k` between a piece of the same thread and that face (the other face by rules 1 and 2). Where both ends of the thread meet that face, the end the name means counts: a name from an end means that end; a number along the thread the end whose end piece's number lies nearer to it (the count changes by less than the thread is long); a number below half the pieces' count (an older numbering of the pieces) tells no end. Of several pieces at that end, the one nearest the end. A name counted from one end never finds the other end; when nothing tells the end, or the edges found are several, the name is not found (with suggestions, below).
- A face name in a key (a chamfer's or a fillet's face of such an edge, `F4:chamfer(E{…|F3:thread(…)#22}#0)`) takes another piece of the same thread as like it (rule 2), least alike, and a key's edge `#0` as like the same edge without a number (one edge where there were two), less alike than the same number.
- A face name of a piece that is gone finds the thread's piece only when the thread has one: a face alone says nothing of its neighbours.

The feature warns as for a sketch change (`edge E{…#22…} found as E{…high_thread(…)#0…} after a change in Thread1`), and Auto Fix writes the new name into the definition.

The feature keeps the name it was given (undo and the comparison of versions see no change) and succeeds with a warning (`timeline` status `warning`, the feature's `warnings`), shown in the timeline and the browser as other warnings: `edge E{…c72…} found as E{…c103…} after a change in Sketch10` (the sketch of the profiles of the feature that made the face). Its notice says it in plain words, "an edge found again after a change in Sketch10" (one notice for several edges: "2 edges found again …"), the names its places ([Notices](../topics/notices.md)). Profile regions and face appearances follow the same rule ([Profile references after a sketch change](../topics/profiles.md#profile-references-after-a-sketch-change), [Appearances of faces](../topics/appearances.md#appearances-of-faces)).

Two warnings name no sketch, as only that the pieces of a split face changed is known, not which earlier change did it (a cut moved or deleted, a larger shaft, a sketch edit):

- a plane, axis, joint or other reference to a piece (`…#k`) of a face that is whole again takes the whole face: `face F2:side(…)#0 found as F2:side(…) after an earlier change joined its pieces`; in plain words "a face found again after an earlier change joined its pieces";
- an edge name between a piece of a split face and another face that meet no more takes the edge between another piece of the same split and that face, where there is exactly one: `edge E{…#0|…} found as E{…#1|…} after an earlier change renumbered the pieces of its face`; in plain words "an edge found again after an earlier change renumbered the pieces of its face".

Auto Fix writes the names found, and several equal ones are one notice ("2 edges found again after an earlier change renumbered the pieces of their faces"), as for a sketch change.

## A sketch's split or joined face

Where an edit splits the face into pieces that no longer lie in one plane (a draft made symmetric about a plane across the face: its two pieces lean away from the plane), the name means several planes; the sketch then lies on the largest planar piece, the piece most of the face is on, and warns `face F2:side(…) is split into 2 pieces that do not lie in one plane; the sketch lies on the largest, F2:side(…)#1 (Redefine Sketch Plane puts it on another)`. Where a sketch on a piece (`…#k`) finds its face whole (the draft one-sided again), the sketch lies on the whole face and warns `face F2:side(…)#0 is no longer split; the sketch lies on the whole face F2:side(…)`. Pieces that lie in one plane (a face a cut divided) are one plane: the sketch lies on it, with no warning. The stored name stays as it is; Redefine Sketch Plane stores another. 3D sketches on a face take their plane the same way.

## A face sketch on a tilted face

Every planar face's default frame takes its x axis from the model X axis projected onto the face (+Y for a face facing ±X) and its origin from the design origin's foot on the face, so a face facing nearly ±X whose tilt changes side (a Draft's pull direction flipped, its angle's sign changed) would turn the frame half a turn, and a sketch's curves would land elsewhere, even off the face.

So when an edit places a sketch on a planar face (`sketch.create`, Redefine Sketch Plane onto another face, a sketch added or pasted with a face plane), the edit's recompute finds the frame by the default rule and the plane stores it in the same undo step: `"plane": {"face": …, "body": …, "placed": {"origin": [..], "x_axis": [..], "y_axis": [..]}}`, in the sketch's component's coordinates (for another component's face, after the move into them). At every later evaluation the placed frame is carried onto the face as it is then, the way the face moved:

- tilted (the planes meet in a line, a draft's hinge): turned about that line by the angle between the two normals, so the sketch's curves go where the tilt takes the face, on the same side of it for a tilt of either sign;
- moved along its normal (parallel planes, an extrusion made longer): moved along the normal, the same frame the default rule gives;
- as it was placed: the placed frame itself.

Nothing moves when the sketch is placed (the placed frame is the frame it has). A face turned over (its normal opposite to the placed one's), which no tilt does, gets the default frame. A move of the face within its own plane is not seen (the plane is the same) and moves the sketch no more than the default rule does.

- A face sketch stored without `placed` (a design file written before frames were stored) keeps the default rule, opening and later edits included, so nothing moves in it. Redefine Sketch Plane onto another face stores one.
- Redefine Sketch Plane with the same face (`placed` given or not) is the same plane: the own frame and the placed frame stay. An edit whose definition leaves `placed` out on the same face keeps the stored one.
- Reorient Design turns the placed frame with the design, also of a sketch on another component's face: seen in the sketch's coordinates, that face turns with the design too.
- A 3D sketch on a planar face keeps its frame the same way: [Support, frame and values of a 3D sketch](../topics/feature-definitions.md#support-frame-and-values-of-a-3d-sketch).
- A client may give `placed` itself (`sketch.create`, Redefine Sketch Plane): the frame is then carried from it from the start. A developed plane takes none, and a frame whose axes lie along each other is refused.

## Suggestions for a missing edge

An edge name that finds no edge by these rules fails. Its error (`the body has no edge E{…}`, `edge E{…} no longer exists after Chamfer1`, `edge E{…} does not exist because Fillet1 failed`) is followed by at most five existing edges of the body that share one of the name's faces as rules 1 and 2 find them, each with the face it has in place of the name's other face, and how many more there are:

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

## An edge whose faces no longer meet

An edge name that finds no edge ([suggestions](../topics/identities-and-names.md#suggestions-for-a-missing-edge)) is refused with what tells why. Before the general refusal, one more case is told apart: the feature found the edge in an earlier recompute, and both its faces are on the body (by their names, or found again by them) but no edge runs between them, as when a sketch change puts a round between the two side faces or a parameter change moves one face off the other. The feature then fails with

- the person's message `an edge is gone: the two faces it ran between no longer meet`, its places the edge and the two faces as the body has them (painted while the pointer is over the message);
- the agents' detail `edge E{…} is gone: its faces F… and F… are on the body but no longer meet`, followed by the suggestions. Auto Fix counts it as a reference that is gone.

The refusals that say more come first: `edge E{…} no longer exists after Chamfer1` (the timeline had the edge and an earlier feature took it away) and `edge E{…} does not exist because Fillet1 failed`. An edge between faces that never met (a name that was never an edge, such as one between a block's front and back) keeps `the body has no such edge` / `the body has no edge E{…}`: the feature never found it.

What the feature found is kept for the session: each evaluation records the edges it found by their names, and the document's result cache gathers them per feature: no memory budget drops them, Recompute All and forks keep them, a result read from the result store adds none (a stored failure keeps its words). A design opened afresh whose edge is already gone on its first recompute gives the general refusal.

## Tied edges and where they were

A sketch change can leave an edge's name as like two edges as each other: a ring's circle that a shortened face's end cuts into two arcs, where the face's long edge cut it once (rule 3 of [Names after a sketch change](../topics/identities-and-names.md#names-after-a-sketch-change)).

- **A joint origin** reads only a circular edge's centre and axis. Arcs of one and the same circle give it the circle it meant, so the joint takes the first arc without a warning: nothing changed for it and there is nothing for Auto Fix to write. A renamed arc found alone keeps the warning of a renamed edge, as every renamed reference does.
- Each time its name finds its one edge, the feature keeps where the edge's middle is (half way along a line or an arc; the kernel's middle of another curve), for names a sketch change may rename (a face of the edge, or a name in its key, is named by sketch curves). When the name later ties, the candidate whose middle is nearest to that place is taken, with the warning `edge E{…} found as E{…} after a change in Sketch1`, which Auto Fix writes in as it writes any renamed edge. Candidates whose middles are equally near (within 1e-6 mm), or a candidate the kernel cannot measure, keep the question: `a reference is ambiguous after a sketch change: it could be any of 2 candidates` (`after an earlier change` where no sketch key changed, rule 2).

The places live with the result cache (as the edges a feature found do ([An edge whose faces no longer meet](../topics/identities-and-names.md#an-edge-whose-faces-no-longer-meet)): no memory budget drops them, Recompute All and forks keep them, a result read from the result store brings its own). The design file keeps them in a top-level `edge_places` object, by feature and edge name (`{"F3": {"E{…|…}": [x, y, z]}}`, millimetres in the component's coordinates), only where the feature needs them: for an edge its definition still names whose name the last recompute found under another name or as a tie it could not settle. A feature not evaluated now (suppressed, rolled back, opened and not yet computed) keeps the places its last evaluation needed, or that its file kept, so that a save at another marker writes the same places. Places of names that find their edges stay out of the file, so that a design saves the same whether or not it was computed before. So a design saved while its names find their edges, opened afresh, meets a later tie as a question until its names have found their edges once in that session; a design file without `edge_places` has no places at all. A place is written only by an evaluation whose name found its edge and read only by one whose name did not, so it is not one of the evaluation's reads.
