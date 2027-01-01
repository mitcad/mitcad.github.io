# `draft`

Tilts faces of a body by an angle from a pull direction, in one of three ways: about a fixed plane, about each face's own fixed edge, or from a parting line.

A feature definition of type `draft` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › draft](../topics/feature-definitions.md#draft).

## Fields

The section below describes its fields.

## Example

```json
{"type": "draft", "body": "F2.b0", "faces": ["F2:side(c1[c4,c2])"],
 "plane": {"body": "F2.b0", "face": "F2:start(…)"}, "angle": 0.0873,
 "symmetric": false, "angle2": null, "flip": false, "tangent_chain": true}
{"type": "draft", "body": "F2.b0", "faces": ["F2:side(…)", "F2:side(…)"],
 "plane": "xy", "angle": 0.0524,
 "fixed_edges": ["E{F2:side(…)|F2:end(…)}", "E{F5:end(…)|F2:side(…)}"]}
{"type": "draft", "body": "F1.b0", "pull": "z", "angle": 0.0524,
 "parting_edges": ["E{F1:side0#0|F1:side0#1}"], "other_side": true, "flip": false}
```

## In the reference

```json
{"type": "draft", "body": "F2.b0", "faces": ["F2:side(c1[c4,c2])"],
 "plane": {"body": "F2.b0", "face": "F2:start(…)"}, "angle": 0.0873,
 "symmetric": false, "angle2": null, "flip": false, "tangent_chain": true}
{"type": "draft", "body": "F2.b0", "faces": ["F2:side(…)", "F2:side(…)"],
 "plane": "xy", "angle": 0.0524,
 "fixed_edges": ["E{F2:side(…)|F2:end(…)}", "E{F5:end(…)|F2:side(…)}"]}
{"type": "draft", "body": "F1.b0", "pull": "z", "angle": 0.0524,
 "parting_edges": ["E{F1:side0#0|F1:side0#1}"], "other_side": true, "flip": false}
```

Tilts faces of a body by an angle from a pull direction, in one of three ways: about a fixed plane, about each face's own fixed edge, or from a parting line.

| Field | Value |
|---|---|
| `body` | the body |
| `faces` | the faces to draft; a draft from a parting line may leave them out |
| `plane` | the fixed plane: a plane or a planar face; its normal (from a face into its material) is the pull direction unless `pull` gives one. Left out only with `fixed_edges` and `pull`, or with `parting_edges` and `pull` |
| `offset` | moves the fixed plane (not a face) along its normal; not with fixed edges or a parting line |
| `angle` | radians, between -90 and 90 degrees and not zero ("the draft angle must be between -90 and 90 degrees and not zero, got … rad"); measured from the pull direction, not added to a cone's own taper. A positive angle removes material on the pull side, so a side face drafted about the bottom face leans in towards the top |
| `symmetric` | default false: both sides of the plane (of the parting line) drafted by `angle` |
| `angle2` | the other side's angle (two angles); not with `symmetric` ("a symmetric draft has one angle") |
| `flip` | default false: reverses the pull direction |
| `tangent_chain` | default true: the faces joined smoothly to the drafted ones are drafted with them |
| `fixed_edges` | one straight edge per drafted face, in the order of `faces` ([below](../topics/feature-definitions.md#draft-about-fixed-edges)) |
| `parting_edges` | the parting line ([below](../topics/feature-definitions.md#draft-from-a-parting-line)) |
| `other_side` | a one-sided draft from a parting line without `faces`: the faces on the line's other side |
| `pull` | the pull direction apart from the plane ([below](../topics/feature-definitions.md#draft-the-pull-direction)) |
| `move_parting_line` | default false: each side's faces turn about their far end instead of the plane ([Draft: Move Parting Line](../topics/draft-move-parting-line.md)); not with `fixed_edges` or `parting_edges` |

**Names.** The drafted faces keep their names (pieces `#k`) wherever the fixed plane lies, and every face of the result has a name: where the geometry kernel copies faces after the draft (a drafted cylinder's cone, whose seam crosses another of its wires), the copies take the names of the drafted faces they lie in. So a sketch on a drafted face, and a pick of it, find it after the plane, the angle or the pull direction changed: a slot's planar floor drafted about a plane across it keeps its name when the fixed plane moves to an offset plane and back, and the sketch on it, its linked projections of the floor's outline and of the cone's section (elliptical arcs) and Redefine Sketch Plane follow it.

**Copies.** A pattern's or a mirror's copies of a draft draft the copies of its faces, fixed edges and parting edges, each turning about the fixed plane moved as the original moved there and pulling along the image of the pull direction, measured where the original is ([Fillets and chamfers among the features](../topics/feature-definitions.md#fillets-and-chamfers-among-the-features)).

An analysis of `"type": "draft"` (`add_analysis`) is not this feature: [Draft analysis](../topics/draft-analysis.md).

#### Draft about a fixed plane

The faces turn about their intersection with the fixed plane until they make `angle` with the pull direction. `symmetric` drafts both sides of the plane by `angle`, `angle2` the other side by its own angle: the body is split at the fixed plane and each half drafted, so the faces are split at the plane (pieces `#k`) and each side narrows away from it. Symmetric or Two Sides with the pull direction in the plane is refused by the kernel: "a draft on both sides of the fixed plane needs a pull direction that crosses the plane, not one that lies in it".

What it tilts: planar, cylindrical and conical faces, and sides extruded along a direction (an extruded spline's side, a surface of linear extrusion, or a B-spline surface that is an extrusion: along one of its parameters each row of poles lies on one line within the face's tolerance, all the lines parallel, as STEP and `.f3d` files store an extruded spline's side):

- a cylinder, or a side extruded along a direction, that runs within 45 degrees of the pull direction: each ruling turns about its point on the fixed plane, in the plane of the pull direction and the face's normal there, until it makes the angle with the pull direction; on a fixed plane at an angle to an extrusion (its sides drafted about a sloped face) the sloped face stays as it is and the two sides of a symmetric outline are drafted alike;
- a cone only about its own axis;
- the drafted side of a closed outline that runs on smoothly over its closing point is periodic, as the extruded side is, so a rounding runs over its seam; its section by a plane square to the pull direction (its top, its foot, a notch's floor) is the side's own section, exact; a closed edge of a drafted free-form side keeps its whole turn, and a seam line within its edge's tolerance of the side's closing point stays the drafted side's seam;
- a flat face leaning out past the edge of a free-form face the draft keeps continues that face past its edge;
- a body whose every face and edge a file stores as B-splines (planar B-spline patches, an extruded side closed but not periodic) is drafted with its rounded rim in the tangent chain as a body of planes is.

A free-form face that is no such extrusion (a lofted side between different sections) is refused. A face the draft cannot tilt is refused before the kernel is asked, on the face that limits the draft (its `places`), with what it needs: "draft failed on a face; the face is a cylinder whose axis runs 90 degrees off the pull direction, and the draft tilts a cylinder only when its axis runs within 45 degrees of the pull direction; a fixed plane square to the cylinder's axis drafts it", the same for a cone ("… the draft tilts a cone only about its own axis; a fixed plane square to the cone's axis drafts it"), a side extruded more than 45 degrees off the pull direction ("the face is extruded along a direction … off the pull direction, and the draft tilts an extruded face only when it runs within 45 degrees of …"), and a planar face parallel to the fixed plane ("… so the draft has no line on the fixed plane to tilt it about"). The kernel's own refusal of another face: "draft failed on a face; only planar, cylindrical and conical faces and sides extruded within 45 degrees of the pull direction can be drafted, and the fixed plane must cross them".

A cylinder or cone drafted through its apex is refused: where the drafted cone's apex lies within the face's extent along its axis (a rod 1 thick and 1000 long drafted 3 degrees inward), "at this angle the face narrows to a point before it ends".

**The tangent chain.** With `tangent_chain`, a cylinder or a side extruded within 45 degrees of the pull direction joined smoothly to the drafted faces is a side of the drafted wall. A face joined smoothly to the chain that does not run along the pull direction (the round between a drafted side and the top, a rounding whose axis is 45 degrees or more off the pull direction) is a rounding: when it is a rounding of one radius between two faces (a cylinder's or torus's radius, or measured across a blend surface between the two edges along which it meets its faces smoothly; its sides are the faces it meets smoothly, the pieces of one face and its edges to them counted once, another rounding it runs on into not counted, the radius measured along the longest edge to each side), it is taken away (its neighbours grown along their surfaces until they meet, as Delete Face does), the faces are drafted, and the edges where it was are rounded again at its radius, between the faces named as its sides or, where the draft left only pieces of them, between the pieces; a rim's rounding the body keeps in two faces of one radius is made again along all its edges at once. The new faces keep the rounding's names. With `angle2` this is done where the halves cannot be drafted with their roundings: these are taken away from the whole body before it is split at the plane and made again once the drafted halves are joined, over the ridge between them too; with `move_parting_line` the far ends are those of the body with its roundings. The face on the rounding's other side (the top) is not drafted. A smooth neighbour that is no such rounding is refused ("… is no rounding of one radius between two faces, so it can neither be tilted nor made again on the drafted faces"), as is a rounding made again that would cross itself where a feature meets the drafted edge ("a rounding made again along the drafted faces' edge would cross itself where a feature meets that edge"). Without `tangent_chain`, a face tangent to a drafted one that is not selected is refused (the kernel always drafts the whole chain).

#### Draft about fixed edges

```json
{"type": "draft", "body": "F2.b0", "faces": ["F3:end(…)"], "angle": 0.0873,
 "fixed_edges": ["E{F3:end(…)|F4:side(…)}"], "pull": "z"}
```

With `fixed_edges`, each face turns about its own fixed edge, not about the plane, until it makes `angle` with the pull direction, so the edges may lie at several heights along the pull direction or lean out of the plane square to it; the plane (and `flip`) give only the pull direction, and `plane` may be left out when `pull` is given (the kernel then gets the plane through the origin square to it). Such a draft has one angle and takes no offset. Refused: "a draft about fixed edges needs one fixed edge for each drafted face", "a draft about fixed edges has one angle and takes no offset of its plane", "a fixed edge of the draft does not lie on its drafted face", "… must be straight", "… runs along the pull direction", "a draft about fixed edges needs a fixed plane or a pull direction", and, with neither plane nor fixed edges, "a draft needs the fixed plane its faces turn about"; "a draft without a fixed plane has no plane to offset". The `.ipt` import writes a face draft whose fixed edges lie at several heights so.

#### Draft from a parting line

```json
{"type": "draft", "body": "F1.b0", "plane": "xy", "angle": 0.0873,
 "parting_edges": ["E{F1:side0#0|F1:side0#1}"]}
{"type": "draft", "body": "F2.b0", "faces": ["F2:side(…)"], "plane": {"body": "F2.b0", "face": "F2:end(…)"},
 "angle": 0.0873, "parting_edges": ["E{F2:side(…)|F2:end(…)}"]}
{"type": "draft", "body": "F1.b0", "pull": "z", "angle": 0.0873, "angle2": 0.0524,
 "parting_edges": ["E{F1:side0#0|F1:side0#1}"]}
{"type": "draft", "body": "F1.b0", "pull": "z", "angle": 0.0873, "symmetric": true,
 "parting_edges": ["E{F1:side0#0|F1:side0#1}"], "faces": ["F1:side0#0", "F1:side0#1"]}
```

`parting_edges` drafts faces from a parting line: one or more edges of the body, a chain, curved and in no one plane too (the edge Split Face makes with a sketch spline projected along a direction across a curved side). Each drafted face is replaced by the surface through its parting edges whose normal makes `angle` with the plane square to the pull direction all along the line, its rulings in the plane of the pull direction and the face's normal (leaning by `angle` from the pull direction where the line runs square to it, a little more where the line slopes; a ruling never runs sideways along the face, so on a curved face the draft is `angle` all round). That surface is trimmed by the faces around it as Replace Face trims (the region between the face and the surface, closed by the neighbours continued along their surfaces, is removed or added). A positive angle leans the surface into the material along the pull direction: material is removed on the pull side of the parting line and added on its other side; the parting line and the faces beyond it stay where they are.

- **The pull direction** is `pull`'s, or without it the plane's: `plane` then gives only the pull direction, a plane (its normal), a planar face (from it into the material) or an axis, a straight edge or a sketch line (its direction). With `pull`, `plane` may be left out (the Draft command writes `pull` only); neither: "a draft from a parting line needs a pull direction". `flip` reverses it. Refused beside `parting_edges`: an `offset` ("a draft from a parting line takes no offset of its pull direction") and `fixed_edges` ("a draft turns its faces about fixed edges or drafts them from a parting line, not both").
- **One side.** `faces` left out: at each edge of the line the face on its pull side is drafted (the face that runs from the edge along the pull direction), with `other_side` the face on its other side. Given (the imports name them), each face must border the parting line and each edge must border one of them; the faces may lie on either side of their edges. `other_side` without `parting_edges` is refused ("only a draft from a parting line drafts the faces on the other side"). Where both faces at an edge run from it to the same side (a curved end wall and a sloping top that both fall away from the rim between them), the side cannot tell them apart: without `faces` the draft is refused, pointing to the faces ("both faces beside an edge of the parting line lie on the other side of it; pick the face to draft in Faces", or "… lie on the drafted side of it; …"), and the face given alone is drafted. So is an edge with no face on the drafted side (a pocket's wall under a top that leaves the rim almost level: "no face beside an edge of the parting line lies on the pull side of it; pick the face to draft in Faces", or "… on the other side of it; …"). Faces given that meet at corners, their parting edges in separate chains (a pocket's walls), are drafted in one trim: each drafted surface continued past its chain's ends, the region between them and the faces closed by the faces around, so that each ends where it crosses the next (where that fails, one chain after another as before). The Draft command's Faces in the Parting Line type writes `faces` (app/COMMANDS.md, "Draft: Faces of a Parting Line draft").
- **Both sides.** With `angle2`, or with `symmetric` (`angle` on both sides), the faces on both sides of the line are drafted: those on its pull side by `angle` along the pull direction, those on its other side by `angle2` against it, so that a positive `angle2` narrows them away from the line as a two-angle draft about a plane does. `faces` left out: both faces at each edge (refused in words where one side has none). Given: each face is drafted on the side of the line it lies on, and an edge may have a given face on each side; a given face square to the pull direction at the line ("a face to draft lies on neither side of the parting line along the pull direction"), two given faces on one side of an edge, or a face on both sides of the line are refused. `other_side` is refused there ("a draft from a parting line on both sides of it has no other side to choose"). The pull side is drafted first and the other side on its result, each side's surfaces (or, flat faces on a straight line, its planes) from the body before the draft. One feature with a second angle keeps the line, the pull direction and the faces picked once and edited as one item, as a two-angle draft about a plane is one.
- **The tangent chain** carries the parting line on along the edges that continue it smoothly end to end (one edge at each end), whether or not `faces` is given. At an edge the line is carried on to, a given face there is drafted; otherwise the face on the side where the faces at the edge it continues lie (refused in words where there is none): a front whose bottom edge runs on round a rounding into the next side drafts the front, the rounding and the next side.
- Edges of the line that continue each other smoothly are one chain and one surface: faces along one chain that meet smoothly become one face holding all their names. Where every drafted face is planar and its parting edges are straight and on one line, the draft is the draft about those edges, the body a draft with `fixed_edges` gives; a face that runs on smoothly across its parting line (the pieces of a split face) is drafted by the drafted surface also where it is flat and its line straight (the draft about the line would carry on into the piece beyond it, which stays).
- Refused in words: a face whose parting line turns a corner along it ("the parting line turns a corner along a drafted face …"), a parting line too steep for the angle (it runs within the angle of the pull direction), a face that runs square to the pull direction at the line, an edge with no face on the drafted side or with both faces drafted.
- From a line that is one whole circle square to the pull direction the surface is exactly a cone. From any other line it is a ruled B-spline on the parting line's own curve (the edges' curves joined, each pole moved both ways along the ruling at it), exact along the line, its rulings blended between the poles. It ends short of where the rulings of a tightly curved line meet (radius / sin(angle) from the line for a level one): a draft of faces that run on past that fails.
- Where the face runs along the pull direction at the line and curves away from it (a barrel drafted from its silhouette), the drafted surface starts inside the old face and crosses it further on: material is removed beside the line and added beyond it.
- The `.f3d` import translates a parting-line draft (its pull plane and parting tool) as such a draft, the line the edges where the drafted faces meet the faces of the parting tool on their body, any number of tool faces, the pull direction written as `pull`; a tool that meets the faces along no edge of the body is not translated and says so. A two-sided one (a second angle that is not zero) comes in with `angle2`, parametric, its input provenance inferred (which side the second angle drafts is MitCad's reading of the file); one-sided without the second angle and the other pull direction are guesses the history checks after it.

#### Draft: the pull direction

```json
{"type": "draft", "body": "F2.b0", "faces": ["F2:side(c1[c4,c2])"],
 "plane": {"body": "F2.b0", "face": "F2:start(…)"}, "angle": 0.0873,
 "pull": {"body": "F2.b0", "edge": "E{F2:side(c4[c3,c1])|F2:side(c1[c4,c2])}"}}
```

`pull` (optional) is the pull direction apart from the fixed plane: a plane or a planar face gives its normal (a face's into its material, as a face picked as the plane does), an origin or construction axis, a straight edge, a sketch line or a fixed axis its direction, a cylinder's, cone's or torus' face or a circular edge its axis. The faces still turn about the plane (or their fixed edges); `flip` reverses the pull direction either way. Without `pull` the pull direction is the plane's normal. Refused: "the pull direction: … is not …" (a body, a point), "the pull direction: the face is neither planar nor round …", "the pull direction has no length".

#### Draft: sides that meet in a point or a ridge

Where the drafted faces meet at a face the draft leaves (a 30 x 30 x 20 mm block, its four sides drafted `atan(15 / 20)` about the bottom: a pyramid; a 60 x 40 x 25 mm block at `atan(0.8)`: a ridge 20 mm long), that face is taken away and its sides are carried on along their own planes to the point or the ridge where these meet. The meeting may lie up to 0.000001 mm from the face's plane, so an angle a formula gives with a rounding error in its last digits counts; the sides keep the angle asked for. The other faces and edges keep their names; a reference to the face that vanished, or to an edge of it, is a lost reference.

The face that vanishes is flat, and so is each face across its edges, drafted or not (two opposite sides alone make a gable), its outline has any number of corners, also inward ones (an L with arms of one width ends in a ridge with a corner), and one more edge runs off at each corner, all to the same side: a block's top, also where the block stands on a larger body, or a pocket's floor. About a fixed plane, One Side, Two Sides (`angle2`) and `symmetric`, about fixed edges, and from a parting line whose edges are straight beside flat faces.

At a steeper angle the sides meet before they reach the face, and the draft is refused on that face (its `places`): "draft failed on a face; tilted by this angle, the faces round it meet before they reach it; the largest angle that fits is 36.8698 degrees" (rounded down to a ten-thousandth of a degree, so that it builds; that angle holds for the meeting of the sides, not for other features in the way). So it is where only one edge of the face would shrink to nothing on the way (a block with a narrow chamfered corner): the largest angle is then the one just before that.

#### Draft: features, roundings and hollows in the way

Where the kernel's draft gives an invalid shape, fails, or finds no place for a vertex, the draft goes on in these ways, the walls and features keeping their names; a refusal in words of the plain body's draft (a side that narrows to a point) is given as it is:

- **Cut-outs the drafted faces run into** (a hole cut into the top inside the rim of a cone whose side is drafted steeper): the draft is made on the body with those cut-outs filled, and their regions are cut out of the result again, so each breaks out through the drafted face where it crosses it. A cut-out is a feature whose faces meet the rest of the body only along whole inner loops of the drafted faces' neighbours, on the material side.
- **Features standing on or cut into the body near the drafted faces** (a boss or pad at the rim of the top, a hole or notch at the rim or cutting the drafted side, also over the seam of a cylinder's or a cone's rim): the features are taken away and put back. A feature is a set of faces, joined along edges, that a feature other than the drafted faces' own made (by their names: `F2` in `F2:side0`), that meets the rest of the body and lies within the draft's reach of the drafted faces (the body's farthest point from the fixed plane times the angle's tangent). They are taken away as Delete Face does (within 20 s; a cancel request still cancels), the plain body is drafted, the regions they cut out are cut out of the drafted body again and the regions they added joined again: a boss hangs over a side the draft leans in under it, a notch breaks out through the leaning side. Where taking a feature away left an edge of the body in pieces (a vertex where only two edges meet between the same two faces), the pieces are joined first (splines that continue each other concatenated; every other vertex kept; where the joined body is not valid, the body stays as it was), and a vertex between two pieces by the side's seam stays on the rim.
- **Features at a rounded rim** (a pad or boss over the rounding of the top's edge, a notch through it, cylinders on the rounding): where the roundings cannot be taken away, are "no rounding of one radius" because a feature splits them, or cannot be made again with the features joined back, the features are taken away first from the rounded body, its roundings taken away, the plain body drafted, the roundings made again and the features put back: the order the body was made in. The faces the draft moves there are the chain and the roundings made again, not the top the roundings run into: a boss standing on the top over the rounding is not refused as standing on a drafted face. A plate whose rim is rounded and then notched by a notch narrower than the rounding is deep has the notch taken away from the plate without its rounding, the plain plate drafted, its rim rounded again whole and the notch cut again.
- **A drafted wall whose seam ends at a corner** (the closed inner wall round which a cutter's teeth stand, its seam running up to where a tooth's side and the floor beside it meet the wall): a drafted cylinder, cone or other face that goes once round an axis has a seam, the line where its surface closes on itself. A corner whose side plane does not go through the axis turns round it as the wall leans; the seam does not. The draft is made on the same body with the seam in the middle of the widest range between two corners of the wall's outline: the same points, the same faces and names. It is tried only where the kernel's draft fails; where the corner is another feature's, the ways past features above go first. With Two Sides, Symmetric, fixed edges and a straight parting line too.
- **A body with a closed hollow** (a shell with no face removed): only the outer faces are tilted. Where a hollow reaches out of the outer shell drafted (the body's own result, or the body without its hollows drafted alike), "draft failed; at this angle the drafted faces would cut through the body's wall into its closed hollow inside".

Refused in words where that would change a feature: "the draft adds material in front of a cut-out that breaks out through a drafted face, which would close it", "the draft takes material away under a feature standing on a drafted face, which would come apart from the body" (also pads over the drafted rim's rounding, which moves in from under them), "the features the drafted faces run into would come apart from the body". A protrusion standing where a side drafted inward would leave it overhanging is no cut-out.

Where the draft gives an invalid shape and none of these ways helps, the refusal is on the face that limits it: "draft failed on a face; tilted by this angle, the face's edges would no longer meet the faces round it, and a draft keeps the body's edges and corners; use a smaller angle, or another plane or pull direction" ("… the face's outline would cross itself, …"; for a face beside the drafted ones "with the faces beside it tilted by this angle, the face's …"), the face in its `places`, the checker's finding in the `detail`; where nothing is left of the body, "… the face leaves nothing of the body; …". The kernel's failure without a cause ("draft failed; the neighboring faces cannot follow the drafted faces", below) marks the faces asked for.

Where the kernel's draft fails without a cause ("draft failed; the neighboring faces cannot follow the drafted faces") and the way past features standing at the drafted faces' edge fails too, the refusal adds why: "…, and a feature standing at their edge cannot be taken away to draft the body without it: the faces around it cannot be grown to close the body where it stood" (with "in reasonable time" when the 20 s ran out), "… cannot be taken away without taking the drafted faces with it", "… cannot be taken away without changing the body beyond it", "… cannot be told apart from the body to be put back after the draft", "… is not what stops it: with the feature taken away, the drafted faces cannot be tilted either", "… cannot be cut out of the drafted faces again after the draft", "… cannot be joined to the drafted faces again after the draft".

Where the draft gives an invalid or empty body, or fails without a cause, and its ways past cut-outs and features fail as well, an edge between a drafted face (or a face its chain moves) and a face of another feature that runs along the drafted face's seam (within 0.001 mm at its ends and between) is named: "draft failed; a feature's edge runs along the line where a drafted face closes on itself, so the draft would have to split the corner there in two, and a draft keeps the body's edges and corners; move the feature off that line, or start the face's outline elsewhere", the edge painted, the `detail` naming the edge, its feature and the drafted face.

With Two Sides or Symmetric, where the kernel cannot draft a half and gives no reason, or the halves join into an invalid body: if a drafted face of that half leans out past the end of a free-form face (B-spline, Bezier, revolution or extrusion surface) and even that face, continued, does not meet it, "draft failed on a face; the drafted face beside it leans out past the end of this curved face, and continued past its end the curved face does not meet the drafted face; draft by a smaller angle or the other way", the curved face marked by its name on the body drafted (a piece the split cut, `X#k`, by its face `X`); otherwise the kernel's failure.

**Limits.** Rounding a drafted rim, or the rim before the draft, alone with a radius larger than a notch's walls are long fails (the rounding's end cut by a wall that does not cover it); rounding the rim and the notch's top edges together builds.
