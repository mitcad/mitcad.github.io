# `web`

Mesh bodies are refused as participants ([Mesh bodies in surface operations](../topics/feature-definitions.md#mesh-bodies-in-surface-operations)).

A feature definition of type `web` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › rib, web](../topics/feature-definitions.md#rib-web).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `extent` |  |  |  |  | `to_next` (up to the faces of the participant bodies it reaches first, which must close it off; otherwise it fails) or `{"type": "depth", "depth": d}`. |
| `curves` |  |  |  |  | may instead be the curve of an Intersection Curve before it: `{"feature": "F5"}`. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "rib", "curves": {"sketch": "F6", "curves": ["c1"]}, "thickness": 4,
 "thickness_location": "symmetric", "extent": {"type": "to_next"}, "flip": false,
 "participants": [], "extend_ends": true, "end_offset": 0, "direction": "perpendicular"}
{"type": "rib", "curves": {"sketch": "F7", "curves": ["c1", "c4", "c7"]}, "thickness": 4,
 "extent": {"type": "depth", "depth": 30}, "direction": "normal", "corners": "round"}
{"type": "web", "curves": {"sketch": "F9", "curves": ["c1", "c4"]}, "thickness": 2,
 "extent": {"type": "depth", "depth": 10}, "extend_ends": true, "draft_angle": "1.5 deg"}
```

## In the reference

```json
{"type": "rib", "curves": {"sketch": "F6", "curves": ["c1"]}, "thickness": 4,
 "thickness_location": "symmetric", "extent": {"type": "to_next"}, "flip": false,
 "participants": [], "extend_ends": true, "end_offset": 0, "direction": "perpendicular"}
{"type": "rib", "curves": {"sketch": "F7", "curves": ["c1", "c4", "c7"]}, "thickness": 4,
 "extent": {"type": "depth", "depth": 30}, "direction": "normal", "corners": "round"}
{"type": "web", "curves": {"sketch": "F9", "curves": ["c1", "c4"]}, "thickness": 2,
 "extent": {"type": "depth", "depth": 10}, "extend_ends": true, "draft_angle": "1.5 deg"}
```

Mesh bodies are refused as participants ([Mesh bodies in surface operations](../topics/feature-definitions.md#mesh-bodies-in-surface-operations)).

- A rib grows from one open chain of sketch curves in the sketch plane, at right angles to the chain's chord, to its left (the sketch normal up) or with `flip` to its right; its thickness is across the sketch plane, `symmetric`, `side1` (along the sketch normal) or `side2`.
- A web grows from each curve along the sketch normal (against it with `flip`); its thickness is in the sketch plane, side 1 to the left of the curve. Every kind of curve makes a wall: lines and circular arcs exactly; an ellipse, an elliptical arc, a spline, a conic, an offset curve or a projected edge between its offsets by the thickness (each side a B-spline within 1e-7 mm of the exact offset); a closed curve whose ends meet smoothly (a circle, an ellipse, a closed spline) as a ring with no ends and no `tip` faces, side 1 on its left (inside a counter-clockwise circle). A spline with a corner (a knot where its tangent turns) makes a wall per smooth piece, mitred at the corner as two curves are; one whose ends meet in a corner is mitred there. A wall thicker than a curve's tightest bend to that side fails in words ("the web is thicker than one of its curves allows where it bends most", the place of the bend painted on hover), and so does a point among the curves ("a point is not a curve; a web needs curves").
- A web's walls are joined where the curves' ends meet: two walls whose curves share an end meet in a mitre with no notch, at any angle and for every `thickness_location`; at an angle so sharp that the mitre would reach more than half the thickness and a thickness past the corner (a thickness past the wall for `side1`/`side2`) it is cut off there, square to the corner's bisector. A run of curves joined end to end keeps its walls on one side, the side its first curve (in `curves`) gives: a curve drawn the other way round has its `side1` and `side2` turned. Where three or more ends meet at one point (a Y, or a T whose bar is two curves) the walls end square there and are joined by the convex hull of those ends. A curve whose end touches another curve between its ends (a T's stem on its bar) ends square on it, as drawn.
- `extent`: `to_next` (up to the faces of the participant bodies it reaches first, which must close it off; otherwise it fails) or `{"type": "depth", "depth": d}`. The result joins the participants (all bodies when left out); one that reaches none fails ("the rib does not touch any participant body").
- `curves` may instead be the curve of an Intersection Curve before it: `{"feature": "F5"}`. It must lie in one plane, which is then the sketch plane: its normal points the way of the curve's sketch normal it is most nearly parallel to. Its pieces are the curves `c1`, `c2`, ... in order along it (faces `side(c1)`, `wall1(c2)`, ...). A straight curve, or one with a point off the plane by more than the joining tolerance (1e-6 of its size), is refused with where; a web takes its pieces of every kind, as from a sketch. A 3D sketch's curves are taken in its sketch plane in the planar form.

#### Rib and web ends

- `extend_ends` (a rib's and a web's; absent: false, ends as drawn; the Rib and Web panels turn it on for a new one). A web's free ends take it: an end that touches no other curve of the web (a T's stem is not free at its bar, a corner's ends are not free); for a rib, the chain's two ends (an open spline's, conic's or elliptical arc's too; a ring has none).
- Each such end lying past a wall the curves cross (its tangent out of the curves meets no face of the participants, and a wall lies between it and the curves' middle) is cut back to that wall: the piece beyond is dropped and the end is not continued (a copy of a pattern where the room is narrower is so cut back to its walls).
- Any other such end is continued straight along its end tangent (a line straight on, an arc or spline by its tangent there) until the rib or the wall, across its whole thickness and depth, meets the participants' faces: the continuation fills from the end's tip up to a curved or slanted face with no gap, whatever the extent.
- An end that the faces close off over only part of the rib (a line starting on a boss's top rim, whose continuation passes over the top while the wall below closes it off) fills that part: the material from the tip up to the faces its points reach along the tangent, and nothing of the continuation that passes over or beside the participants; it says nothing. Where it passes over is found from the faces' edges and their outlines seen along the tangent, on any kind of face: planes, cylinders, cones, spheres, tori (a rounded rim) and freeform faces. At a sharp rim between a face the tangent runs into (the wall) and a plane face it runs away from (the top face), the fill goes up to the top face's level, its plane extended past the rim: the fill's top lies in the top face and meets it along the rim, with no step under the rim and nothing above the top face. Past a curved face it runs away from, the fill ends at the line along the tangent through the rim.
- An end that meets no face at all within the participants' bounds (or, up to the next faces, is closed off by none of them) stays as drawn, and the rib warns in words: "the start of the rib's curves meets no face of the bodies when continued along its curve; it stays where it is drawn", the end's point as the warning's place (a web's: "an end of the web's curves meets no face of the bodies ..."). An end already in the material adds nothing.
- `end_offset` (a length, absent: 0; with `extend_ends` only; a rib's and a web's): the faces each continued end stops at are moved this much along its tangent, positive further into them (a rib sunk into a thin wall), negative short of them. It never shortens the drawn curves. It does not move the line where the participants stop closing an end off: a positive offset fills further into the wall below a top edge, never over the top face.

#### Rib direction

`direction` (a rib's; absent or `"perpendicular"`: at right angles to the chain's chord): `"sketch_x"` or `"sketch_y"` (the sketch plane's axes) or `{"along": <reference>}`, a straight line, edge or axis (`"z"`, `{"sketch": "F3", "curves": ["c2"]}`, an edge) in or parallel to the sketch plane; `flip` turns it. A slanted line between two bosses with `"direction": "sketch_y"` on a plane whose sketch y points down grows straight down to the base, and with `extend_ends` its ends fill up to both bosses' faces. Refused: a direction across the sketch plane ("the rib's direction must lie in or parallel to its sketch plane"), one along a straight chain's chord, and any on a web.

#### Rib Normal to Curves

`"direction": "normal"`, Normal to Curves (with `{"type": "depth"}` only): the rib grows from each point of its curves at right angles to them, so that its far side is the chain offset by the depth in the sketch plane, a band of constant width along a chain with a slanted or curved piece. The far side lies to the chain's left (the sketch normal up, looking along the chain from its first curve) or with `flip` to its right, and is made as the sketch's Offset makes an offset: what vanishes at the depth is left out, and where the chain turns toward the far side the offsets meet where they cross; where it turns away from it they meet as `corners` says: `"sharp"` (absent: the default) runs them on to where they cross, `"round"` joins them by an arc about the chain's corner whose radius is the depth, so that every point of the far side is the depth from the curves. A chain with an ellipse, an elliptical arc or a spline is joined round, as Offset joins it. Thickness, `thickness_location`, `extend_ends` (each end's continuation is as wide as the rib there, from the curve's end to the far side's) and `end_offset` work as for the other directions. With `draft_angle` the sides lean with the distance from the curves: between a curve and its offset they are planes (lines) or cones (arcs), about a round corner a cone; so a drafted rib takes lines and arcs ("... takes lines and arcs: c5 is neither"), each arc's offset must run the arc's whole length (a sharp corner that runs it on, or an inner corner that cuts it, fails: "... the offset of c4 is cut or runs on at a corner"), and no curve may vanish at the depth. Refused: with `to_next` ("a rib grown Normal to Curves runs a depth"; the Rib panel then grows it as Perpendicular to Chord and says so), `corners` with another direction ("Corners joins the far side of a rib grown Normal to Curves"), and a far side that falls apart at the depth ("... fall apart where c4 vanish; give the rib a smaller depth").

#### Rib and web draft

`draft_angle` (radians or an angle expression such as `"2 deg"`; absent: 0, no draft; the panels write it only when it is not 0): both sides of the wall lean by this angle so that it is thicker where it meets the body, the draft of a moulded part. The thickness is measured at the curves (Thickness Side places the wall there as without a draft); at a distance `u` from them, the way the wall grows, each side lies `u tan(draft_angle)` further out, so the wall is `thickness + 2 u tan(draft_angle)` thick.

- A rib grows from its curves towards the faces it reaches, so it is narrowest at its curves and widens towards them; its sides are the curves swept along the leaned directions (planes for a straight chain).
- A web follows the same rule: one whose curves lie on a face of the participants (the material just behind the sketch plane at a curve's middle: drawn on the plate it stands on) is thickest at its sketch plane and narrows the way it grows; any other (drawn off the body and grown, To Next or by a depth, onto faces) is thickest at its far end and narrowest at its curves. A negative angle does the opposite.
- Each wall's free ends stay square to their curve, their sides leaning with the wall's; mitred corners and the pieces joining three or more walls lean with the walls and stay joined (a mitre cut off at a sharp corner is cut at the same share of its length at both ends of the wall).
- The draft is built into the tool before it joins, so To Next, `extend_ends` and `end_offset` are solved for the drafted wall (a continued end leans as the wall does) and the result does not depend on the faces it meets; a pattern's copies are drafted as the original.
- An angle that makes the sides meet before the wall's depth fails: "the draft angle closes the rib before its depth" (a web's: "... the web ..."), the place where they meet painted on hover; up to the next faces the wall runs no further than where its sides are a tenth of the thickness apart, and fails with "the draft angle closes the rib before it reaches the faces of the bodies" where no face closes it off by then. An angle of 90 degrees or more either way is refused ("the rib's draft angle must lie between -90 and 90 degrees").
- The faces keep their names (a drafted rib's `wall1`, `wall2` and `end` are one face per curve of the chain, as `end` is undrafted), so references to them keep working.

#### Rib and web faces

Faces of a rib: `side(<curve>)` along the curves, `wall1` and `wall2` (its sides along and against the sketch normal), `tip0` and `tip1` at the chain's start and end, `end` at the depth (Normal to Curves: `end(<curve>)` after the curve each is the offset of and `corner(<curve>)` after the curve before a round corner); a continued end adds `extend0` or `extend1` along its continuation, its tip `tip0` or `tip1`. Of a web, per curve: `wall1(<curve>)`, `wall2(<curve>)`, `tip0(<curve>)`, `tip1(<curve>)` (also at a mitred or joined end, and on the piece joining three or more walls, named after the first curve's end there), `start(<curve>)` in the sketch plane and `end(<curve>)` at the depth; a continued free end adds `extend0(<curve>)` or `extend1(<curve>)` where its continuation is divided.

#### Ribs and webs in patterns and as one region

In a pattern with Adjust (the default), each copy of a rib or a web whose extent is `to_next` or which has `extend_ends` is built again where it lands, its curves and sketch plane moved: it runs to the faces there and its ends are continued or cut back to the walls there, as the original's. A web or rib by a depth without `extend_ends` is the tool moved.

A web without a draft is built as one region: the outlines of its walls and of the pieces joining three or more walls are joined in the sketch plane and grown along the normal at once (up to the next faces cut by the bodies once), so that a dense grid (hundreds of hexagonal cells drawn as lines, a hundred overlapping circles) takes one planar boolean instead of a solid per wall fused with the rest. Walls whose free ends are continued or cut back (`extend_ends`), and walls with a draft, are built one by one and joined to that region. Each region's faces in the sketch plane and at the depth take the `start(<curve>)` and `end(<curve>)` names of every curve whose wall it holds.
