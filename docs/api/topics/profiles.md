# Profiles

## Profile selections

The `profiles` of extrude, revolve, sweep and helix select an area of their sketch, the same in a preview and in the feature:

- A selectable area is one profile region: a face of the planar arrangement of the sketch's curves with its holes, as the application shows and highlights it. Nested and overlapping shapes are separate regions: squares A, B and C, each inside the one before, make the ring between A and B (B its hole), the ring between B and C and the square C; two overlapping shapes make each one's own part and their overlap.
- A sketch whose plane is a planar body face also uses that face's named boundary edges in the arrangement. They are transient profile geometry, not sketch entities or projections. A line across the face splits it; an octagon inside a circular face adds the region between them. Construction curves do not split profiles, face holes stay holes, and closed sketch regions outside the face remain selectable.
  - Such regions carry `"face_bounded": true` in `profiles` and the `sketch` query's `regions`. Their keys use `b{<edge>}` for a boundary curve, for example `r{b{E{F2:end(r{c2})|F2:side(c2)}}}`.
  - A one-sided open edge constructed from a sketch profile uses `b{O{<source profile face>|<source segment>}}` instead, for example `b{O{F2:patch(r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]})|c1[c4,c2]}}`. This names the actual source profile segment in its creating face's namespace; a profile Patch accepts regions of one sketch only. It is not an edge index, a coordinate-derived identity or a fictitious pair of adjacent faces. Ordinary face and edge selections keep their names; `O{...}` is a profile-boundary reference only.
  - Intersection ends use the same curve names; face edges in a hole also participate in the region's key. These are ordinary profile references accepted by Extrude, Revolve and the other profile consumers, including previews and joins or cuts.
  - Boundaries follow the supporting body on recompute. Redefining the sketch onto another plane, or offsetting it off its face, removes them; a feature using one then reports `has no profile`, rather than falling back to a remaining region sharing only a sketch curve. Source-profile boundary provenance follows explicit operation history and survives stored results and save/reopen.
  - A boundary without a usable named edge or unambiguous source-profile provenance retains the sketch's own regions and reports a warning that face-bounded profiles are unavailable. History that merges distinct provenance references or splits one into ambiguous boundary pieces is diagnosed rather than numbered by geometry.
  - A reference whose key has no boundary curve and is not one of these regions (a region of the sketch's own curves that the face's edges cut: a design saved without face-bounded regions, or a face that changed under the sketch) means the region the sketch's curves bound by themselves: it is found exactly, without a warning, not as the face-bounded piece most like it.
- The face's edges and the outline a sketch got when it was made (`sketch.create` with `project_face`, a projection with `"automatic": true`) are **automatic boundaries**: geometry the user neither drew nor chose, which does not split what the user drew. The sketch's other profile curves (drawn curves, texts, projections the user made) are its **own curves**, and an **own area** is a region of the own curves alone, with its holes.
  - An own area is one profile region whatever automatic boundaries cross it, keyed as without them: a circle across the face's edge is one disc (`r{c5}`), a rectangle reaching past the face is one region with its holes, and a hole of the face inside it makes no hole in it.
  - Outside every own area the automatic boundaries bound regions as above: the face's leftover around the shapes, a region closed by drawn lines and the face's edge, the face alone. A line across the face splits it (a line closes no area), and so does an edge the user projected: a projection the user made is a choice. A 3D sketch on a face follows the same rule. There is no preference for it: the regions are part of the design.
  - A key with an automatic boundary inside an own area (a piece of the own area that the boundary cuts, as some saved designs store) means that piece, found exactly and without a warning, so that those designs keep their bodies; new picks take the own area.
  - A face outline without the `automatic` mark counts as the user's: one projected by hand, and the outline of a design saved without the mark (it cannot be told from a Project of the face as the sketch's first step). Curves of the automatic outline the user chose with `sketch.set_profile_boundary` (the projection's `boundaries`) are own curves too ([Profile Boundary](../topics/profiles.md#profile-boundary)).
- The selected area is the odd/even (XOR) composition of the selected regions: covered by an odd number of them, it is extruded. Regions of one sketch never overlap, so that is each selected region once: the outer ring alone is A minus B (its hole stays a hole, it is neither filled nor taken away twice), the outer ring and C are A minus B plus C (A xor B xor C), all three regions are A; the two own parts of overlapping shapes leave their overlap out (their xor). The order of the list does not matter for the area.
- The list is a set: a reference listed twice is read once (a definition keeps it once), and references that find the same region (a key that changed with the sketch and the current key) use it once. Neither is an error; an empty list is (`no profiles selected`).
- Toggling is the application's: a click on a selected region takes its entry out (every entry that finds that region; a click on one piece of a region a sketch edit split takes out that piece, the reference's other pieces staying listed under their own keys), a click on another one adds it (app/COMMANDS.md, "Selection inputs"). The application tells by the `profile` query whether a click is on a selected region, whatever key the selection keeps for it:

