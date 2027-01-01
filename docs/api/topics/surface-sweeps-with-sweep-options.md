# Surface sweeps with sweep options

A surface sweep of `curves` or of `profile_curves` takes `guide_rail`, `guide_rail2`, `profile_scaling`, `rail_point`, `guide_surfaces`, `twist_angle`, `taper_angle` and `end_scale` as a solid [Sweep](../topics/feature-definitions.md#sweep) does: the same laws, the same rules of what goes together and the same refusals. Round a whole closed path it takes a twist that closes, and none of the other variations ([Twists round a closed path](../topics/feature-definitions.md#twists-round-a-closed-path)).

```json
{"type": "sweep", "surface": true, "operation": "new_body",
 "curves": {"sketch": "F3", "curves": ["c1"]}, "path": {"sketch": "F1", "curves": ["c1"]},
 "guide_rail": {"sketch": "F2", "curves": ["c1"]}}
```

- Several chains of curves are placed as one profile is: one place on the path for all of them.
- A closed chain sweeps the walls that the solid sweep of the area inside it has, without the caps.
- An open chain is turned, moved and sized along the path as the solid sweep does its profile, on both sides of the curves when they lie inside the path.
- `taper_angle` of an open chain: the curves are offset square to themselves by `s tan(taper)` at the distance `s` along the path, a positive angle outwards. Outwards is away from the area between the chain and the straight line that joins its ends (a channel opens); a straight line leans away from the path.
- `taper_angle` of an open chain round a corner of the path: the taper carries on as the path's length does, as a [solid sweep's](../topics/feature-definitions.md#sweep-taper-angle), and the walls on both sides of the corner end in the plane that halves it. Outside the corner they are the solid sweep's walls, the corner's section run on to the plane. Inside it the walls before the corner meet the plane where they have leaned less, and the walls after it where they have leaned more: a flat step in the plane joins them, zero wide at the path and wider away from it (by about `2 u tan(turn / 2) tan(taper)` at the distance `u` inside the corner). A solid sweep, whose runs are fused, has its steps there where a run's end shows.
- Refused for an open chain, beside what a solid sweep refuses: the taper of a straight line that runs through the path (`the Taper Angle has no side to lean the open curves to: …`). Round corners it is refused as a solid sweep's: a path that turns back on itself, a taper that closes the curves, and runs that cannot be joined, as where a run between two corners is too short for the walls inside both.
- Faces are `<feature>:side(<curve>)`, `#k` where a curve's wall is in pieces (the runs of the path, the walls and steps at a corner, a taper on both sides of the curves).
- A `frame` is refused with curves; a [fixed binormal](../topics/feature-definitions.md#a-fixed-binormal) turns the curves as it does a solid sweep's profile, with none of these options. A sweep of [fixed curves](../topics/feature-definitions.md#fixed-curves-of-a-surface-sweep) takes the end scale alone of these options.

### A profile that reaches the center of a bend

A perpendicular sweep's profile, or a pipe's section, may end exactly on the axis of a circular arc of the path (within 1e-6 mm, as a Revolve's profile may touch its axis): with an edge along the axis, a corner or a point of a curve on it. Along that arc it is turned about the arc's axis, whole: an edge on the axis stays put and sweeps no face, a point on it is a tip. The solid is the one Revolve makes of the same profile about that axis by the arc's angle, joined with what is swept along the rest of the path. The profile does not pass through itself there, so nothing is noted, and a pipe has no tight-bend warning. A profile that ends short of the axis by more is swept as any other; one that reaches past it by more is [built in pieces](../topics/feature-definitions.md#a-profile-that-passes-through-itself).

Where a sweep or pipe is not built and its profile reaches the center of a bend of the path (to it or past it), the refusal says so with the numbers, its place the path in that bend:

- a sweep: `the sweep could not be built: the profile reaches 163.06 mm towards the center of a bend of the path with radius 32.61 mm, at a curve of Sketch6`. With a twist, a taper, an end scale, a guide rail or a point as a profile, the copies of the profile along the path are measured as they are turned and sized (above, a profile that grows five times);
- a pipe along its whole path: `the pipe could not be built: the path bends with radius 3 mm at a curve of Sketch1; the pipe needs at least 5 mm; make Section Size smaller than 6 mm`; along a part of it, as a sweep, with `its section reaches …, at a curve of Sketch1; make Section Size smaller`.

The `detail` for agents also has what failed, the curve's place among the curves of the swept path and more digits. A sweep or pipe that the geometry kernel does not build where no such cause is found keeps `the profile could not be swept along the path`; its places are then where the profile meets the path and where the path starts.

### A chained path that ends along the profile

A profile moved along a curve in its own plane sweeps no solid. A sweep's `path` with `"chain": true` therefore leaves out the curves Chain Selection added at an end of an open path that lie in the profile's plane and stay within the outer outline of one of its areas (on it and in its holes too): an arc that leaves a tube's end face at its rim, where a projected section of the face ends as well, is swept alone. The path is then the one the other curves make, in its direction too, and the preview's `sweep_path` tells the profile's place on it. The curve listed in `curves` always stays, and so does a run of curves that goes on past the profile (a leg of a path with the profile at its corner). It holds for every solid and surface sweep of regions, of curves that close and of a body face, with a guide rail and guide surfaces too; the design keeps the path as it was given.

A sweep's Join that touches no body says why where that is known, after `the sweep does not touch any participant body`:

- `: one end of the path runs in the profile's own plane, where the profile sweeps no solid; leave that curve out of the path`, or for curves Chain Selection added `… . Chain Selection also took the curves joined to the picked ones; turn it off to sweep along the picked curves alone` (the path's end is the place);
- `: the nearest one is 45 mm away from it`: how far the swept solid lies from the nearest body it could join.

A Join the geometry kernel does not build along a path that ends along the profile says `the sweep along this path could not be built: one end of the path runs in the profile's own plane, …`, with the kernel's own words in the `detail`.

### Varied sweeps that pass through themselves

A sweep with a twist, a taper, an end scale, guide rails or (with a twist) a point as a profile is lofted through copies of the profile. It passes through itself exactly where two of the copies meet, which the check of the finished solid does not tell (a body turned inside out is valid), so the copies are looked at before anything is lofted:

- in a bend of the path whose center a copy reaches past (by more than 1e-6 mm), at the copies or between them, no cut helps. The sweep is lofted in one piece and is kept or refused (below), with the profile as it is turned and sized there. A profile that only touches the center is lofted and says nothing. A profile that leans to the path folds sooner than it reaches the center;
- where a curve of the path comes back to itself, the loft is cut at a copy on the way, each piece lofted through the same copies, and the pieces are joined when they overlap. The material they share counts once, and the sweep notes `the swept profile passes through itself along the path; it was built in pieces joined into one solid`. Pieces that only come near each other are not used: the sweep in one piece stays. Curves of the path that bend differently are lofted apart and joined anyway;
- at a corner of the path too sharp for the profile (two copies next to each other meet) and where the pieces do not join, the sweep is lofted in one piece too, and is kept or refused.

A sweep that passes through itself in one piece is never given without a word. This holds for every sweep, also those of the sections below, and for the walls of open curves ([Surface sweeps of curves that fold](../topics/surface-sweeps-with-sweep-options.md#surface-sweeps-of-curves-that-fold)):

- where the kernel's check calls the solid valid and its volume is positive, it is kept, as saved designs hold such bodies, whose fold can be a sliver at an end cap. The feature warns `the sweep passes through itself: the profile reaches 21 mm towards the center of a bend of the path with radius 20 mm, at a curve of Sketch6`, or where no bend's center is reached `the sweep passes through itself along its path and could not be built in pieces there`. The warning's place is the path there;
- where the solid is not valid, is turned inside out or is not made, the sweep is refused with the same place: in the words of [A profile that reaches the center of a bend](../topics/surface-sweeps-with-sweep-options.md#a-profile-that-reaches-the-center-of-a-bend), or with the second sentence above.

A sweep narrowed to a point without a twist is kept or refused in the same way where the profile reaches past the center of a bend. Any sweep or pipe whose solid comes out turned inside out is refused.

A solid loft along a center line is kept or refused so too: [Folds of lofts along a center line](../topics/surface-sweeps-with-sweep-options.md#folds-of-lofts-along-a-center-line-and-of-sweeps-along-a-helix).

A design saved with such a sweep or loft opens with its body and the warning on the feature, or with the refusal there and the bodies before it as they were. A sweep whose copies stay clear of the bends' centers and of each other is built as before.

### Sweeps in a frame of their own that pass through themselves

Along guide surfaces, with the frame `frenet`, `auxiliary` or `binormal`, with a fixed `binormal`, and along a path in no plane with other curves than lines and arcs, the profile's copies are looked at as the kernel places them along the path. Where the profile reaches past the center of a bend of the path the sweep passes through itself, and it is

- built in pieces joined into one solid, with the note `the swept profile passes through itself along the path; it was built in pieces joined into one solid`, where the frame keeps the profile's angle to the plane of the path or the profile is a circle about the path: the same solid as without the frame, [built in the same way](../topics/feature-definitions.md#a-profile-that-passes-through-itself);
- built in one piece elsewhere, and where the pieces do not make one solid: it is kept with a warning where that is a sound solid and refused where it is not ([the words](../topics/surface-sweeps-with-sweep-options.md#varied-sweeps-that-pass-through-themselves)). A profile that leans to the path (as about a constant binormal that is not square to it, or along an auxiliary curve by the fraction of its length) can fold sooner than it reaches the center; the warning or the refusal is then `the sweep passes through itself along its path and could not be built in pieces there`.

A sweep with such a frame to a point as a profile is kept or refused likewise, its profile narrowed as it is there. A profile that stays clear of the bends' centers is swept as before. A design saved with such a sweep opens with its body and the warning, or with the refusal on the Sweep and the bodies before it as they were. A pipe is built and warns of the bend itself, as a Flex item does where its route bends too tightly.

### Folds of lofts along a center line and of sweeps along a helix

A solid loft along a center line (not parallel), without a frame or with the frame `frenet`, `auxiliary` or `constant_binormal`, whose section reaches past the center of a bend of the center line passes through itself, which the check of the finished solid does not always tell. It is looked for at the sections square to the center line and, on copies of the outline as the kernel blends and places them, between the sections, so also in a bend with the sections on the straight legs beside it.

- **Built, with a warning**, where the kernel's check takes the solid as valid and its volume is positive: `the loft passes through itself: a section reaches 25 mm towards the center of a bend of the path with radius 20 mm`, its place the center line there. Sections that lean can run backwards before they reach the center; the warning is then `the loft passes through itself along its center line`. The fold can be a sliver at an end cap, and saved designs are drawn on such lofts, so they open with the bodies they had.
- **Refused** where the solid is not made, is invalid or is turned inside out: `the loft could not be built: a section reaches 25 mm towards the center of a bend of the path with radius 20 mm`, or for sections that lean the words of the warning, with the same place. The kernel's check is what tells the two apart: it takes a circle that grows past the center round one arc as valid, and calls bars that cross each other beside a bend invalid.

Two circles start at the same place round the center line, wherever their sketches start them, and stay as wide between them as they are. Other outlines that start at places turned against each other round the center line narrow a little between them, as the kernel blends them; the reach told is that of the blended section. A loft whose sections stay clear of the centers is built as before, without a warning. Copies that lie in no plane (a blend of sections that lean differently) are not judged.

Along a path that is one helix the profile moves as a screw about the helix's axis. Where it runs backwards depends on how it lies:

- in a plane through the axis, from the axis on: one that reaches past the axis passes through itself, one that only touches it is swept;
- square to the path, from the center of the helix's bend on, farther than the axis (for a radius r and a rise of 2 pi c a turn at (r^2 + c^2) / r from the path): one that reaches past the axis and not that far is swept, without a word, one that reaches farther passes through itself;
- level, square to the axis, nowhere: a twisted column is swept however wide its profile is.

One that passes through itself is kept with a warning where it is a sound solid, and refused where it is not ([the words](../topics/surface-sweeps-with-sweep-options.md#varied-sweeps-that-pass-through-themselves)): with the reach and the radius past the center of the helix's bend, and as `the sweep passes through itself along its path and could not be built in pieces there` short of it.

A design saved with a sweep or a loft that is refused opens with the refusal on the feature; the bodies before it are as they were.

### Folds of a sweep whose profile leans to the path

A profile whose plane is not square to the path keeps its angle to it. In a bend it turns about the bend's axis, and its points go on through its plane only up to the foot of the perpendicular from that axis to the plane; past the foot they run backwards. A profile that leans in the plane of the bend reaches the foot before the center of the bend: leaning by an angle a round an arc of radius R, the foot lies R cos a along the profile, which is R cos^2 a towards the center. A sweep whose profile reaches past the foot (by more than 1e-6 mm) passes through itself, which the check of the finished solid does not tell. It is not built in pieces, as a square profile past the center is: at the ends of the bend the pieces would end in knife edges. In one piece it is kept with a warning where it is a sound solid, and refused where it is not, its place the path in the bend ([the words](../topics/surface-sweeps-with-sweep-options.md#varied-sweeps-that-pass-through-themselves)):

- short of the center `the sweep passes through itself along its path and could not be built in pieces there`, warning and refusal alike;
- past the center with the reach and the bend's radius.

This holds in the default frame along arcs and along any curve in one plane, and for a profile narrowed to a point; in the other frames the [profile's copies](../topics/surface-sweeps-with-sweep-options.md#sweeps-in-a-frame-of-their-own-that-pass-through-themselves) tell it. A profile that stays short of the foot is swept as before.

### Surface sweeps of curves that fold

A surface sweep of a closed chain of curves with a guide rail, guide surfaces, a twist, a taper or an end scale takes the walls of the solid sweep of the area the chain bounds. Where that solid passes through itself in one piece the feature has the same warning or refusal, with the path's curve named.

The walls of an open chain are looked at too, with a guide rail, a twist, a taper or an end scale, and with none of these options:

- where the curves reach past the center of a bend of the path, the surface is kept and the feature warns in the solid sweep's words (`the sweep passes through itself: the profile reaches 60 mm towards the center of a bend of the path with radius 35.6 mm, at a curve of Sketch2`). Where its walls are not a sound sheet it is refused in the words of [A profile that reaches the center of a bend](../topics/surface-sweeps-with-sweep-options.md#a-profile-that-reaches-the-center-of-a-bend): a straight line swept without a twist along such a bend;
- where walls swept with one of these options pass through each other away from the bends, as along a path that crosses itself, the feature warns `the sweep passes through itself along its path and could not be built in pieces there`. An open chain bounds no area, so its walls between the copies are compared, not the copies.

Not looked at: an open chain with guide surfaces, a fixed binormal or the parallel orientation, and one swept with no option along a lone helix.
