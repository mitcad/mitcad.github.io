# Portions of sketch curves and profiles assembled across sketches

. Sketch curves may join where an end of one lies on another curve, not only end to end, and a profile may be drawn in several sketches.

**Curves cut at their joins.** Where an end of a curve meets no other curve's end but lies on another curve (within 1e-6 of the largest coordinate, at least 1e-6 mm), that curve is cut there into portions (lines, arcs and circles, ellipses, helices, B-splines by knot insertion). A portion that leads nowhere (with a free end, a tail beyond the join) is left out, again until none is, so a loop keeps the portion of each curve between the joins that close it. The sketches keep their curves whole; only the curves the feature reads are cut, at every recompute, so a change of a sketch that moves a join moves the cut. A closed curve is cut only at two joins or more. Curves joined end to end only are read as before.

**Portions to keep.** Where the cut curves can still close more than one way (a chord across a circle closes with either arc, a point where more than two of them meet beside a cut), each cut curve's portion is chosen by a point: the portion nearest it is kept, the others left out. Without one the feature fails: `the curves close into a loop more than one way where one curve cuts another: choose the portion of each cut curve to keep`; agents read the point and the cut curves (`… at (x, y, z): … (the cut curves: Sketch1 c1)`). An entry's `portions`:

```json
{"sketch": "F1", "curves": ["c1"], "portions": [{"curve": "c1", "at": [0, 10, 0]}]}
```

`at` is in mm, the component's coordinates (where the curve was clicked). Refused at the check: a point that is not finite, a curve the entry does not list (unless `chain`), a curve twice.

**Boundary Surface's loop.** A `boundary_surface` loop of sketch curves only (no edges, no point) cuts its curves so before joining them into the loop (A loop through several sketches); its entries may have `portions`. A genuinely open loop still fails as before, now in words for a person (`the boundary curves do not close into a loop: a curve ends with no curve going on`; agents read the sketch and the point as before), and so does a point where more than two meet without a cut. Guides and a network's curves take no `portions` (`a guide curve is taken whole: it keeps no portions`, `portions to keep are for the curves of a boundary loop; a network runs through whole curves`). A loop with a chain of edges is read as before.

```json
{"type": "boundary_surface", "boundary": [
   {"sketch": "F1", "curves": ["c3"]},
   {"sketch": "F2", "curves": ["c4"]}]}
```

(an arc `c4` of F2 from the end of the line `c3` of F1 to a point inside it fills to that point; the line's tail lies outside the surface.)

**Profiles of curves.** `extrude`, `revolve` and `sweep` take `profile_curves` instead of `profiles`: entries of sketch curves, one per sketch, of planar sketches or 3D sketches (their curves in the sketch plane), each with `chain` and `portions` as above:

```json
{"type": "extrude", "profile_curves": [
   {"sketch": "F2", "curves": ["c4", "c5"]},
   {"sketch": "F3", "curves": ["c4", "c5"]}],
 "extent": {"type": "distance", "distance": 5}, "operation": "new_body"}
```

The curves are cut at their joins and joined end to end. A solid feature takes the areas their closed loops bound in the plane of the first entry's sketch (for a 3D sketch's curves that leave its sketch plane but all lie in one other plane, that plane: see "A 3D sketch's loop in a plane of its own" at the end), as that sketch's profile regions: each loop inside an even number of others bounds a region, the loops directly inside it its holes; every option of a profile (extents, tapers, thin walls along the profile, operations, patterns) is as for regions. Refused at evaluation in words: `the profile's curves do not close: a curve ends with no curve going on`, `the profile's curves do not lie in one plane`, `the profile's curves do not make loops: more than two of them meet at one point` (agents read the sketch, the curve and the point). The side faces are named by their segments as a sketch's are, the first entry's curves `c<n>`, another sketch's `s<sketch>.c<n>` (`F6:side(s3.c4[c5,s3.c5])`, a copied feature's names follow the copied sketch). A surface feature (`"surface": true`, a new body or component) sweeps the loops and open chains, as its `curves`, its faces `side(<curve>)` named so. `profile_curves` go alone: no `profiles`, `curves`, `profile_face`, `wrap` or thin walls along curves (`a profile of curves goes alone: …`); a surface sweep of them takes no twist, taper, guide rail, guide surfaces or frame, as one of `curves`.

A `loft` section `{"type": "profile_curves", "entries": [...]}` is the area of one closed loop of such curves, without holes (`a loft section of curves is one closed loop of them, without holes`), as a `profile` section.

In the application (app/COMMANDS.md, "Portions of curves and profiles across sketches"): Boundary Surface's Portions to Keep; Extrude's Profiles take curves of several sketches as one profile; Surface Extrude, Surface Revolve and Surface Sweep take sketch curves alone of several sketches.
