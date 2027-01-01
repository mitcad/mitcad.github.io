# `extrude`

An extrusion: profiles swept along a straight direction into a solid (or, with `surface`, into walls without caps), joined to, cut from or intersected with bodies, or made a new body.

A feature definition of type `extrude` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › extrude](../topics/feature-definitions.md#extrude).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `profiles` |  |  |  |  | regions of one sketch, a set (see Profile selections); touching regions make one body (and taper as one region), up to an object too with the faces and edges of an extrusion of their outline alone,… |
| `profile_curves` |  |  |  |  | sketch curves of one sketch or several as the profile instead of `profiles` (*Profiles of curves* in sketch-projections.md): a solid extrusion takes the areas their closed loops bound in the plane of… |
| `profile_face` |  |  |  |  | a planar face of a body as the profile instead of sketch regions, `{"body": "F2.b0", "face": "F2:end(r{…})"}` ([A body face as the profile](../topics/feature-definitions.md#a-body-face-as-the-profile)). |
| `profile_edges` |  |  |  |  | edges of one body as the profile instead of sketch regions, `{"body": "F2.b0", "edges": ["E{…\|…}", …]}` (Body edges as the profile of Extrude and… |
| `surface`, `curves` |  |  |  |  | a surface extrusion, walls without caps, of the profiles and of sketch curves; `curves_as_drawn` runs a surface extrusion's `curves` the way they were drawn (only with `surface` and `curves`). |
| `start` |  |  |  | no | (optional): where the extrusion starts (Start and extents): `{"type": "profile_plane"}` (default), `{"type": "offset", "offset": s}` or `{"type": "object", "object": <object>, "offset":`… |
| `extent` |  |  |  | no | how far it goes, with an optional `"taper"` per side (Start and extents, Tapers): `distance`, `to_object`, `through_all`, `to_next`, `symmetric` or… |
| `flip` |  |  |  | no | reverses the direction (the sketch normal by default). |
| `direction` |  |  |  | no | (optional): a fixed direction `[x, y, z]` to extrude along instead of the sketch normal ([A direction of its own](../topics/feature-definitions.md#a-direction-of-its-own)). |
| `operation`, `participants` |  |  |  |  | `new_body`, `join`, `cut`, `intersect`, `new_component`, or for a body or a component of each selected area `new_bodies` or `new_components` (New Bodies and New Components), and the bodies a join,… |
| `keep_appearances` | boolean |  | `false` | no | (default false, left out when false; the panel's Keep Appearances, shown for a join): where the join merges several bodies into one, the faces of the bodies merged into it keep their looks (Faces… |
| `cut_scope` |  |  |  | no | (optional): the bodies a Cut takes across the components of an assembly ([Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)). |
| `object_links` |  |  |  |  | bodies of other components that the objects (the start's, the extents') are or are faces of, each with where it is seen, `{"F2.b0": {"source": "O1", "target": "O2"}}` (an `OccurrenceLink`, as a… |
| `thin` |  |  |  | no | (optional): walls along the profile curves instead of the regions ([Thin walls](../topics/feature-definitions.md#thin-extrude-walls)). |
| `taper_edges` |  |  |  | no | (optional): only the walls of picked profile edges lean ([Extrude's Taper Edges](../topics/feature-definitions.md#extrudes-taper-edges)). |
| `profile_offset` |  |  |  | no | (optional): the profile offset in its plane before the solid is built ([Profile offsets of a solid Extrude and Revolve](../topics/feature-definitions.md#profile-offsets-of-a-solid-extrusion-or-revolution)). |
| `wrap` |  |  |  | no | (optional): `{"body": "F2.b0", "face": "F2:side(c1)"}`, a cylindrical or conical face the profiles are wrapped onto as an emboss wraps them (by arc length on a cylinder, by the development on a… |
| `sheet_walls` |  |  |  | no | (optional, only with `cut`): `square` or `cutter`, the walls a cut leaves in a folded sheet's material ([An Extrude cut's walls in sheet metal](../topics/feature-definitions.md#an-extrude-cuts-walls-in-sheet-metal)). |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "extent": {
      "distance": 20,
      "type": "distance"
    },
    "flip": false,
    "operation": "join",
    "participants": [
      "F2.b0"
    ],
    "profiles": [
      {
        "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}",
        "sketch": "F1"
      }
    ],
    "type": "extrude"
  }
}
```

## In the reference

An extrusion: profiles swept along a straight direction into a solid (or, with `surface`, into walls without caps), joined to, cut from or intersected with bodies, or made a new body.

```json
{"type": "extrude",
 "profiles": [{"sketch": "F1", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "extent": {"type": "distance", "distance": 20},
 "flip": false,
 "operation": "join",
 "participants": ["F2.b0"]}
```

- `profiles`: regions of one sketch, a set (see [Profile selections](../topics/profiles.md#profile-selections)); touching regions make one body (and taper as one region), up to an object too with the faces and edges of an extrusion of their outline alone, each face under the names of all its pieces. A region of a sketch of another component than the feature's carries `link`, the occurrence it was picked at (`{"source": "O1", "target": "O2"}`): the sketch is read in its component and its frame moved into the feature's coordinates by the placements at the feature's point of the timeline (sketch-projections.md, *Sketch profiles of another component*).
- `profile_curves`: sketch curves of one sketch or several as the profile instead of `profiles` (*Profiles of curves* in sketch-projections.md): a solid extrusion takes the areas their closed loops bound in the plane of the first entry's sketch, a surface extrusion sweeps their loops and open chains. No `profiles`, `curves`, `profile_face`, `wrap` or thin walls along curves beside them.
- `profile_face`: a planar face of a body as the profile instead of sketch regions, `{"body": "F2.b0", "face": "F2:end(r{…})"}` ([A body face as the profile](../topics/feature-definitions.md#a-body-face-as-the-profile)).
- `profile_edges`: edges of one body as the profile instead of sketch regions, `{"body": "F2.b0", "edges": ["E{…|…}", …]}` ([Body edges as the profile of Extrude and Revolve](../topics/feature-definitions.md#body-edges-as-the-profile-of-an-extrusion-or-revolution)).
- `surface`, `curves`: a surface extrusion, walls without caps, of the profiles and of sketch curves; `curves_as_drawn` runs a surface extrusion's `curves` the way they were drawn (only with `surface` and `curves`). See [Surface extrusions, revolutions, sweeps and lofts](../topics/surface-modelling.md#surface-extrusions-revolutions-sweeps-and-lofts).
- `start` (optional): where the extrusion starts ([Start and extents](../topics/feature-definitions.md#extrudes-start-and-extents)): `{"type": "profile_plane"}` (default), `{"type": "offset", "offset": s}` or `{"type": "object", "object": <object>, "offset": s}`.
- `extent`: how far it goes, with an optional `"taper"` per side ([Start and extents](../topics/feature-definitions.md#extrudes-start-and-extents), [Tapers](../topics/feature-definitions.md#extrudes-tapers)): `distance`, `to_object`, `through_all`, `to_next`, `symmetric` or `two_sides`.
- `flip`: reverses the direction (the sketch normal by default).
- `direction` (optional): a fixed direction `[x, y, z]` to extrude along instead of the sketch normal ([A direction of its own](../topics/feature-definitions.md#a-direction-of-its-own)).
- `operation`, `participants`: `new_body`, `join`, `cut`, `intersect`, `new_component`, or for a body or a component of each selected area `new_bodies` or `new_components` ([New Bodies and New Components](../topics/new-bodies-and-new-components.md)), and the bodies a join, cut or intersection works on (all bodies of the feature's component when empty or left out); their results are described in [Extrude's operations](../topics/feature-definitions.md#extrudes-operations), which the other features that apply a tool to bodies follow.
- `keep_appearances` (default false, left out when false; the panel's Keep Appearances, shown for a join): where the join merges several bodies into one, the faces of the bodies merged into it keep their looks ([Faces keeping tool appearances](../topics/faces-keeping-tool-appearances.md)).
- `cut_scope` (optional): the bodies a Cut takes across the components of an assembly ([Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)).
- `object_links`: bodies of other components that the objects (the start's, the extents') are or are faces of, each with where it is seen, `{"F2.b0": {"source": "O1", "target": "O2"}}` (an `OccurrenceLink`, as a combine's `tool_links`, [Geometry of other components](../topics/geometry-of-other-components.md)): the body is read in its component and moved into the extrusion's coordinates by the occurrences' placements at its point of the timeline. Without a link another component's body fails the extrusion; a link for a body that is no object's is refused.
- `thin` (optional): walls along the profile curves instead of the regions ([Thin walls](../topics/feature-definitions.md#thin-extrude-walls)).
- `taper_edges` (optional): only the walls of picked profile edges lean ([Extrude's Taper Edges](../topics/feature-definitions.md#extrudes-taper-edges)).
- `profile_offset` (optional): the profile offset in its plane before the solid is built ([Profile offsets of a solid Extrude and Revolve](../topics/feature-definitions.md#profile-offsets-of-a-solid-extrusion-or-revolution)).
- `wrap` (optional): `{"body": "F2.b0", "face": "F2:side(c1)"}`, a cylindrical or conical face the profiles are wrapped onto as an [emboss](../topics/feature-definitions.md#emboss) wraps them (by arc length on a cylinder, by the development on a cone), and grown along the face's normals by the distance: out of the material, or into it with `flip` or a negative distance (an engraving, with `cut`). It takes profiles and an extent `distance` without a taper, from the profile plane, without `thin`, `cut_scope`, a start object or a `direction` (`a wrapped extrusion takes profiles, not thin walls or surfaces`); the sketch plane is parallel to the axis, or on a cone tangent to it. Faces as an emboss's.
- `sheet_walls` (optional, only with `cut`): `square` or `cutter`, the walls a cut leaves in a folded sheet's material ([An Extrude cut's walls in sheet metal](../topics/feature-definitions.md#an-extrude-cuts-walls-in-sheet-metal)).

#### Extrude's start and extents

`start`:

- `{"type": "profile_plane"}` (default): the profile where it lies.
- `{"type": "offset", "offset": s}`: the profile moved s along the sketch normal, whatever `flip` says.
- `{"type": "object", "object": <object>, "offset": s}`: the profile projected along the sketch normal onto a plane or planar face, or the plane through a point or a line parallel to the sketch, moved s along its normal; the distance is then measured from there, and a start plane not parallel to the sketch takes no taper. The object may also be a curved face, `{"type": "face", "body": "F2.b0", "face": "F2:side(c1)"}` (a cylinder, cone, sphere, torus or any other surface, continued past its edges unless `chained`): each profile curve is projected onto it along the extrusion's direction, where the projection first reaches it from the profile's side, moved s along the sketch normal, and each side runs its distance from that outline (or up to its object), every line along the direction through the profile the same length in the solid: a cut of 0.1 leaves its floor 0.1 below the face under every letter of a text. The profile's side is told by where the face's middle lies from the sketch plane, measured along the sketch normal: a face the projection crosses twice (a whole cylinder) starts the extrusion where it faces the sketch, whichever way the extrusion runs, also along a direction off the normal. Join, Cut and New Body as from a plane; no taper (`a tapered extrusion cannot start from a curved face`), and a side up to an object only away from the profile's side. A face that does not lie under the whole profile fails the feature (`the start face does not lie under the whole profile along the extrusion direction`, the face in its places). A start on a plane not parallel to the sketch or on a curved face keeps the extrusion's direction.

`extent`, each side with an optional `"taper"` (radians; positive widens the profile away from the start: the outside grows and holes shrink; [Extrude's tapers](../topics/feature-definitions.md#extrudes-tapers)):

- `{"type": "distance", "distance": d}`: one side; negative goes the other way.
- `{"type": "to_object", "object": <object>, "offset": o}`: one side up to an object; a positive offset makes the extrusion longer. It goes toward the object: an object that lies wholly behind the start along the direction (after `flip`), and ahead of it the other way, is reached the other way, as a cut sketched on a plate's face (its normal out of the material) up to the plate's far face. Where the object lies itself decides the way, whatever its offset: up to a plane 10 behind the start with offset 15 the extrusion runs 25 back ([in designs saved before MitCad 0.97](../topics/to-object-in-older-designs.md) the offset has a say). An object reached neither way, in the start's own plane, fails the feature (`the target lies where the sweep starts, which leaves it no length`); so does a target plane parallel to the direction (`the sweep runs parallel to the target plane`).
  - With `"both_sides": true` (default false, left out when false; the panel's Direction **Symmetric** with Extent **To Object**) it goes as far on the other side of the start: every line of the extrusion is as long behind the start as it is from the start (the profile plane, an offset, or a start object's plane) to the object, the offset added on both sides. The object may lie on either side of the start, whatever `flip` says, and is any object one side takes, of another component by its `object_links`; the extrusion follows it when it moves. Up to a plane parallel to the start it is the solid of a `symmetric` distance; up to a slanting plane, a curved face or a body the far end is the mirror image, about the start along the extrusion's direction, of the end at the object. `taper`, `taper_edges` and a thin wall are the same both ways. The caps are named as two sides': `start(<region>)` at the object, `end(<region>)` opposite. A curved start face, and a curved face as the profile, are refused (`a symmetric extrusion up to an object cannot start from a curved face`).
- `{"type": "through_all", "both_sides": false}`: past every participant body (all bodies when there are none), one way or both.
- `{"type": "to_next"}`: one side up to the first face of the bodies ahead that each part of the profile meets, without a pick ([Extrude To Next](../topics/feature-definitions.md#extrude-to-next)); also a side of `two_sides`.
- `{"type": "symmetric", "distance": d, "full_length": false}`: d each way, or d in total. A negative d goes by its size (the same extrusion turned round); zero is refused.
- `{"type": "two_sides", "side1": <side>, "side2": <side>, "signed": true}`: side one along the direction, side two against it, each `{"type": "distance", "distance": d}`, `{"type": "to_object", "object": …, "offset": o}`, `{"type": "through_all"}` or `{"type": "to_next"}` with its own `"taper"`. A side of distance 0 leaves one side. Two sides `through_all` go past every participant body both ways; where none lies one way (a sketch on the foot of the body it cuts), that side is as long as the other. Beside another kind of side, a `through_all` side with no body ahead fails the feature (`there are no bodies in the extrude direction`).
  - With `"signed": true` (what the Extrude and Surface Extrude panels send) the distances are signed. Side one ends `d1` along the direction and side two `d2` against it, so a negative distance ends on the other side's side and the solid lies between the two ends only: 50 and -30 make a solid from 30 to 50 along the direction that does not touch the start, -30 and 50 the same on side two's side. The ends must not meet or cross (`d1 + d2 > 0` for two distances, else `the two sides overlap: side 1 ends at 50 and side 2 at 50 along the extrusion direction …`). A negative distance beside a side up to an object or through all cuts that side off where it ends. The side that holds the solid keeps its taper, measured from the start as without the other side's end (the solid is the part of that side's tapered solid past the other end); the short side's taper shapes nothing. The cap where the short side ends is named as that side's far cap (`start` for side one, `end` for side two). Join, Cut and Intersect take the solid as it is. A face profile's extrusion (`profile_face`) and a surface extrusion of curves (`surface` with `curves`) take signed distances alike.
  - Without `signed` (the features the imports add, and designs that were saved without it) the sign of a side's distance does not turn the side: each goes its own way by its size (a negative second distance beside a side through all reaches that far the other way, as the stored designs measure it). `add_feature`, `edit_feature` and their previews refuse a negative side distance there, given as a number, a parameter or an expression (`side 2's distance is -5: without "signed": true each side of a two-sided extrusion goes its own way …`). An edit that keeps a side's negative distance as the feature has it passes. Features the imports add keep their negative distances, which evaluation takes by their size.

`<object>`:

- `{"type": "plane", "plane": p}`: a plane reference (origin plane, construction plane, a planar face as an unbounded plane, or a fixed plane).
- `{"type": "face", "body": b, "face": f, "chained": false}`: the face's surface continued past its edges; with `chained` the face, the faces next to it and those joined to them tangentially.
- `{"type": "body", "body": b, "through": false}`: to its first face reached, or through it.
- `{"type": "point", "point": q}`: a point reference (a sketch point `{"sketch": "F3", "point": "p1"}`, a vertex `{"body": "F2.b0", "vertex": "V{…}"}`, a construction point `"F5"`, the origin or a fixed point): the plane through the point parallel to the sketch plane, so that a profile is extruded up to a point of another sketch without a construction plane; `offset` moves it along its normal as a plane's.
- `{"type": "line", "line": l}`: a line reference (a sketch line `{"sketch": "F3", "curve": "c1"}`, a straight edge `{"body": "F2.b0", "edge": "E{…}"}`, a construction or origin axis, a fixed axis): a straight line that lies in a plane parallel to the sketch plane (at right angles to the sketch normal within 1e-6 rad) stands for that plane. A line that leans out of it fails the feature when it is evaluated (`curve c2 of F3 does not lie in a plane parallel to the profile's plane: it is 26.565 degrees off`), and a circular edge is refused (`edge … is not straight`).

A hole's point or line stands for the plane through it at right angles to the hole's axis (a line must lie in such a plane: `… does not lie in a plane at right angles to the hole's axis …`); a revolution takes neither (`a revolution ends at a plane, a face or a body, not a point or a line`). The point or line is kept by its name (the sketch and the entity's id, the vertex's or edge's topological name, the construction point's or axis' uid) and follows the model; one that is gone fails the feature as a plane that is gone does (`Sketch2 has no point p1`, `vertex V{…}: …`), and an edit that would take it away is refused. It is one of the feature's own component: no `object_links` carry it.

Up to a body's first face or a curved face, a profile may start inside the body or on its faces: each part of the profile then runs to the first face beyond it (a part inside the body to where it leaves it); through a body from such a profile, each part runs to the body's far side; a plane that crosses the profile is an error.

#### Extrude To Next

A side `{"type": "to_next"}` (one side with an optional `"taper"`, or a side of `two_sides`) ends at the first face it meets, without a pick; a `to_object` side stops at a surface of the user's choice.

```json
{"type": "extrude",
 "profiles": [{"sketch": "F5", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "start": {"type": "offset", "offset": 40}, "flip": true,
 "extent": {"type": "to_next"}, "operation": "new_body"}
```

- **The bodies it ends at**: the participant bodies (all solid and surface bodies of the feature's component when none are listed, mesh bodies left out), for a scoped cut (`cut_scope`) the bodies its scope finds, as a side through all goes past them; at a pattern's copy (Adjust) the bodies as the pattern has made them. Of these only the bodies that reach ahead of the start along the side's direction count: a body that lies wholly behind the profile's plane (the body whose face the sketch lies on, when the extrusion goes out of it) is no target, and To Next never turns round to reach one (a `to_object` side does).
- **Where it ends**: each part of the profile at the first face of those bodies ahead of it: over bodies at different heights the extrusion steps, its far caps on the faces it meets and the steps' walls named as its far cap (`end`, `start` for side one of two). A part of the profile that starts inside a body runs to where it leaves it. Where the outside of the bodies wraps round one (a body that lies higher than its neighbour, or overhangs), the sweep is parted along the bodies' edges and the outlines of their cylindrical faces seen along the extrusion, so that each part ends at its own first face; the outlines of other curved faces (spheres, cones, splines) are not used for that, and such a body's outside wrapping round it can read as a part without an end.
- **Recomputed with the bodies**: the feature reads all bodies it may end at; an edit of one (a block made higher) recomputes the extrusion up to the new faces. It is saved as `{"type": "to_next"}`; nothing of the faces it found is stored.
- **Errors**: a part of the profile that meets no face ahead fails the feature with `To Next finds no face ahead of a part of the profile: each part of the profile must meet a face of the bodies in the extrusion direction; flip the direction, leave that part out of the profiles or choose another extent`; no bodies, `To Next needs a body to end at: there are no bodies`; bodies only behind the start, `To Next finds no body ahead of the profile in the extrusion direction; flip the direction or choose another extent`. A start object is refused (`an extrusion To Next starts at the profile plane or an offset from it, not at an object`); `symmetric` has no To Next, and `wrap` and a sketch on a curved face go a distance only.
- **A body face as the profile** (`profile_face`) takes To Next alike, along the face's outward normal or its `direction`.

The Extrude panel offers it as **To Next**, the last of **Extent** and **Extent 2** (not with **Symmetric** or a **Start** of **Object**).

#### A part of the profile without an end

An extrusion or revolution up to an object fails where a part of the profile meets none of the target's faces, and the message says which part, in words, the part painted:

- `the target does not cut across the whole profile: a part of the profile meets the target's body only at faces that are not the target; choose the body as the object, or leave that part out of the profile`: the part shares volume with the target's body (it starts on it, or meets it first at other faces). Up to a face (**To Selected Face**: its surface continued) or a face and the faces next to it (`chained`, **To Adjacent Faces**) only those faces end it; up to the body each part ends at the body's first face.
- `the target does not cut across the whole profile: a part of the profile passes beside the target; leave that part out of the profile or choose another object`: the part meets neither the target nor its body.

The error's places are the starts of the parts without an end (a point inside each such part's start face); its detail gives their number and the points. To Next keeps its own message (`To Next finds no face ahead of a part of the profile: …`).

Up to a face and the faces next to it (`chained`), the sweep is parted along those faces' edges, as up to a body (To Next), where a part is left without an end: a wall that continues a neighbour smoothly but is not next to the picked face leaves a gap through which the space under the faces joins the space past them, and the parting keeps that from reading the whole profile, not only the part under the gap, as having no end. Each column then ends at the first of those faces ahead of it, and the error names only the columns left without an end; where the parting cannot be made, the error names the whole sweep's parts.

#### Extrude's tapers

- A negative taper that leans the sides in until they meet before the end of a distance (the profile closes) ends the solid where they meet, as the stored designs do: a convex profile of lines closes into a pyramid or a ridge, a circle into a cone, and the far end has no cap (the volume is the pyramid's or the cone's, not the prism's). A profile with holes is its outline's taper less its holes' (each leaning the other way): a ring whose walls a taper leans into each other ends where they meet in a ridge, and a round or convex hole that a widening taper closes ends in its cone's apex or its pyramid's. A profile without holes with arcs among its lines that a taper closes is an error (`the taper closes the profile`).
- A taper whose walls meet or vanish partway is resolved: the section at each height is the profile offset by the height times the taper's tangent, its corners mitred, its topology changing on the way. A slot or a gap that a widening taper closes fills from where its walls meet, a hole it shrinks closes, separate profiles that grow into each other merge; a narrow part that a narrowing taper eats away (a neck, the strips of a C) ends where its walls meet, the rest going on. The leaned walls keep their `side(<curve>)` names. Only a narrowing taper that closes the whole profile before the end fails: `the taper closes the whole profile before the end of the extrusion; make the angle or the distance smaller`, the heights in the error's detail and the profile's edges as its places.
- A taper the geometry kernel cannot build fails in words: `the taper failed: leaning by … degrees changes the profile's shape … mm from the sketch plane, before the extrusion's end … mm from it, and the geometry kernel could not build that` where the profile offset in its plane meets or shrinks walls, else `the taper failed: the geometry kernel could not lean the profile's walls by … degrees over … mm`. The walls' names (`the walls F2:side(c1[…]) and F2:side(c19[…]), 2 mm apart in the profile, meet …`) and the kernel's own words go to the error's detail only, for agents; the profile's edges are its places. Every "… produced an invalid shape" error keeps the checker's findings in its detail only.
- Profiles of hundreds of edges taper the same way: the Extrude builds valid solids or fails with the taper's error.
- A taper works on every curve of a profile: splines, ellipses and offset curves as well as lines and arcs. Where a wall cannot be drafted (a draft leans planes, cylinders and cones only), the walls are ruled from the profile to its offset in the sketch plane by `d tan(taper)` at the far end (each curve's exact offset), each point of an edge to the point of its offset at the same curve parameter. At a sharp corner (a D of a spline and a line, a notch where a spline leaves a line) the offsets join as a draft's planes meet: where two offsets cross, both end there; where they part, each runs on along its end tangent to the mitre where the tangents meet, the walls fanning out from the corner to it. Each curve keeps one wall named `side(<curve>)`, the caps `start` and `end`, as without a taper; holes taper the other way, for every extent with a distance and for cuts. A taper that closes the profile before the end fails as above (`the taper closes the profile before the end of the extrusion` where the offset finds no single loop).

#### Extrude's Taper Edges

`taper_edges` leans only the walls of picked profile edges, each set of them by the side's `taper` or by an angle of its own; every other wall stays straight:

```json
"taper_edges": {
  "side1": [{"curves": ["c1"]}, {"curves": ["c3"], "taper": "-2 deg"}],
  "side2": [{"edges": ["E{F2:end(r{…})|F2:side(c1[c4,c2])}"], "taper": "5 deg"}]
}
```

- `side1`: side one's sets; a `symmetric` extent, and `through_all` or `to_object` with `both_sides`, lean side two's walls by the same sets (mirrored). `side2`: side two's own sets, only with `two_sides`. A side without its key leans all its walls by its `taper`; no `taper_edges` leans every wall by the sides' tapers.
- A set holds `curves` (names of curves of the profiles' sketch, `c3`: each wall swept from a piece of the curve) or `edges` (edges of the `profile_face`'s body, found again after upstream changes as other edge picks are, which must bound the face), and an optional `taper` (an expression, radians as the side's). Without one the set leans by the side's `taper` (0 when the side has none). The angle is signed as `taper`: positive moves the wall away from the material as it runs away from the start.
- Thin walls take Taper Edges too; for a thin wall the angle moves each of its two faces away from the wall's material, as a taper does for all walls (the outside grows, a hole shrinks):
  - around a planar body face (`profile_face` with `thin`): `edges` of the face's body that bound the face; each stands for the boundary curve `c<k>` the walls are swept from (the k-th edge of the face's boundary), and that curve's walls on both sides (`outer(c<k>[…])` and `inner(c<k>[…])`) lean;
  - along body edges (`thin.edges`): `edges` among the edges the walls follow, each standing for the curve `c<k>` of the k-th edge listed; its walls `outer(c<k>)` and `inner(c<k>)` lean. An edge the walls do not follow fails in words (`a selected taper edge is not one of the edges the thin walls follow`);
  - along sketch curves (`thin.curves`): `curves` among those curves; each curve's walls `outer(<curve>)` and `inner(<curve>)` lean. A curve the walls do not follow fails as a curve that bounds no profile.
- With a `profile_offset` the offset profile's segments keep the keys of the segments they come from, so a picked curve leans the walls of its offset pieces (a piece the offset adds is named after the one before it). A curve an inward offset removes fails as a curve that bounds no profile.
- Refused by the check: an extrusion that is a surface, a wrap, a profile of `curves`, `profile_curves` or `profile_edges`; `curves` with a `profile_face` or `edges` with sketch `profiles`; a side whose sets hold no edge; a curve in two sets; `side2` without `two_sides`. Its angle in Where Used is "edge taper" ("edge taper of side 2").
- On evaluation a picked curve that bounds none of the profiles, an edge that is gone (with the edges it may have meant) or does not bound the face, and one edge picked twice (also under two names) fail the feature in words; the stored picks stay as they are.
- Each listed wall leans by its own draft about its line on the start plane and meets the straight walls beside it where its plane crosses them; walls that all lean by one angle are the taper of all walls. A leaned wall of an ellipse or a spline, a draft that fails and leaned walls that cross the walls beside them are refused in words.

#### A direction of its own

`"direction": [x, y, z]` (any length but zero; left out by default) extrudes the profiles along that fixed direction instead of the sketch normal; `flip` and a negative one-sided distance reverse it, and it turns with the profile in patterns and with Reorient Design. Distances are measured along it (a prism of the profile slanted by the direction), a start offset still along the sketch normal. A taper grows the profile in its plane: every loop moves outwards from the material by `t tan(taper)` at the distance `t` along the direction, each side face ruled from its edge to that edge's offset moved along the direction (along the normal it is the usual taper); a circle's side is the oblique cone through the grown circles. A direction in the sketch plane fails the extrusion (`the extrusion direction lies in the sketch plane`); it is refused with a start object or a wrap, and a tapered side up to an object along it is `unsupported`. A body face as the profile (`profile_face`) goes along it too, tapered alike (`the extrusion direction lies in the plane of face …` for one in the face's plane); a curved face goes only along a direction. The application's Extrude panel sets it by its **Along** pick: a straight line's direction or a plane's normal, turned to the sketch normal's side and stored as this fixed unit vector in the profiles' component, without a link to the pick.

#### A body face as the profile

`profile_face`, `{"body": "F2.b0", "face": "F2:end(r{…})"}`: a planar face of a body as the profile instead of `profiles`: its bounded area, holes kept, swept along its outward normal (against it with `flip` or a negative distance).

- The face is a topological name found on its body at the feature's point of the timeline on every recompute (a face a sketch change renamed is found again, with the warning of [renamed faces](../topics/identities-and-names.md#names-after-a-sketch-change)), so an upstream edit moves or resizes the extrusion with the face; the body is read in the feature's component, and the feature depends on it and on the features the name refers to.
- It takes every extent of profiles: `distance`, `symmetric`, `to_object`, `through_all` (each one way or `both_sides`), `to_next` and `two_sides` of any of their sides, each side with its `taper` as for profiles (the outside grows away from the face and its holes shrink with a positive taper; up to an object only along the face's normal). Up to an object: a plane, a face (its surface continued, or `chained` with the faces next to it), a body (its first face reached, or `through` it), a point or a line (the plane through it parallel to the face), of the face's own body or another one, moved by the side's `offset`; the face's prism past it, trimmed where it reaches it (the caps there named as the side's far cap). A one-sided extrusion of a planar face goes toward the object, as one of profiles does: up to an object wholly behind the face it runs into the material whatever `flip` says, 10 long up to a plane 10 behind the face and 25 long with offset 15, and the automatic operation is then `cut` (a curved face keeps its direction, and so does a face [in designs saved before MitCad 0.97](../topics/to-object-in-older-designs.md)). A stepped block's lower top extruded `to_object` the higher top's face with `join` fills the step: one level body. Through all: past every participant body (all bodies when none are listed) from the face, as for profiles (`there are no bodies in the extrude direction` when none lies that way).
- From the face (`profile_plane`) or an `offset` along its outward normal, and a `direction` of its own (not in the face's plane; the distances along it, a taper growing the face in its plane by `d tan(taper)` at distance `d`). No `profiles`, `surface`, `curves`, `wrap`, `cut_scope` or start object (refused: `an extrusion of a body face starts at the face or offset from it`, `… takes no sketch profiles`, `… has no surface, curves or wrap`, `… works on the bodies of its own component, without cut_scope`). With `thin`, walls around the face's boundary loops ([Thin walls](../topics/feature-definitions.md#thin-extrude-walls)); with `profile_offset`, the face's area offset in its plane ([Profile offsets of a solid Extrude and Revolve](../topics/feature-definitions.md#profile-offsets-of-a-solid-extrusion-or-revolution)).
- In a design saved before MitCad kept the list, a face can be named by the first of its pieces (`…#0`, `…#0#0`) though it was one face. An extrusion of it takes the whole face where a join made that of such pieces, with the warning that an earlier change joined the pieces: only in a design made since 2026-11-30 and last saved by MitCad 0.78 or later, whose joins made one face of the pieces (with a Combine, a pattern or a mirror in between, since 2026-12-12 and by 0.89). In any other the piece can have been a face of its own, and the feature fails: pick the face again. `whole_profile_face` (`true` or left out) says so; it stays through edits that keep the face, and the file lists these extrusions (`whole_profile_faces`, `["F130"]`). Without it a piece that is gone fails the feature.
- Two sides built apart (a taper or a target) leave no face between them (`mid(<face>)` only where their shapes differ).
- A face that is gone, not planar without a `direction` (`face F3:side0 is not planar: an extrusion takes a planar face …`; a curved face goes along a `direction` only, as its prism, without a taper or offset), a mesh body's, or a name for several faces fails the feature; no other profile is ever taken instead. Operations and participants as for profiles (the automatic operation too).
- Faces: `side(<edge>)` from each edge of the face, by the edge's name in the body (a surface body's free edge, which has none, by its index among the face's edges: `side(2)`), `start(<face>)` and `end(<face>)` keyed by the stored face reference, the caps as for profiles: `F5:side(E{F2:end(r{…})|F2:side(c1[c4,c2])})`, `F5:end(F2:end(r{…}))`.

#### Body edges as the profile of an extrusion or revolution

`extrude` and `revolve` take edges of one body as their profile, without a sketch: `profile_edges`, `{"body": "F2.b0", "edges": ["E{…|…}", …]}` (the form of Thin Extrude's `thin.edges`, each edge once, any order), instead of `profiles`, `profile_face`, `profile_curves` or sketch `curves`.

```json
{"type": "extrude", "profile_edges": {"body": "F2.b0",
  "edges": ["E{F2:end(r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]})|F3:hole0.csink}"]},
 "extent": {"type": "distance", "distance": 5}, "operation": "new_body"}
```

- The edges are found by their topological names on every recompute (a renamed one found again with the usual warning; one that is gone fails the feature with the edge's refusal and suggestions, nothing else taken instead), joined end to end, and placed in the plane Thin Extrude finds for its edges: that of the first planar face of the body holding them all (its outward normal), else the plane they span (its normal away from the middle of the body's box).
- **Closed loops in one plane** bound regions as a sketch's closed curves do: a loop inside another is its hole. A solid extrusion sweeps them along the plane's normal with every extent, start offset, `direction` and `flip` a sketch profile takes; a revolution turns them about its axis with every extent (angles, full, up to an object). With `surface` their loops are swept or turned as a surface instead.
- **Open chains, or chains in no one plane**, make a surface only: without `surface` the feature fails with `open or non-planar edges make a surface only: use Surface Extrude` (`… use Surface Revolve` for a revolution). A surface extrusion sweeps them along their plane's normal, or along its own `direction`; edges in no one plane only along a `direction` (`the selected edges do not lie in one plane: a surface of them is extruded along a direction; choose one` without one). A surface revolution turns them where they lie.
- The curves are named `c1`, `c2`, … in the order of the listed edges, so the result's faces are named as a sketch profile's: the walls `F5:side(c1[c4,c2])` (a closed edge's `F5:side(c1)`), the caps by the region's key, a surface's `F5:side(c1)`.
- Refused in words beside them: profiles, a face, curves or a wrap (`a profile of body edges goes alone: …`), thin walls (`… thin walls follow edges as thin.edges`), a start object, `cut_scope` (`a profile of body edges works on the bodies of its own component, without cut_scope`), Taper Edges, a profile offset, a surface that is not a new body or component, no edges (`select the edges of the profile`), and for a revolution `project_axis` (`a revolution of body edges does not project its axis`).
- A pattern's copy of an extrusion finds the edges as the original did and moves their plane as a sketch's; a revolution's copy is the moved tool.

#### Thin Extrude walls

`thin`: `{"location": "side1" | "center" | "side2" | "both", "thickness": t, "thickness2": t2, "side2": {"location": …, "thickness": …, "thickness2": …}, "curves": <curves>, "edges": <edges>}`: walls along the profile curves instead of the regions. Side 1 lies away from the region's material (outside the outer boundary, into a hole), side 2 towards it; `both` puts `thickness` on side 1 and `thickness2` (only there, and needed there) on side 2. `side2` is the wall of side two of a two-sided or symmetric extent when it differs. A surface extrusion has no thin walls (`a surface extrusion has no thin walls`), nor does an extrusion of a sketch on a curved face (`an extrusion of a sketch on a curved face has no thin walls`).

- `curves`: walls along these sketch curves instead, `{"sketch": "F1", "curves": ["c1", "c4"], "chain": false}` (a [path](../topics/references-to-geometry.md#paths)'s curves, any order; `chain` adds the curves joined to them end to end); the extrusion then has no `profiles` (refused with them). The curves make chains: runs joined end to end through points where exactly two of them meet, open or closed; walls that meet or cross (a T, a cross) make one solid. A closed chain walls like a region's boundary: side 1 outside the area it encloses, side 2 inside. An open chain runs so that it bends to its left (with its chord it encloses an area counter-clockwise about the sketch normal), a straight one the way its first listed curve was drawn; side 1 lies to its right, side 2 to its left (towards where it bends), and its ends are square to it; corners are mitred. A wall thicker than a curve's radius on its inside, or one that folds over itself, fails.
- A planar body face: `profile_face` with `thin`. The face's boundary edges, as found on its body on every recompute, are joined into loops: the outer loop bounds one profile region in the face's plane and the loops inside it are its holes, so the walls lie as a sketch region's do (side 1 away from the face's area: outside the outer loop, into each hole; side 2 towards it; `center` and `both` as for profiles). The walls rise along the face's outward normal (reversed by `flip` or a negative distance) with every extent, start offset and `direction` a face's solid extrusion takes; no start object, `cut_scope`, sketch `curves` or `edges` beside it (`a thin extrusion of a body face follows the face's boundary: no curves or edges beside it`).
- `edges`: walls along edges of one body, `{"body": "F2.b0", "edges": ["E{…|…}", …]}` (each once, any order), instead of profiles, a face, profile curves or sketch `curves` (refused beside them: `thin walls follow sketch curves or body edges, not both`, `thin walls along body edges take no profiles, face or profile curves beside them`, `… have no surface, sketch curves or wrap`, `… work on the bodies of their own component, without cut_scope`, `… start in the edges' plane or offset from it`). The edges are joined end to end into chains, open or closed, and walled as sketch curves' chains are: a closed chain like a region's boundary, an open one so that it bends to its left with side 1 on its right, its ends square to it. The plane the walls lie in is that of the first planar face of the body (in the body's face order) whose plane holds every edge, with that face's outward normal, so walls along a face's boundary edges rise from the face as its extrusion does; when no planar face holds them, the plane the edges span, its normal turned away from the middle of the body's box. A straight run of edges lies in the planes of two faces of a box; the first of them is taken, and Flip turns the walls.

Walls of a face or of body edges: the wall curves are named `c1`, `c2`, … in the order of the face's boundary or of the listed edges, so the walls' faces are named as a sketch's are (`F5:outer(c1)`, `F5:inner(c1)`, `F5:side(c1[c4,c2])`, the caps by the region or chain key); the feature has no sketch. A face or an edge an upstream edit renamed is found again (with the usual warning), and the walls follow where it lies. One that is gone fails the feature with the face's or edge's refusal (suggestions for an edge), and nothing else is taken instead. Refused in words, the feature failing:

- `Thin Extrude follows a planar face; the selected face is not planar`;
- `the selected face has no boundary edges to follow`, `the face's boundary edges do not close`;
- `the selected edges do not lie in one plane: Thin Extrude walls lie in one plane`;
- `the selected edges lie on one straight line and bound no planar face: select edges that turn, or the face itself`;
- `a selected edge stands for several edges; select one edge at a time`, `a selected edge has no length to follow`.

A pattern's copy (Adjust) finds the face or the edges on the body as the original did and moves them with their plane as a sketch's profiles and curves are moved, a `direction` of the extrusion's own turned with them (a copy of walls leaning to +x, turned half round, leans to -x) and a mirror's reflection kept. In the application, Extrude with Type Thin Extrude takes the face in Profiles (a face picked with Type Extrude stays when Type changes) or edges of one body, alone.

#### Profile offsets of a solid extrusion or revolution

An `extrude` or a `revolve` of sketch profiles, and a solid `extrude` of a planar `profile_face`, may take `profile_offset`: the profile offset in its plane by a distance of the feature's own before the solid is built.

```json
{"type": "extrude", "profiles": [{"sketch": "F1", "region": "r{...}"}],
 "extent": {"type": "distance", "distance": 10}, "operation": "new_body",
 "profile_offset": {"distance": "2 mm", "inward": true}}
```

```json
{"type": "extrude", "profile_face": {"body": "F2.b0", "face": "F2:end(r{...})"},
 "extent": {"type": "distance", "distance": -5}, "operation": "cut",
 "profile_offset": {"distance": "3 mm", "inward": true}}
```

- **`distance`** (value, mm, not negative; a parameter of the feature, editable like its other values): how far the boundaries move. Without `inward` they move out of the material: the outer loop grows, the holes shrink, a hole the offset closes is left out. With `inward` the outer loop moves in and the holes grow; holes an inward offset grows into the outline become part of it, holes that grow into each other one hole. Zero, or no `profile_offset`, builds exactly what the feature builds without one.
- **How the profile is offset.** In its plane, as a thin wall's outline along a profile is: corners stay sharp where the moved curves meet, a curve the offset closes up (a corner arc smaller than the distance) is left out. Lines, arcs and circles stay exact; another curve becomes a B-spline within 1e-6 mm of its offset. A profile that is one small circle (radius 1 mm or less) is offset as a circle, inward and outward, like a larger one; an inward offset of its radius or more leaves nothing of it and is refused as such.
- **Names.** Each offset segment of a sketch profile keeps the key of the sketch segment it comes from (a second piece of one gets the next free `occurrence`), and the region its key, so the solid's faces are named as without the offset and references to them stay. A face's extrusion names each side face after the body edge it comes from, `<feature>:side(<edge>)`, and the caps after the face, as without an offset.
- **The sketch and the body keep their geometry.** Other features that take the same regions see them at their own size; only this feature's solid is built of the offset regions. A face's body keeps its face, found on it at each recompute.
- **A face's extents.** Every extent a face's extrusion has (distances, two sides, symmetric, tapers, a start offset, up to an object, through all, To Next): the offset face is what is swept and trimmed, so a side up to a face or a body, and To Next, end where the offset footprint meets them, in the preview as in the committed feature.
- **Only for sketch profiles of a solid and a solid extrusion's planar face.** An extrusion with `thin`, `surface`, `wrap` or without profiles or a face (`profile_curves`, `profile_edges`), and a revolution with `surface`, `profile_face` or without sketch profiles, refuse it (`a profile offset applies to the sketch profiles of a solid extrusion or revolution and to the body face of a solid extrusion, not to thin walls, a surface, a wrapped extrusion or a revolved body face`); an extrusion of a sketch on a curved face fails (`a profile offset needs a sketch on a plane; this sketch lies on a curved face`).
- **Refused, in words:** a distance that is no number (`the profile offset must be a distance in mm`) or negative (`the profile offset must not be negative, got -1: choose Inward to shrink the profiles`, when the feature is added or edited); a face that is not planar (`… is not planar: a profile offset takes a planar face`); an inward offset that leaves nothing of a region or the face (`the inward profile offset is larger than the profile allows: nothing of it would be left`) or splits it into separate pieces (`the inward profile offset splits a profile into separate pieces: use a smaller offset, or select the pieces' areas in the sketch as profiles of their own`; for a face `the inward profile offset splits the face into separate pieces: use a smaller offset`); another offset the kernel cannot make (`the profile offset cannot be made at this distance: try a smaller one`).
- **A hole that reaches the outline.** Where an inward offset would grow a hole until it reaches the outline (the area would open up there, or fall apart), it is refused: `the inward profile offset makes a hole reach the profile's outline from 2.5 mm on, which would open up or split the profile: use a smaller offset`, and for a face `the inward profile offset makes a hole reach the face's outline from 2.5 mm on, which would open up or split the face: use a smaller offset`. A hole meets the outline at half the shortest gap between them, or sooner where a sharp corner of the offset outlines reaches across first. An offset of half the gap or more is refused before it is made; the message names half the gap (to a thousandth of a millimetre, no trailing zeros) when, a thousandth short of it, the outline and each hole offset on its own are still as far apart as the gap less twice that offset. When a corner reaches across sooner, the message has no size (`… reach the profile's outline, which would open up …`), as it has for a smaller offset that already meets it. An offset that leaves nothing of the outline itself gives the "nothing of it would be left" message, and one that splits an area without a hole reaching the outline the split message.
- **At a revolution's axis.** A revolution whose offset carries a profile across an axis in the sketch plane (a profile drawn up to the axis, offset outward) fails with `the profile offset carries a profile across the revolve axis: use a smaller offset, or an inward one`, and one whose offset reaches round an axis through the sketch plane with `the profile offset makes a profile reach round the revolve axis: use a smaller offset`; what the regions before the offset do at the axis stays the revolution's own check.
- **A failure inside the offset** is the feature's error, starting `profile offset: ` with what the geometry kernel said, in the preview, when the feature is added or edited, and when a design with it is opened and recomputed; MitCad goes on.
- **Preview** builds the same offset profile as the committed feature; a table pattern's row that rebuilds the tool offsets it again.

#### An Extrude cut's walls in sheet metal

An `extrude` with the operation `cut` takes `sheet_walls`, the walls it leaves in a folded sheet's material:

```json
{"type": "extrude", "profiles": [...], "extent": {"type": "symmetric", "distance": 150},
 "operation": "cut", "participants": ["F3.b0"], "sheet_walls": "square"}
```

- `square` (what the Extrude panel writes for a new cut where the design has sheet metal): the walls are rebuilt square to the local sheet faces. What the cutter took on the front and on the back surface of each flat face and each bend is removed through the whole thickness (the two losses of a chart must meet: a through-cut; in a bend see Sheet Walls of Hole and Revolve cuts), with the touched bends opened as Sheet Cut opens them, and the body becomes the rebuilt sheet wherever it differs from the cutter's result, without a warning. No material of the sheet stays inside the cutter: on a leaning wall one surface's edge lies on the cutter and the other short of it, as Sheet Cut to a plane cuts. The sheet stays valid and its Flat Pattern holds the cut. A cut whose loss on one surface meets none on the other (a pocket, a cut into one surface) is refused: `it does not cut through the material in <the face>, so its walls cannot be made square to the sheet`.
- `cutter`: the cut keeps the cutter's walls. Where they are not square to the material the sheet meaning is lost with `the cut keeps the cutter's walls, which are not square to the material, so the sheet cannot be flattened; …`, which the Flat Pattern's reason gives.
- Left out (a cut saved without the choice): square in the bends the cut crosses, the cutter's walls elsewhere, the sheet meaning lost where they are not square; the cut's warning then says so (*The warning of a cut saved before Sheet Walls* in sheet-metal.md).

With `square` or `cutter`, a cut whose body is no longer sheet metal says so in its own warning (`its walls cannot be made square to the sheet, so the body is no longer sheet metal: …`, `the body is no longer sheet metal and has no Flat Pattern: …`), which the panel's preview shows. Another operation with `sheet_walls` is refused (`only a cut chooses the walls it leaves in sheet metal`). Sheet Cut to a plane's refusals of a face removed whole or a bend cut into end by saying to turn Flip.

#### Joins in a wall's plane beside another wall

An Extrude Join drawn on a flange wall's face up to a slanted wall's outside surface (a Contour Flange's at 30 degrees beside it, the region between the wall's end and that surface, extruded by the thickness into the wall) keeps the body sheet metal: the joined material is the wall's, 2 mm clear of the slanted wall's end where the walls meet at a corner, and a Flange on the rest of the edge, Hem, Fold, Unfold and the Flat Pattern take it. See also [Extend and Joins that stay sheet](../topics/feature-definitions.md#sheet_extend).

- **Only material through the thickness is a flat face's.** Material a flat face's front surface gains is that face's only where the result's faces on its back surface cover it too; a region they do not cover at all is left to the other faces, a region covered in part stays for the rebuild to measure, and a sliver stays as it is. (Such a Join's side along the slanted wall lies in that wall's front plane and is not material added to the slanted wall.)
- **Its own sides and the faces it ends against.** Where a Join cannot stay sheet, the material it added is measured with its faces told apart: its own sides (the extrusion's, where they stand free) and the faces it shares with the body before it (points inside them lie on that body). Its own sides not square to the sheet give the taper's words (`the added material's sides are not square to the sheet`, the remark `… Extrude it straight, without a taper, …`). Its own sides square but a shared face not (the Join runs across a bend or into another wall at an angle) is a reason of its own, naming the feature whose material it runs into by the shared face's name: `the added material runs into SheetContourFlange1 at an angle; to join two walls at a corner, use Corner Seam`, the remark `This body stops being sheet metal: the added material runs into SheetContourFlange1 at an angle. To join two walls at a corner, use Corner Seam with Extend Corner, or add the material with Face or Extend.` (`the sheet's other material` where the face names no feature). A plane or cylinder the kernel stores as a spline or an extrusion counts as one; where the kernel cannot place the faces' points every face is the piece's own.
- Material a Join adds over a relief of the same wall, or into another wall's material with no bend between them: [What a Join gives up to stay sheet metal](../topics/sheet-metal-bodies.md#extrude-joins-on-a-sheet).

#### Extrude's faces

Faces: `side(<segment>)`; `outer(<segment>)` and `inner(<segment>)` for thin walls (side 1 and side 2); `start(<region>)` and `end(<region>)`. Walls along curves: `outer(<curve>)` and `inner(<curve>)` along each curve, `tip0(<curve>)` and `tip1(<curve>)` at an open chain's start (on its first curve) and end (its last), and the caps keyed by the chain's curves (`start(r{c1,c4})`). With one side the start is the cap at the start and the end the far cap; with two sides (and symmetric) the start is the far cap of side one and the end the far cap of side two. The faces of an object where the extrusion ends get the cap's name. A side face that a two-sided taper bends at the start is two pieces (`#0`, `#1`); `mid(<region>)` is what remains of the start between two sides of different walls.

An edit that changes an extrusion between one side and two (Two Sides, Symmetric, Through All both ways; a side of length zero is no side) swaps `start(` and `end(` of its cap names in everything that refers to them, in the edit's undo step: the later features (also inside the names of other faces, edges and vertices), the annotations' picks, the stores beside the timeline and the bodies' face appearances and print bed faces. So each keeps its face: one side's far cap is two sides' far cap of side one, and the cap at the start becomes the far cap of side two, which faces the same way.

#### Extrude's operations

These results hold for every feature that applies a tool to bodies (primitives, forms, patterns, mirrors and the others; "as for extrude" means these rules).

- **New body** makes a body per solid (`<extrude>.b0`, `.b1`, …).
- **Join** fuses the tool with every participant it touches; joined bodies merge into the first of them, and a tool solid that touches nothing becomes a new body. A tool solid that merges with no body (one that touches a body only along an edge or at a point, which cannot make one solid with it, or a profile of several that lies away from the bodies) is a new body too, and the feature warns: "a part of the joined shape touches the bodies at most along an edge or at a point, so it became a body of its own", with the box of each such solid as the warning's place; the preview's `warnings` carry it while the command panel is open.
- **Cut and intersect** work on each participant they reach; a cut through all of a body removes it, and a cut that splits a body keeps the body for the first piece in geometric order and makes the others new bodies of the cut (after an upstream edit the pieces keep their ids: [Splits](../topics/splits.md)); a piece with less than a millionth of the volume of the largest piece (a needle left where the tool's wall lies almost on a wall of the body) stays in that piece's body as a lump. A participant (or lump) lying wholly inside the tool of an intersection is kept whole, with its names.
- **A surface body cut by a solid tool** loses the parts of its faces inside the tool and stays a surface: no caps, no thickness. The tool is the solid as the feature makes it, with its start, extent, taper and holes. The faces keep their names, and the cut's edges are open edges of the body. Every part outside the tool stays; parts that no longer hang together are pieces as a solid's are (above), told apart by area, and sheets that lay apart in the body before stay in it, as lumps do. A face on the tool's boundary stays. A tool that only touches the surface or misses it does not reach it; a surface wholly inside the tool is removed, as a solid is. Where the kernel cannot tell which part lies inside, the feature fails with the reason and the body stays as it was. A preview's `removed_material` gives the area taken as the `amount`.
- A join, cut or intersection that reaches no participant fails.
- **Bodies of several lumps** (disjoint solids, as a combine of bodies apart makes it) are worked lump by lump. A cut keeps the first piece of each lump and the lumps it does not reach (an intersection leaves nothing of those), and only the other pieces of a lump the cut splits are new bodies. A join fuses the lumps it reaches with the tool, the lumps it does not reach stay in the body, and a body left with several solids holds them together; a body merged into another brings all its lumps.

#### Extrude's automatic operation

The preview of an `add_feature` or `edit_feature` of an extrusion can suggest an operation from where the tool lies: `"auto_operation": true` (optional, false by default). A failed preview of `def` (a Join or Cut that reaches no body) still carries the suggestion:

```json
{"cmd": "add_feature", "auto_operation": true,
 "def": {"type": "extrude", "profiles": [...], "extent": {"type": "distance", "distance": -5},
         "operation": "new_body"}}
```

An edit uses the same response field:

```json
{"cmd": "edit_feature", "uid": "F4", "auto_operation": true,
 "def": {"type": "extrude", "profiles": [...], "extent": {"type": "distance", "distance": -5},
         "operation": "join"}}
```

The model evaluates the extrusion as a new body first (its tool does not depend on the operation, and a Cut that reaches nothing makes none), tries the tool against the visible bodies of the feature's owning component, and then evaluates `def` as it is; the report is `def`'s, with

```json
"auto_operation": {"operation": "cut", "objects": ["F2.b0"]}
```

- `cut` with the bodies the tool goes into, decided at its start: the material just beyond where a side of the extrusion begins lies inside the body (a profile on a body's face extruded into it), however far the tool goes on through and out of the far side. Each side of Two Sides, Symmetric and Through All both ways decides from its own start, `cut` when either starts inside; with Start Offset or a start object the start is where the tool begins, and a signed side that ends on the other side's side moves it to that end. A start outside the body (a profile on a plane outside it extruded into it) only touches or overlaps it: `join`;
- else `join` with the bodies it touches or overlaps (extruded away from the face); a tool that touches a body only along an edge or at a point is suggested `join` too, and that join then makes the tool a body of its own and warns ([Extrude's operations](../topics/feature-definitions.md#extrudes-operations));
- else `new_body` with no objects (nothing near, an empty design, hidden bodies, other components' bodies).

An addition considers bodies at the current marker. An edit considers the bodies strictly before the edited feature's timeline position, regardless of the current marker: its own result and later features' geometry and bodies never count. Visibility is the document's current body visibility; the active component does not change the edited feature's ownership. Distances use their evaluated parameter values. The returned geometry and retained preview are the ordinary `def` preview, including its stored participants or assembly Cut scope, even when the suggestion differs. Computing the suggestion changes no stored definition, marker, body result, revision or undo/redo step; a cancelled computation clears the preview and leaves the document unchanged, and so does a contact test that runs out of memory: the preview is refused with `tool contacts: out of memory` instead of suggesting an operation without that test's answer. Only extrusion previews answer it; other feature types return their normal preview without `auto_operation`.

The suggestion is optional report data: the application decides whether to follow it, and the stored definition is always the one explicitly committed. The application asks it only for a new extrusion: while it follows the suggestion, and, after the user chose the operation, with the preview of a direction flip, whose failure then tries the suggested operation. Press Pull on a profile, whose panel has no Operation row, asks it with every preview and takes the answer. An edited extrusion keeps its stored operation, so the application sends no `auto_operation` with an `edit_feature`; the model still answers one that does (*Extrude*).
