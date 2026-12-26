# `sweep`

A profile swept along a path.

A feature definition of type `sweep` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › sweep](../topics/feature-definitions.md#sweep).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `profiles` |  |  |  |  | regions of one sketch (touching regions sweep together, holes stay holes). |
| `path` |  |  |  |  | a [path](../topics/references-to-geometry.md#paths). |
| `orientation` |  |  |  | no | `perpendicular` (default; the profile keeps its angle to the path, without twisting about it) or `parallel` (it keeps its direction and only moves; where the path turns back through the profile's… |
| `twist_angle` |  |  |  |  | the profile's turn about the path over the swept length (right hand about the path's direction); it must be a number. |
| `taper_angle` | value | mm or rad |  |  | positive widens. |
| `guide_rail` |  |  |  | no | turns the profile towards the rail and with `profile_scaling` `scale` (default) sizes it by the rail's distance from the path, `stretch` only towards the rail, `none` not at all. |
| `rail_point` |  |  |  |  | (only with a guide rail: `a rail point is only taken with a guide rail`): where the rail's point is for each place along the path. |
| `guide_rail2` |  |  |  |  | (with `guide_rail`: `a second guide rail needs a first one`): a second rail. |
| `end_scale` |  |  |  |  | (unitless, 0.01 to 100: `the sweep's end scale must be between 0.01 and 100, got …`): the profile's size at the ends of the swept part, from 1 at the profile in proportion to the length run along the… |
| `guide_surfaces` | value | mm |  |  | faces the path lies on, `[{"body": "F2.b0", "face": "F2:side(c1)"}, …]` (every piece of a split face; each once: `a guide surface is selected twice`), instead of a rail (`a sweep takes a guide rail`… |
| `body_links` |  |  |  |  | bodies of other components the path's edges and the guide surfaces are on, each with where it is seen, `{"F2.b0": {"source": "O1", "target": "O2"}}` (an `OccurrenceLink`, as a combine's `tool_links`,… |
| `datum_links` |  |  |  |  | the sketches, 3D sketches and curve features of other components the path, the guide rails and the auxiliary curve run along, each with the occurrence it was picked at, `{"F12": {"source": "O1"}}`… |
| `extent` | value | mm |  | no | `{"type": "full"}` (default: the whole path both ways from the profile, once round a closed path) or `{"type": "partial", "fraction": f1, "fraction2": f2}`: f1 of the path's part beyond the profile,… |
| `flip` |  |  |  |  | runs the path the other way (`isDirectionFlipped` in `.f3d` designs). |
| `operation`, `participants` |  |  |  |  | as for extrude; mesh bodies are refused as participants ([Mesh bodies in surface operations](../topics/feature-definitions.md#mesh-bodies-in-surface-operations)). |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "sweep", "profiles": [{"sketch": "F2", "region": "r{c1}"}],
 "path": {"sketch": "F1", "curves": ["c1"], "chain": true},
 "orientation": "perpendicular", "twist_angle": 0, "taper_angle": 0,
 "guide_rail": {"sketch": "F1", "curves": ["c9"]}, "profile_scaling": "scale",
 "extent": {"type": "partial", "fraction": 0.5, "fraction2": 1}, "flip": false,
 "operation": "new_body"}
{"type": "sweep", "profiles": [{"sketch": "F2", "region": "r{c1}"}],
 "path": {"sketch": "F1", "curves": ["c1"]}, "end_scale": 0.5, "operation": "new_body"}
{"type": "sweep", "profiles": [{"sketch": "F2", "region": "r{c1}"}],
 "path": {"sketch": "F1", "curves": ["c1"]}, "guide_rail": {"sketch": "F1", "curves": ["c2"]},
 "guide_rail2": {"sketch": "F1", "curves": ["c3"]}, "operation": "new_body"}
{"type": "sweep", "profiles": [{"sketch": "F2", "region": "r{c1}"}],
 "path": {"sketch": "F1", "curves": ["c1"]}, "guide_rail": {"sketch": "F1", "curves": ["c2"]},
 "rail_point": "plane", "operation": "new_body"}
```

## In the reference

```json
{"type": "sweep", "profiles": [{"sketch": "F2", "region": "r{c1}"}],
 "path": {"sketch": "F1", "curves": ["c1"], "chain": true},
 "orientation": "perpendicular", "twist_angle": 0, "taper_angle": 0,
 "guide_rail": {"sketch": "F1", "curves": ["c9"]}, "profile_scaling": "scale",
 "extent": {"type": "partial", "fraction": 0.5, "fraction2": 1}, "flip": false,
 "operation": "new_body"}
{"type": "sweep", "profiles": [{"sketch": "F2", "region": "r{c1}"}],
 "path": {"sketch": "F1", "curves": ["c1"]}, "end_scale": 0.5, "operation": "new_body"}
{"type": "sweep", "profiles": [{"sketch": "F2", "region": "r{c1}"}],
 "path": {"sketch": "F1", "curves": ["c1"]}, "guide_rail": {"sketch": "F1", "curves": ["c2"]},
 "guide_rail2": {"sketch": "F1", "curves": ["c3"]}, "operation": "new_body"}
{"type": "sweep", "profiles": [{"sketch": "F2", "region": "r{c1}"}],
 "path": {"sketch": "F1", "curves": ["c1"]}, "guide_rail": {"sketch": "F1", "curves": ["c2"]},
 "rail_point": "plane", "operation": "new_body"}
```

A profile swept along a path. Sweeps, lofts, pipes, coils, ribs and webs share their kernel inputs and geometry. Fractions of a path, revolutions and loft weights are unitless values. A surface sweep: [Surface sweeps](../topics/feature-definitions.md#surface-sweeps).

- `profiles`: regions of one sketch (touching regions sweep together, holes stay holes). Instead of them: `profile_curves`, sketch curves of one sketch or several ([Portions of sketch curves and profiles assembled across sketches](../topics/profiles.md#portions-of-sketch-curves-and-profiles-assembled-across-sketches)), a body's planar face ([A body face as the profile](../topics/feature-definitions.md#a-body-face-as-the-profile)), or, for a surface sweep, curves. Points at the path's ends may be added as profiles ([Points as a sweep's profiles](../topics/feature-definitions.md#points-as-a-sweeps-profiles)).
- Where the sweep starts: where the path crosses the profile's plane. Of several crossings, the one nearest to the profile's regions themselves (0 inside them); of crossings equally near within a micrometre, the first along the path. A path that does not cross the plane: the path's point nearest to the middle of the profile's bounds; a profile beside the path is swept as it is placed against it.
- `path`: a [path](../topics/references-to-geometry.md#paths). A 3D sketch's curves are taken in the typed path form ([Pipe and Sweep along 3D sketch curves](../topics/feature-definitions.md#3d-sketch-curves-as-paths)). Along a fixed helix (a spiral stair's rail) a perpendicular profile keeps its angle to the helix's axis as it turns about it (Sweep6); the [helix](../topics/feature-definitions.md#helix) and [coil](../topics/feature-definitions.md#coil) features instead keep their section in a plane through the axis.
- `orientation`: `perpendicular` (default; the profile keeps its angle to the path, without twisting about it) or `parallel` (it keeps its direction and only moves; where the path turns back through the profile's plane, the copies passing over each other are fused into one body).
- `twist_angle`: the profile's turn about the path over the swept length (right hand about the path's direction); it must be a number.
- `taper_angle`: positive widens. Every side of the profile leans out by the angle as an extrusion's taper does, the outline offset by `s tan(taper)` at distance `s` (a circle on the path becomes a cone, a square stays a square: 5 degrees over 50 mm turn a 10 mm square into one of 18.75 mm). Less than 90 degrees either way (`the taper angle must be less than 90 degrees either way, got … rad`). Along corners and its refusals: [Sweep Taper Angle](../topics/feature-definitions.md#sweep-taper-angle).
- `guide_rail`: turns the profile towards the rail and with `profile_scaling` `scale` (default) sizes it by the rail's distance from the path, `stretch` only towards the rail, `none` not at all. Twist and taper are ignored with a rail. A rail that meets the path is an error (`the guide rail meets the path; it must run beside it`).
- `rail_point` (only with a guide rail: `a rail point is only taken with a guide rail`): where the rail's point is for each place along the path.
  - `plane`: where the rail crosses the plane square to the path there. At the profile that is the crossing nearest to the path; from there the sweep follows the rail place by place, each time to the next crossing onwards along the rail in the way it runs with the path (back along it before the profile), so a rail that crosses a plane more than once is taken in order, and the rail's direction does not matter. An end of the rail within 1e-3 mm (or a millionth of the path's length) of a plane counts as crossing it; a rail that does not reach the plane of every place of the swept part fails the sweep (`the guide rail does not reach the plane square to the path …% of the way along the swept part`). The `.f3d` and `.solidcraft` imports and the Sweep command take `plane`.
  - `fraction` (left out): the point at the same fraction of the rail's length as the place is of the path's, taken into the plane square to the path.
  - The two agree for a rail that runs evenly beside the path (a straight rail beside a straight path) and differ where the rail's speed along the path varies: an arc that bulges away from a straight path (the `.solidcraft` test design `sweep-rail-plane`).
- `guide_rail2` (with `guide_rail`: `a second guide rail needs a first one`): a second rail. The profile moves with its point where the first rail starts (the first rail's point in the plane square to the path), turns with the line across to the second rail and is sized by that line's length against its length at the profile: `scale` evenly about the first rail's point, `stretch` only along the line, `none` not at all. Each rail's point is chosen by `rail_point` (each rail followed on its own), in the plane square to the path. Rails that meet are an error (`the guide rails meet; they must run apart`).
- `end_scale` (unitless, 0.01 to 100: `the sweep's end scale must be between 0.01 and 100, got …`): the profile's size at the ends of the swept part, from 1 at the profile in proportion to the length run along the path, about the path (a circle on a straight path becomes a cone frustum; with `extent` the scale is reached at each end of the swept part). With twist and taper. Refused with a guide rail or guide surfaces (`an end scale is not taken with a guide rail or guide surfaces: they size the profile`) and with a fixed binormal (`a fixed binormal is not taken with an end scale`).
- `guide_surfaces`: faces the path lies on, `[{"body": "F2.b0", "face": "F2:side(c1)"}, …]` (every piece of a split face; each once: `a guide surface is selected twice`), instead of a rail (`a sweep takes a guide rail or guide surfaces, not both`). The profile keeps its place in the frame of the path's tangent and the surface's normal where the path runs, so it turns with the surface (a thread's profile swept along a helical edge of the thread's flank keeps its angle to the flank). A path on the faces (within 1e-4 mm) takes their normal where it runs; a path beside them (a thread's crest guided by its flank) takes their normal at their points nearest to it. The orientation must be perpendicular (`guide surfaces need the perpendicular orientation`); twist and taper are ignored. The path is usually an edge of the faces, or sketch curves on them. A sweep that passes over itself (a profile taller than a helix's pitch) is swept in pieces that do not, each from the profile placed in the frame where it starts, and the pieces are fused. Along a helix whose guide surfaces turn with it: [Guided sweeps along a helix](../topics/feature-definitions.md#guided-sweeps-along-a-helix).
- `body_links`: bodies of other components the path's edges and the guide surfaces are on, each with where it is seen, `{"F2.b0": {"source": "O1", "target": "O2"}}` (an `OccurrenceLink`, as a combine's `tool_links`, [Geometry of other components](../topics/geometry-of-other-components.md)): the body is read in its component and moved into the sweep's coordinates by the occurrences' placements at the sweep's point of the timeline. A link for a body neither the path nor a guide surface is on is refused (`body … is linked but neither the path's nor a guide surface's`); another component's body without a link fails the sweep (`body F2.b0 (from Extrude1) belongs to A; …`).
- `datum_links`: the sketches, 3D sketches and curve features of other components the path, the guide rails and the auxiliary curve run along, each with the occurrence it was picked at, `{"F12": {"source": "O1"}}` (as a Curve on Face's): read in its component and moved into the sweep's coordinates by the placements at its point of the timeline. Left out for curves of the sweep's own component; a link of a curve no path runs along is refused ([Paths along curves of another component](../topics/paths-along-curves-of-another-component.md)).
- `extent`: `{"type": "full"}` (default: the whole path both ways from the profile, once round a closed path) or `{"type": "partial", "fraction": f1, "fraction2": f2}`: f1 of the path's part beyond the profile, f2 of the part before it (`distanceOne` and `distanceTwo` in `.f3d` designs; `fraction2` left out: the whole part before it, none on a closed path, where f1 + f2 <= 1). The Sweep panel shows them as Distance 1 and Distance 2 and writes 1 / 1 as `full`. A profile within the modelling tolerance (1e-7 mm) of an end of the path is at that end: `fraction` 0 with the whole `fraction2` sweeps only backwards from it, and an extent that covers none of the path is an error.
- `flip`: runs the path the other way (`isDirectionFlipped` in `.f3d` designs).
- `operation` and `participants` as for extrude; mesh bodies are refused as participants ([Mesh bodies in surface operations](../topics/feature-definitions.md#mesh-bodies-in-surface-operations)).
- A sweep's preview adds `sweep_path`: `{"closed": false, "profile_at": "start"}`: whether the path is closed and where the profile lies on it as it is swept (after `flip`): `start` or `end` when that end of an open path lies in the profile's plane (the end nearer to the middle of the profile's bounds when both do), else `inside` (always on a closed path); `start_tip` and `end_tip` (true, else left out) for the path's ends with a point as a profile, so that the Sweep panel hides that side's Distance. Reported also when the sweep then fails (an extent the path cannot take); not for a body face as the profile, fixed curves or a surface sweep of curves only.

#### Sweep corners and varied sweeps

- Where a path turns at a corner, the sides of the swept profile run on until they meet (a mitre). A corner whose mitre does not build (a slight kink between path curves) is rounded, or else the profile turns through it. A profile of one closed edge whose mitres do not build from its seam (an ellipse whose seam lies along the normal of the path's plane) is swept as its two halves. A swept solid must enclose a positive volume (a mitre whose sides fold through each other can pass the shape check).
- Twists, tapers, end scales and rails sweep copies of the profile placed along the path through a smooth loft. They need the perpendicular orientation (`unsupported: twists, tapers, end scales and guide rails with parallel orientation`; a taper alone: see [Sweep Taper Angle](../topics/feature-definitions.md#sweep-taper-angle)) and a sweep not round a whole closed path (`unsupported: twists, tapers, end scales and guide rails round a whole closed path`). The loft is made for a smooth path: at a corner of the path the lofted copies round it over, except for a taper alone, which is swept run by run with mitred corners. Where two curves of the path meet without a corner but bend differently (a line and an arc, arcs of other radii or in other planes), the walls lose their continuous curvature, which one loft through all the copies would overshoot (a dent near the place): the path is cut there into runs, each lofted through evenly spaced copies of its own (8 per curve, or one per 5 degrees of the twist over the run), and the runs joined, so each wall is one face per run (`#k`).
- A taper alone whose walls meet or vanish on the way (a slot it closes, a narrow part it eats away), where the copies cannot be lofted, is an extrusion's taper from the profile with its topology events resolved: along a line as it is, along a smooth curved path bent along it, each place of the straight taper going to the profile's frame as far along the path, the copy there. Its caps are planes, its walls B-splines within 1e-7 of their size of the bend; a path of several curves is bent curve by curve, the walls split where the curves meet (`#k`). Not where the profile reaches as far from the path as its centres of curvature.

#### Sweep faces

`side(<segment>)` from each profile segment, `#k` pieces where the path has several curves; `start(<region>)` and `end(<region>)`: with the profile at an end of the swept part `start` is at the profile, otherwise `start` ends side one (beyond the profile) and `end` side two, as for extrusions; the same where part of a closed path is swept on over the path's start point. A sweep round a whole closed path has no caps. With the `parallel` orientation, where the path turns back through the profile's plane the copy there is a face of its own, `turn(<region>)` (`#k` when it turns back several times).

#### Sweep Taper Angle

A `taper_angle` along a path whose curves meet at corners (a turn of the tangent above 1e-4 rad) is built: each smooth run between corners is swept from a copy of the profile where it starts, offset by the taper so far, so the taper carries on round the corner as the path's length does; the copy turns with the path at the corner (the least turn, about the axis square to both tangents), and the corner is mitred as a sweep without a taper (the corner's section run on along each tangent to the plane halving the corner). The runs' walls are named after the profile's edges (`side(…)`, split where the runs meet, `#k`), the caps `start` and `end`; the faces where the runs meet carry no names. With the profile inside the path a taper is swept each way from it and the two fused (as an end scale), so the crease at the profile stays sharp.

Refused in words naming the Taper Angle:

- with `orientation` `parallel`: `a Taper Angle is not taken with the Parallel orientation, which keeps the profile's direction along the path: set Orientation to Perpendicular or the Taper Angle to 0`;
- a narrowing taper that closes the profile (or a part of it) before the end: `the narrowing Taper Angle closes the profile, or a part of it, N mm along the path from it, before the end of the sweep; make the Taper Angle closer to zero or the path shorter`, N where the profile's offset first fails (a circle of radius r: r / tan|taper|); a widening one that closes a hole or a notch: `the widening Taper Angle closes a hole or a notch of the profile N mm …`; without N where it cannot be told;
- a corner where the path turns back on itself, and runs that cannot be joined (`the Taper Angle could not be carried round the corners of the path: …`);
- round a whole closed path (as every varied sweep).

The texts are listed in `KernelError` for the translations.

#### A fixed binormal

`"binormal": [x, y, z]` (any length but zero: `the binormal must be a direction of some length, got …`; left out by default) keeps a perpendicular sweep's profile at its angles to that direction instead of to the path: its frame along the path is the tangent, `binormal × tangent` and the binormal made square to the tangent. With the binormal up, a profile whose x is level where the sweep starts stays level and square to the path all along a sloped path (the `.rvt` import's sloped elliptical rail pieces), where without it the profile keeps its angle to a planar path's plane. Refused with the `parallel` orientation (`a fixed binormal needs the perpendicular orientation`), a guide rail or guide surfaces (`a fixed binormal is not taken with a guide rail or guide surfaces`), a twist or a taper (`a fixed binormal is not taken with a twist or a taper`) and an end scale. It fails where the path runs along the binormal or turns at a corner (`unsupported: a fixed binormal along a path with corners`: the frames either side of a corner do not meet in a mitre). The geometry sweeps the profile with the path's curves on the surfaces they sweep along the binormal, whose normals give the frames.

#### A Frenet or auxiliary frame

`"frame"` (left out by default) sets how a perpendicular sweep's profile turns along the path instead of keeping its angle to it:

- `{"type": "frenet"}`: the path's Frenet frame (its tangent, its principal normal towards the centre of its curvature, their binormal); the profile turns with the path's curvature. Along a planar path it is the default frame, except where the path's bend changes side.
- `{"type": "auxiliary", "curve": <path>, "curvilinear": false}`: the frame's normal points from the path to a curve beside it (an auxiliary spine, a [path](../topics/references-to-geometry.md#paths)), so the profile turns about the path as that direction does; the curve's point is where it crosses the plane square to the path there, or with `curvilinear` the point at the same fraction of its length as the path's (the frame's normal then the direction to it, its tangent square to that normal). The curve runs the way the path runs (`flip` reverses both) and must stay apart from the path. Unlike a guide rail it never sizes the profile.
- `{"type": "constant_binormal", "binormal": [x, y, z]}` (any length but zero): the frame keeps that binormal exactly, its normal `binormal × tangent` and its tangent the path's made square to the binormal, so the profile turns only about the binormal. Unlike the fixed `binormal` (which keeps the path's tangent and makes the binormal square to it), the profile leans with the path where the path leaves the plane square to the binormal; where the path runs at right angles to it the two agree.

One frame at a time (`a sweep follows the Frenet frame, an auxiliary curve or a constant binormal, not both`). A frame is refused with the `parallel` orientation (`a sweep's frame needs the perpendicular orientation`), a guide rail, guide surfaces, a fixed binormal or curves (`a sweep's frame is not taken with a guide rail, guide surfaces, a fixed binormal or curves`), and a twist, a taper or an end scale (`a sweep's frame is not taken with a twist, a taper or an end scale`). The FreeCAD import's pipes in the Frenet, Auxiliary and Binormal modes are sweeps with these frames (the Binormal mode's binormal turned by the pipe's own placement, in which FreeCAD sweeps it).

#### Frames along paths that run straight at a point

A perpendicular sweep (no twist, taper, end scale, guide rail, guide surface or frame of its own) and a [pipe](../topics/feature-definitions.md#pipe), along an open, smooth path in no plane one of whose curves (not a line or a circle) runs straight at a point while it bends elsewhere, sweep the profile along the frames carried along the swept part without twisting about it: the frames a varied sweep (an `end_scale` other than 1) follows. Such a path is a Blend Curve with a Curvature end, or one that joins a line (it starts or ends straight; one Bézier span of degree 5, its first or last three poles in line), or a spline whose second derivative vanishes at a point: its Frenet frame is not defined there. The profile keeps its exact size and stays square to the path; its sides and caps are named as usual. A surface sweep (`"surface": true`, with `curves`) follows the same frames along such a path. Other paths keep their frames: in one plane its normal as a constant binormal, a lone helix its axis, any other path in no plane the corrected Frenet frame; a whole closed path, a path with corners and the frames a sweep asks for (`frenet`, `auxiliary`, `constant_binormal`, `binormal`) keep theirs. A sweep that cannot be built along such a path fails in words.

#### A body face as the profile

`"profile_face": {"body": "F2.b0", "face": "F2:end(r{…})"}` instead of `profiles` sweeps a planar face of a body (as an extrusion's and a revolution's `profile_face`): its bounded area with its holes, found by its topological name on every recompute, its plane the profile's; the body is left as it is. Faces: `side(<edge>)` by the edges' names in the body (an edge without a name by its index among the face's edges), the caps `start(<face>)` and `end(<face>)` keyed by the stored reference. Perpendicular or parallel, with a frame or a fixed binormal. Refused with `profiles`, `curves` or `surface` (`a sweep of a body face takes no sketch profiles, curves or surface`), guide rails or guide surfaces (`a sweep of a body face is not taken with guide rails or guide surfaces`), and a twist, a taper or an end scale (`a sweep of a body face is not taken with a twist, a taper or an end scale`). A face that is gone, not planar or of a mesh body fails the sweep. The Sweep command does not open such a sweep (its profiles are a sketch's); the FreeCAD import's pipes of a face are these.

#### Points as a sweep's profiles

A `sweep` takes points as profiles beside its profile, so that it ends in a sharp tip at each:

```json
{"type": "sweep", "profiles": [{"sketch": "F2", "region": "r{c1}"}],
 "path": {"sketch": "F1", "curves": ["c1"]},
 "profile_points": [{"sketch": "F1", "point": "p2"}, {"sketch": "F1", "point": "p3"}],
 "operation": "new_body"}
```

| Field | Value |
|---|---|
| `profile_points` | points (a sketch point `{"sketch", "point"}`, a vertex `{"body", "vertex"}`, a construction point `{"datum"}`, the origin or a fixed point `{"point": [x, y, z]}`), each within 0.01 mm of an end of the open path, at most one at each end; left out: none |

The rules, in words when broken:

- A point lies at an end of the path as the sweep runs it (after `flip`), within 0.01 mm: else `a point can only be a profile at an end of the path` (also on a closed path, which has no ends). Two points at one end: `only one point can be a profile at each end of the path`; the same point twice: `a point is selected twice as a profile`; more than two: `a sweep takes at most two points as profiles, one at each end of the path`.
- Beside a profile that is not a point (`profiles`, `profile_curves` or `profile_face`): else `a point can only be a profile beside a profile that is not a point`. The profile has no holes (`a sweep to a point takes a profile without holes`; one area: the geometry refuses several apart, `a sweep to a point takes one profile without holes`). A point at the end of the path where the profile lies leaves nothing to narrow: `a point can only be a profile at the end of the path away from the profile`.
- A solid sweep: not `surface`, `curves` or `fixed_curves` (`a surface sweep takes no points as profiles`); no guide rail or guide surfaces (`a sweep to a point takes no guide rail or guide surfaces`); a taper other than 0 or an end scale other than 1 is refused (`a sweep to a point takes no taper or end scale: the point sizes the profile`).

What it builds: the whole path on a point's side of the profile, that side's fraction of `extent` not used (`fraction` for a point at the end, `fraction2` at the start); the other side as `extent` says. Each side of the profile is swept on its own and the sides are fused into one solid. With a `twist_angle` (the perpendicular orientation, no frame or fixed binormal) the profile's copies along the side are turned and shrunk in proportion to the length run and lofted to the point. A side without a point is swept as the sweep's own. Faces: `side(<segment>)` from the profile's segments; no cap at a tip; the other caps as a sweep's: with the profile inside the swept part `start` ends side one (beyond the profile) and `end` side two, with the profile at an end of the path `start` is at the profile. The preview's `sweep_path` has `start_tip` and `end_tip`. A Loft through a point, a profile and a point along a centre line (the path's start point, the profile, the path's end point, the path as the centre line) builds one solid with a tip at each point.

#### A profile that passes through itself

A perpendicular sweep of sketch profiles without a twist, a taper, an end scale, guide rails, guide surfaces or a frame of its own (the default, and a constant binormal) whose profile passes through itself along the path (it reaches past the centre of a circular arc of the path, a straight piece is too short for the mitres at its ends, or the path comes back near itself and the sweep's faces cross) is built in pieces fused into one solid, as a pipe is ([Pipes that pass through themselves](../topics/feature-definitions.md#pipes-that-pass-through-themselves)): the profile's reach is that of its farthest point from the path, and its own extent in each direction decides the arcs and the mitres. The sweep then shows the information `the swept profile passes through itself along the path; it was built in pieces joined into one solid` as a note. A circle about a path in one plane along a tight bend of an ellipse or a spline, and about a path in no plane along a tight bend of a helix between straight legs, is built from its tube as a pipe is. Where it is not built in pieces (a tight bend of another curve, or of such a curve under another profile; a path in no plane with other curves than lines and arcs, for a profile that is not a circle about the path) it is swept in one piece; where that fails, it is refused with `the sweep passes through itself along its path and could not be built in pieces there`, or `the sweep's path turns right back at a corner, where no mitered corner can be built`.

#### A sweep's profile around a near pass

Where a path piece made from a 3D Equation Curve comes closer to itself than the solid around it is wide, a solid sweep of sketch regions with the `perpendicular` orientation is refused in words before the geometry kernel is asked, as a pipe is ([A pipe's near pass](../topics/feature-definitions.md#a-pipes-near-pass)), when every copy of its profile holds a circle about the path, square to it. The profile's width around the path is the diameter of the largest circle about the point where the path crosses the profile's plane (the crossing the sweep starts at) inside the region it lies in (its lines, circles and arcs exactly, ellipses in short chords), times the cosine of the angle between the path and the plane's normal there (the section square to the path is that much narrower). Twist, guide surfaces, a frame or a fixed binormal only turn the profile about the path and keep the circle; a widening taper or an end scale of 1 or more only widen it. Words: `the path comes within 1 mm of itself, closer than the profile's 1.999 mm width around the path, so the sweep would pass through itself there; keep the parts of the curve further apart or make the profile narrower around the path`; the places are the two nearest points, the agents' detail names the curve and the points. A `partial` extent counts only the swept part, from the crossing `fraction` of the rest of the path on and `fraction2` back (on a closed path of the whole length), with `flip` the path run the other way.

Not checked: a sweep whose path does not cross the profile's plane inside a profile (the solid is not around the path), a profile with a spline edge (its width is not measured), the `parallel` orientation (the profile keeps its direction, not a circle square to the path), a guide rail (it sizes the profile), a narrowing taper or an end scale below 1, a body face as the profile, a surface sweep. A [loft](../topics/feature-definitions.md#loft) is not checked: a rail lies on the loft's outside, not inside it, and between the sections along a centre line the loft's own sections are blends whose width about the line is not known before the geometry kernel builds them; its self-crossing rail or centre line is refused.

The panels: app/COMMANDS.md.

#### Guided sweeps along a helix

A sweep with `guide_surfaces` whose path is a helix (its points within 1e-4 mm of one) and whose guide surfaces turn with it (screw surfaces about the helix's axis, as a thread's flank: their normal along the path stays within 1e-3 rad of the frame the screw motion carries along) is the profile moved by the screw motion: every frame the motion carries along moves the profile alike. Where such a sweep passes over itself (a profile taller than the pitch) it is built as the helix feature's overlapping turns are: in pieces of at most a third of a turn along the exact helix, each from the profile moved by the motion to the piece's start, with the axis as the fixed binormal. The sides that straight edges along the axis sweep are made exact cylinders, the same surface in every turn they overlap, and the pieces are fused with a fuzzy value of 1e-5 mm (the caps at the ends have their edges on the cylinders the next turn's sides lie on). The faces of one surface stay apart, so that the turns' sides on one cylinder do not become one face winding round the axis several times. The result is the union of the turns exactly. A guided sweep that does not pass over itself, or whose guide surfaces do not turn with the helix, is swept along the path with the guide surfaces' normal.

Where the path crosses the profile's plane at several places (a helix passing a thread's profile on either side of it, equally near), the profile lies at the crossing nearest to its regions themselves, and of crossings equally near at the first along the path (see `profiles` above).

#### Surface sweeps

`"surface": true` makes walls without caps, new surface bodies: the operation is `new_body` or `new_component` (`a surface sweep is a new body or a new component`), without participants. The rules shared with the surface extrusions, revolutions and lofts: [Surface modelling](../topics/surface-modelling.md).

```json
{"type": "sweep", "surface": true, "operation": "new_body",
 "curves": {"sketch": "F5", "curves": ["c1"]}, "path": {"sketch": "F6", "curves": ["c1"]}}
```

- `profiles`: the walls the regions' boundaries sweep, the solid sweep's faces without its caps, so every option of the solid sweep applies (partial paths, guide rails and surfaces) and the walls keep its names, `<feature>:side(<segment>)`.
- `curves`: sketch curves (of the profiles' sketch; `chain` adds the curves joined to them) in chains of curves that meet end to end, open or closed; each curve's wall is `<feature>:side(<curve>)` (`#k` pieces along the curves of the path). With both, the profiles' walls are the first new body (`<feature>.b0`), the curves' walls the second.
- `profile_curves` with `surface` sweep their loops and open chains, as `curves`, with the same refusals.
- A surface sweep of curves follows the frames of [Frames along paths that run straight at a point](../topics/feature-definitions.md#frames-along-paths-that-run-straight-at-a-point).
- A 3D sketch's curves are swept in its sketch plane; a conversion of the path's sketch into a 3D sketch refuses a surface sweep's curves, which grow from their sketch's plane.

#### Fixed curves of a surface sweep

`"fixed_curves": [...]` (the curves of a path's [`fixed_curves`](../topics/references-to-geometry.md#paths)) with `"surface": true` sweeps curves that no sketch can hold, lying in no plane, into walls without caps, as a surface sweep's `curves`: their chains (open or closed) along the path, faces `side(fixed<n>)` by the curves' places in the list. The sweep starts where the path meets the plane through the first curve's start square to the path at its start. Refused with `profiles`, `curves` or `profile_face` (`fixed curves are a surface sweep's alone: no profiles, sketch curves or body …`), a solid sweep, a join or cut, a twist, a taper, guide rails, guide surfaces or a frame (`a surface sweep of fixed curves takes no twist, taper, guide rail, guide …`). The FreeCAD import's Part sweeps of a section in no plane are these.