| Query | Fields | Answer |
|---|---|---|
| `profile` | `sketch`, `region` (a region key of it) | the region a profile reference means in the current state of the sketch: `sketch`, `region` (its current key: the same key, or the main region found when the sketch changed, [Profile references after a sketch change](../topics/profiles.md#profile-references-after-a-sketch-change)), `regions` (the current keys of every region it means, the main one first: more than one when a change split it; a whole text's letters, [A whole sketch text as one profile](../topics/profiles.md#a-whole-sketch-text-as-one-profile)), `exact` (the key is the region's own); null when no region shares a curve with it. `profile_shape` (the bridge) draws all of them |

## Profile references after a sketch change

A sketch edit can rename the regions later features use: their keys are made of curve ids, and a curve that crosses, touches or leaves a region's boundary after the edit changes the key. A reference whose key is not a region's own any more is found again:

1. Each segment `c3[c2,c4]` of the key is traced on the current curves: the pieces of `c3` from where it meets `c2` to where it meets `c4` (both may meet it there with other curves). When the traced segments close one loop, the regions inside it are what the reference selects: the region renamed, or all pieces of a region the edit split (a bar lengthened across another curve keeps both of its parts selected, so the area that was selected stays selected). Regions in a hole of those pieces (islands inside) stay out, as the old region's holes did. A hole that the change took across the outline stays out too: a 40 x 20 plate less a hole whose diameter grows to 24 is found as its left and right pieces, not the piece of the plate inside the circle. The key names only the outline, so the holes are read from the curves: an area that curves outside the key bound alone (the key's curves crossed freely) stays out when it holds none of the outline's corners, does not reach the outside of every region, and lies more inside the outline than outside it. A line across the region (it bounds no area), a region lengthened across another curve (its pieces hold corners) and a region grown into an outline lying mostly outside it keep every piece.
1. When the key's segments trace no loop (a curve of it is gone, or does not meet the curve at its end any more), the reference means the region with the most curves in common, then the most identical segments, then the fewest other curves, then the largest. Every other region as like it by the first three is selected too, as the pieces of a split region are: a region between two outlines that a change moved apart (two letters of a text on a tight arc, overlapping until the text was flipped to the arc's other side) names pieces of both, and both letters' regions are what it selected, not the larger alone.
  - In a sketch on a face, the curves the user drew count first: the region with the most of the key's drawn curves on its boundary (its holes' too: a ring's own key names only its outer circle), and only then the rest of the order above. The face's edges and the outline projected when the sketch was made move with the face, so a change of the face can take them off the drawn curves they cut: a piece of a tube's ring that the face's long edges cut, its key naming both edges, is found in the ring once the face is shortened past it, not in the face's leftover, which then holds both edges and a piece of the ring's rim.
  - A face edge the key names counts as there while the face has it, also when it bounds no region (the face lies wholly inside an area the user drew): such a key finds that area. A stored piece of the area that another reference of the same feature finds exactly is then part of the area and is left out, so that the feature takes the area once (the selected regions compose odd/even). Every feature that takes several references of one sketch together leaves it out so: Extrude and the other profile features, the sheet's Face and Flange, and the folded sheet's cuts (Cut, its cut on a Lofted Flange) and Perforate's outline. A loft section is one reference (its main region), and Auto Fix writes the keys the warnings name: the fixed feature leaves the piece out by the same rule when it is computed.
1. A key that shares no curve with any region fails the feature: `Sketch1 has no profile r{…}`. So does a key naming a face edge the face does not have (the face is gone or another one).

The main region (the piece with the most curves in common, by rule 2's order) carries the referenced key, so that the faces made from it keep their names (`F2:end(r{…})`); the other pieces carry their own keys. The feature keeps its definition and succeeds with a warning, shown in the `timeline` (status `warning`) and the `feature` query's `warnings`, as renamed faces do ([Faces, edges and vertices a sketch change renamed](../topics/identities-and-names.md#faces-edges-and-vertices-a-sketch-change-renamed)): `region r{c5[c11,c13],c11[c5,c12],…} found as r{c3[c11,c13],…} + r{c3[c11,c13],…} after a change in Sketch1` (the current keys, the main one first); its notice reads "a region found again after a change in Sketch1. MitCad built from the profile it found in its place; …" ("a region found as 2 regions …" for a split one), the keys its places of kind `region` with the sketch's uid and the stored key its `picks` ([Notices](../topics/notices.md)). A loft section, one region, lofts the main piece and warns that the section was split. Reverting the edit restores the keys and removes the warning.

## A whole sketch text as one profile

A profile reference may name a whole sketch text instead of one region: `{"sketch": "F1", "region": "r{t5}"}`, the region key `r{t<n>}` with the text's id and no segments. At each evaluation it means every region of the text's ink as the text lays out then: the regions a point deep inside lies within an odd number of the text's glyph contours, the strokes of its letters and never a counter (the inside of an `O`, the two of a `B`); for a QR code its dark modules; pieces that other curves of the sketch cut out of a stroke are ink too. A text that a parameter or a configuration changes keeps all its letters.

- No warning of a region found under another key.
- The `profiles` query marks the letters it means as `consumed`. With `"texts": true` it says of each region which texts' letters it is (`text_ink`, the regions `r{t5}` means) and in which texts' letters it is an opening (`text_openings`: inside the text's contours, not ink, and bounded outside by a curve of the text, so that a shape drawn inside an `O` is none). The panels take a list that holds every ink region of a text as `r{t5}`; the model keeps a list as it is given.
- A letter's or a counter's own key (`r{t5.g1.c0}`, `r{t5.g1.c1}`) means that region alone. The design file stores `r{t5}` as it is; a copy of the sketch keeps it (text ids are local to their sketch).
- Explode Text turns a whole-text profile in a list into one profile per region of the text's ink, each under its key after the explode; one that no single region matches is a warning, as other lost names are.
- A Sheet feature that refuses split profiles (one region per reference) takes a text of one letter only.

## The outline set

A sketch's outline set is the areas a person means by its closed shapes when they nest without crossing: a plate with holes is the plate less the holes, an island inside a hole is added, and separate outlines are each one. Extrude and Revolve start with it, a whole sketch picked for their Profiles gives it, and Show profiles fills it (app/COMMANDS.md "Profiles of a whole sketch and the outline set").

- When no two of the sketch's own curves cross through each other, it is every region the sketch's own curves bound (not `face_bounded`) at an even nesting depth, the depth being how many holes of the other such regions the region lies in. A plate with two holes and a square island inside one gives the plate's ring and the island; two separate rectangles give both; regions side by side, which share a boundary piece (a rectangle split by a line, a cross of two lines in a rectangle), are all of it: the whole rectangle. Concentric circles alternate: the outer ring, the third ring, and so on.
- **Crossing** means that two of the sketch's own curves pass through each other at a point where one of the areas about it is outside every region or inside a hole (two overlapping circles, a circle across a rectangle's side): which areas are meant is not clear, so the sketch has no outline set (`outline_set` empty, `curves_cross` true). A curve that ends on another, curves that touch (a slot against a rectangle, a circle inside another touching it), and curves that cross only inside an area (a cross in a rectangle, which divides it as a line does) do not cross. The supporting face's edges are not the sketch's own curves, and on a face sketch neither is the outline projected when the sketch was made: whether curves cross is read from the own curves alone, so a circle drawn across the face's edge is one disc in the outline set, while two overlapping drawn circles on the face still cross.
- Regions bounded in part by the supporting face's edges (the face's leftover region around the drawn shapes) are not part of it, and their holes do not count in the depth: a circle drawn on a face is in the set. Where the automatic outline lies on the face's edge, the leftover region is bounded by that outline, which is the same leftover: while the sketch's own curves bound an area, a region bounded in part by the face's edges or by that outline is not part of the set and its holes do not count, so a circle drawn inside the face is the set, not a hole of the face less the disc. When the own curves bound no area (the outline alone, lines drawn from edge to edge), the regions that outline bounds are the set, as any closed curve's. Such a leftover row of the `profiles` query has no `outline`, as a face-bounded one.
- Construction curves bound nothing, as for every profile.

The `sketch` query gives `outline_set` (region keys) and `curves_cross`; each row of the `profiles` query gives `outline` (true or false) for a region the sketch's own curves bound in a sketch without crossing curves, and `curves_cross: true` for every region of a sketch with them. A row with `"outline": false` is what Show profiles draws without fill.

## Profile Boundary

The face's outline a sketch got when it was made (a projection with `"automatic": true`) is an automatic boundary: it does not split an area the sketch's own curves close ([Profile selections](../topics/profiles.md#profile-selections)). With bosses standing on the face, the outline holds their circles, and an inset of the outline (drawn, or an offset of its lines) is then one profile with the bosses' footprints inside it. Profile Boundary chooses curves of the outline that bound profiles as the user's own curves do, while they stay curves of the linked outline:

| Command | Fields | Result |
|---|---|---|
| `sketch.set_profile_boundary` | `sketch`; `curves` (curves of the sketch's automatic outline, `c12`); `boundary` (default true: they bound profiles; false: they are automatic boundaries again) | the editing commands' fields; one undo step `Profile Boundary in Sketch3`; a curve that is not of the automatic outline (a drawn curve, a projection the user made, which bounds profiles already) is refused in words (`only curves of the face's outline that the sketch got when it was made can be chosen to bound profiles`, the curve's id in the detail) and nothing changes |

- The choice is the projection's `boundaries` (`["c12", "c14"]`, sorted, left out when empty), saved with the design and shown in the `sketch` query's `projections`.
- A chosen curve is an own curve of the sketch: a chosen circle inside an own area makes a hole in it, and the circle's disc is a profile of its own (`r{c12}`); choosing only some circles leaves only their footprints out. The area keeps its key (a region is keyed by its outer loop), so an Extrude that uses it takes the holes too. Without an own area around them (no inset), the face-bounded region around the footprints stays as it is, with its key.
- The curves follow the face's edges as the outline does (they stay its entities), and stay chosen. Project Again carries the choice to the curves the old ones went to; a curve the outline does not list any more (deleted, converted with Convert to Unlinked Sketch Geometry, which makes it the user's anyway) leaves the list.
- 3D sketches have no automatic outline and no Profile Boundary.

The application's Profile Boundary (`sketch.profile_boundary`, SKETCH › MODIFY) sends it with the selected outline curves.

## Autoselect profile groups

| Query | Fields | Answer |
|---|---|---|
| `autoselect_profiles` | none | the current profile groups for Solid mode's Autoselect box: `eligible`, `sketch`, `component`, and the region keys `projected`, `drawn`, `hybrid` and `all` (below) |

```json
{"query": "autoselect_profiles"}
{"eligible": true, "sketch": "F3", "component": "C0",
 "projected": [], "drawn": ["r{c9}", "r{c11}", "r{c13}"],
 "hybrid": ["r{c1[c7,c3],c3[c1,c5],c5[c3,c7],c7[c5,c1]}"],
 "all": ["r{c1[c7,c3],c3[c1,c5],c5[c3,c7],c7[c5,c1]}", "r{c9}", "r{c11}", "r{c13}"]}
```

Only the final item of the whole history can qualify: an evaluated, unsuppressed sketch with closed regions, no feature using the sketch and the timeline marker at the end. A consumer of any of its profiles, curves or points makes the whole sketch used; suppressed consumers and consumers beyond the marker count too. The query never searches older sketches. Otherwise it returns `eligible: false`, null `sketch` and `component`, and empty group lists. The application controls Solid-mode visibility and maps the component to its displayed occurrence.

The three origin groups are disjoint, and `all` is their union, with each current region key once. Every segment of a region's outer boundary and holes contributes its original curve's provenance. `reference` entities (including unlinked projections) and entities in linked `projections` are projected; other sketch curves and text contours are drawn. `fixed` alone does not make a drawing projected. A region with both origins is hybrid. Intersection segments retain their source curve's origin.

For a projected rectangle containing three drawn circles, the three circle interiors are drawn and the surrounding rectangle region is hybrid: its holes have drawn boundaries. Nested loops likewise produce individual regions with their immediate holes, not one selection per closed curve. Open curves and construction geometry add no candidates on their own; an open curve may help bound a closed region where it intersects other geometry.

This query neither changes selection nor creates features. The application toggles each candidate against the actual current selection, preserving unrelated items; hover only previews. Query again after edits, undo/redo and timeline changes. Keys are current exact identities, not cached or best-matched references; `profiles` lists the current identities of all evaluated sketches when pruning stale application selection.

## Portions of sketch curves and profiles assembled across sketches

Sketch curves may join where an end of one lies on another curve, not only end to end, and a profile may be drawn in several sketches.

**Curves cut at their joins.** Where an end of a curve meets no other curve's end but lies on another curve (within 1e-6 of the largest coordinate, at least 1e-6 mm), that curve is cut there into portions (lines, arcs and circles, ellipses, helices, B-splines by knot insertion). A portion that leads nowhere (with a free end, a tail beyond the join) is left out, again until none is, so a loop keeps the portion of each curve between the joins that close it. The sketches keep their curves whole; only the curves the feature reads are cut, at every recompute, so a change of a sketch that moves a join moves the cut. A closed curve is cut only at two joins or more. Curves joined end to end only are read whole.

**Portions to keep.** Where the cut curves can still close more than one way (a chord across a circle closes with either arc, a point where more than two of them meet beside a cut), each cut curve's portion is chosen by a point: the portion nearest it is kept, the others left out. Without one the feature fails: `the curves close into a loop more than one way where one curve cuts another: choose the portion of each cut curve to keep`; agents read the point and the cut curves (`… at (x, y, z): … (the cut curves: Sketch1 c1)`). An entry's `portions`:

```json
{"sketch": "F1", "curves": ["c1"], "portions": [{"curve": "c1", "at": [0, 10, 0]}]}
```

`at` is in mm, the coordinates of the sketch's component (where the curve was clicked). Refused at the check: a point that is not finite, a curve the entry does not list (unless `chain`), a curve twice.

**Boundary Surface's loop.** A `boundary_surface` loop of sketch curves only (no edges, no point) cuts its curves so before joining them into the loop (sweeps-surfaces.md, "A loop through several sketches"); its entries may have `portions`. A loop that stays open fails in words for a person (`the boundary curves do not close into a loop: a curve ends with no curve going on`; agents read the sketch and the point), and so does a point where more than two meet without a cut. Guides and a network's curves take no `portions` (`a guide curve is taken whole: it keeps no portions`, `portions to keep are for the curves of a boundary loop; a network runs through whole curves`). A loop with a chain of edges is not cut.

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

- The curves are cut at their joins and joined end to end. A solid feature takes the areas their closed loops bound in the plane of the first entry's sketch (for a 3D sketch's curves that leave its sketch plane but all lie in one other plane, that plane: see "A 3D sketch's loop in a plane of its own" in sketch-3d.md), as that sketch's profile regions: each loop inside an even number of others bounds a region, the loops directly inside it its holes; every option of a profile (extents, tapers, thin walls along the profile, operations, patterns) is as for regions.
- Refused at evaluation in words: `the profile's curves do not close: a curve ends with no curve going on`, `the profile's curves do not lie in one plane`, `the profile's curves do not make loops: more than two of them meet at one point` (agents read the sketch, the curve and the point).
- The side faces are named by their segments as a sketch's are, the first entry's curves `c<n>`, another sketch's `s<sketch>.c<n>` (`F6:side(s3.c4[c5,s3.c5])`, a copied feature's names follow the copied sketch).
- A surface feature (`"surface": true`, a new body or component) sweeps the loops and open chains, as its `curves`, its faces `side(<curve>)` named so.
- `profile_curves` go alone: no `profiles`, `curves`, `profile_face`, `wrap` or thin walls along curves (`a profile of curves goes alone: …`); a surface sweep of them takes a twist, a taper, guide rails and guide surfaces, but no frame, as one of `curves` does ([Surface sweeps of curves with a sweep's options](../topics/surface-sweeps-of-curves-with-a-sweeps-options.md)).
- A `loft` section `{"type": "profile_curves", "entries": [...]}` is the area of one closed profile of such curves (`a loft section of curves is one closed profile of them`), as a `profile` section, its holes too.

In the application (app/COMMANDS.md, "Portions of curves and profiles across sketches" and "Profiles of curves in Revolve, Sweep and Loft"): Boundary Surface's Portions to Keep; Extrude's Profiles take curves of several sketches as one profile; Surface Extrude, Surface Revolve and Surface Sweep take sketch curves alone of several sketches. Revolve's, Sweep's and Loft's panels send `profile_curves` too: each sketch's curves as picked, unchained, without `portions`; a loft's section of curves as `{"type": "profile_curves", "entries": [...]}`.

## A curve touching another tangentially at a shared end

A sketch's profile regions (and every face, split and cut made from them) do not cut a curve near a point where it only touches another curve tangentially, such as a spline that starts at a line's end along the line and bends away from it; the spline's edge is one edge.

- Two curves that touch tangentially stay within the regions' tolerance of each other for a short way (a spline with a curvature of 0.0011 / mm at its start stays within 1e-6 mm of its line for some 0.04 mm), so their intersections give a run of points along that stretch.
- A run of such points is one touch when the curves' curvatures where they touch differ (by at least a thousandth of a radian over the curves' size) and their separation along the run is the one that difference makes (half the difference times the square of the distance from the touch, within a factor of four, at the run's far points and half way to them). The touch is the run's point at an end of either curve, else its closest one; ends of either curve in the run stay points of their own.
- Curves that truly lie on each other over a stretch (a curve drawn twice, two projections of one edge, a line along a straight span of a spline) have the same curvature there and keep the stretch's two ends as vertices.

An End Radius above 0 cannot be built on that design: SplitFace1 splits the plate's face along the sketch's regions, so the piece beside each rim edge lies between the spline and the outline's line it leaves tangentially, and it narrows to no width at the oval's tips. A rounding that does not end at 0 there is wider than that piece and cannot meet the faces beyond it, and the fillet says so (`… is wider than face …, which it would take away, and cannot meet faces … beyond it`). With Tangent Chain off the edit fails as well.

## The sketch's component in the profiles query

Each row of the `profiles` query names its sketch's `component` (`C0` for the root's), also when the query asks for one sketch's rows. The application's profile commands take a region by themselves only of the active component's sketches, and Extrude's Sketch row shows and replaces the sketch of its profiles (app/COMMANDS.md, "Extrude's Sketch and Manual Profile Selection").

## Exact profile measures

The `profiles` query's `area` and `center` (with `"measures": true`) are measured on the region's curves: by Green's theorem along each segment of each loop, lines in closed form, arcs, circles, ellipses, elliptical arcs and splines (rational and periodic ones too) by five-point Gauss quadrature on pieces of at most π/16 of a conic and an eighth of a spline's knot span, the holes subtracted: to rounding, not a polygon's. A Ø5 circle reads 19.634954 (π·2.5²), a slot 4.2857 wide with centres 190.001 apart 828.712870. They agree with the sketch arrangement's own measure of each region (`centroid`).

The query's `point` decides on the curves too: each loop's winding number about the point, the curves followed in pieces that halve while the point lies closer to a piece's chord than twice the piece bends away from it. A point 1e-6 mm inside a circle's edge finds the circle's region.

The sampled loops (16 chords an arc, a spline's control polygon) decide where Sweep's path crosses the profiles and the profile offset's revolve-axis check, give the cut-sheet nesting's stock outline, and measure text explode's old and new regions to match them (both sides alike).
