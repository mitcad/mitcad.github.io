# `wing`

A solid wing: one straight panel from a root and a tip airfoil, or several panels, with a wingtip and both halves when…

A feature definition of type `wing` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Wing: a solid panel from two airfoils](../topics/wing-a-solid-panel-from-two-airfoils.md).

## Fields

The section below describes its fields.

## Example

```json
{"type": "wing", "at": {"face": "xz", "flip": true}, "span": "Span = 800 mm",
 "root_chord": "RootChord = 300 mm", "tip_chord": "RootChord * 0.6",
 "sweep_angle": "12 deg", "dihedral_angle": "5 deg",
 "incidence_angle": "2 deg", "twist_angle": "-3 deg", "twist_axis_ratio": "25 %",
 "root_profile": {"type": "naca_four_digit", "camber_ratio": "2 %",
                  "camber_position_ratio": "40 %", "thickness_ratio": "Thick = 12 %"},
 "operation": "new_body"}
{"type": "wing", "plane": "xy", "span": -400, "root_chord": 200, "tip_chord": 100,
 "root_profile": {"type": "naca_four_digit", "camber_ratio": 0.02,
                  "camber_position_ratio": 0.4, "thickness_ratio": 0.15},
 "tip_profile": {"type": "naca_four_digit", "camber_ratio": 0,
                 "camber_position_ratio": 0, "thickness_ratio": 0.09},
 "trailing_edge": {"type": "custom", "thickness": 1}, "operation": "new_body"}
```

## In the reference

A solid wing: one straight panel from a root and a tip airfoil, or [several panels](../topics/wing-a-solid-panel-from-two-airfoils.md#a-wing-of-several-sections), with a [wingtip](../topics/wing-a-solid-panel-from-two-airfoils.md#wingtips) and [both halves](../topics/wing-a-solid-panel-from-two-airfoils.md#both-halves-and-separate-bodies) when asked. No sketch, no plane and no loft is made for it. The profiles are [the airfoils' own definition](../topics/airfoils-in-a-sketch.md#an-airfoils-profile-values), each a generated one or [a file's](../topics/airfoils-in-a-sketch.md#an-airfoil-from-a-file).

```json
{"type": "wing", "at": {"face": "xz", "flip": true}, "span": "Span = 800 mm",
 "root_chord": "RootChord = 300 mm", "tip_chord": "RootChord * 0.6",
 "sweep_angle": "12 deg", "dihedral_angle": "5 deg",
 "incidence_angle": "2 deg", "twist_angle": "-3 deg", "twist_axis_ratio": "25 %",
 "root_profile": {"type": "naca_four_digit", "camber_ratio": "2 %",
                  "camber_position_ratio": "40 %", "thickness_ratio": "Thick = 12 %"},
 "operation": "new_body"}
{"type": "wing", "plane": "xy", "span": -400, "root_chord": 200, "tip_chord": 100,
 "root_profile": {"type": "naca_four_digit", "camber_ratio": 0.02,
                  "camber_position_ratio": 0.4, "thickness_ratio": 0.15},
 "tip_profile": {"type": "naca_four_digit", "camber_ratio": 0,
                 "camber_position_ratio": 0, "thickness_ratio": 0.09},
 "trailing_edge": {"type": "custom", "thickness": 1}, "operation": "new_body"}
```

| Field | Unit | Meaning |
|---|---|---|
| `plane`, `center`, `at`, `links` |  | where the **root's quarter chord** lies, as a [cylinder's](../topics/feature-definitions.md#box-cylinder-cone-sphere-torus) base center; `center` is `[0, 0]` when left out |
| `span` | length | from the root to the tip along the plane's normal; negative: against it. Not zero. Required, unless the wing has `sections` |
| `root_chord` | length | the root's chord, above 0 |
| `tip_chord` | length | the tip's chord, above 0; left out: the root's |
| `sweep_angle` | angle | of the quarter chord line; positive moves the tip towards the trailing edge. Less than 90° either way |
| `dihedral_angle` | angle | of the quarter chord line; positive raises the tip. Less than 90° either way |
| `incidence_angle` | angle | of the root's chord against the plane's x axis; positive raises the leading edge. Less than 90° either way |
| `twist_angle` | angle | the tip's incidence less the root's; negative (the leading edge down) is washout. With the incidence less than 90° either way |
| `twist_axis_ratio` | share of the chord | the point the incidence and the twist turn each chord about, 0 the leading edge, 1 the trailing edge; left out: 0.25, the quarter chord |
| `root_profile` |  | the root's airfoil |
| `tip_profile` |  | the tip's airfoil; left out: the root's, which it follows |
| `trailing_edge` |  | of the whole wing, but for a section with its own: `standard` (left out), `sharp`, or `custom` with `thickness`, the same along the span |
| `root_name` |  | what the root's station is called; left out: Root |
| `sections` |  | [the panels](../topics/wing-a-solid-panel-from-two-airfoils.md#a-wing-of-several-sections) of a wing with several, in place of `span`, `tip_chord`, `sweep_angle`, `dihedral_angle`, `twist_angle` and `tip_profile` |
| `wingtip` |  | [how it ends](../topics/wing-a-solid-panel-from-two-airfoils.md#wingtips); left out: flat |
| `symmetry` |  | `half` (left out), `mirrored` (the other side of the plane) or `both` |
| `bodies` |  | `joined` (left out), `halves` or `panels` ([separate bodies](../topics/wing-a-solid-panel-from-two-airfoils.md#both-halves-and-separate-bodies)) |
| `operation`, `participants` |  | as a cylinder's |

A profile is any of [the families](../topics/airfoils-in-a-sketch.md#an-airfoils-profile-values) (`naca_five_digit`, `naca_six_series` and so on), the root's and the tip's each its own: `airfoil_profile` turns a designation such as `63A210` into the inputs to send here, and changes the family of a stored profile.

The angles left out are 0. Every number is a value (a number, an expression or a parameter) and becomes a dimension of the feature; slots are the fields' names, the profiles' `root_profile.thickness_ratio`, `tip_profile.camber_ratio` and so on, and `trailing_edge.thickness`. A `_ratio` also takes a [percentage](../topics/ratios-in-percent.md). The `feature` query gives the definition back with the parameters' names.

### The wing's axes and signs

Seen in the plane, along its normal (drawn in the user guide, Wing):

- **x** runs along the root's chord, from the leading to the trailing edge;
- **y** is up, from the lower to the upper surface;
- the **span** is along the normal. A negative span gives the other hand: the same panel mirrored in the root's plane, with sweep, dihedral, incidence and twist as before.

The XZ plane's y axis is −Z and its normal +Y ([References to geometry](../topics/references-to-geometry.md)), which puts the upper surface down. `"at": {"face": "xz", "flip": true}` turns it round: x aft, the upper surface towards +Z, a positive span towards −Y and a negative one towards +Y.

At the share `s` of the span, 0 at the root and 1 at the tip, with `b` the span, `Λ` the sweep and `Γ` the dihedral:

| Of the section | Value |
|---|---|
| its plane | parallel to the root's, `s · b` along the normal |
| its quarter chord, before the incidence | `x = s · abs(b) · tan Λ`, `y = s · abs(b) · tan Γ` |
| its chord | from the root's to the tip's, evenly (along an ellipse: [Chord distribution](../topics/wing-a-solid-panel-from-two-airfoils.md#chord-distribution-of-a-panel)) |
| its incidence | the root's + `s` · twist, about the twist axis |
| its shape | between the root's and the tip's section, each at its own size |

- **The span is the projected one**: it does not change with the sweep or the dihedral, and the sections stay parallel to the root's plane, so two panels meet at one root. The length along a panel's quarter chord is `b · √(1 + tan² Λ + tan² Γ)`.
- **Sweep is the quarter chord's**, not the leading edge's.
- With another twist axis than the quarter chord the incidence moves the quarter chord off its line: the line above is the chords' at incidence 0.

The example's tip: chord 180 mm, quarter chord at x = 800 · tan 12° = 170.05 mm and y = 800 · tan 5° = 69.99 mm, incidence 2° − 3° = −1°.

### A wing of several sections

`sections` lists the panels from the root outwards. Each section is a panel and the station at the panel's outer end; its inner end is the section before it, or the root. Neighbors share their station, so no gap is left between panels of different dihedral, and a plane or a hole that refers to one panel's face stays there while the others change.

```json
{"type": "wing", "at": {"face": "xz", "flip": true}, "root_chord": "RootChord = 300 mm",
 "incidence_angle": "2 deg",
 "root_profile": {"type": "naca_four_digit", "camber_ratio": "2 %",
                  "camber_position_ratio": "40 %", "thickness_ratio": "12 %"},
 "sections": [
   {"id": "p1", "name": "Inner", "span": "400 mm", "chord": "RootChord"},
   {"id": "p2", "name": "Middle", "span": "350 mm", "sweep_angle": "6 deg",
    "sweep_reference_ratio": "0 %", "dihedral_angle": "4 deg", "chord": "220 mm",
    "twist_angle": "-1 deg"},
   {"id": "p3", "name": "Outer", "station_name": "Tip", "span": "250 mm",
    "sweep_angle": "15 deg", "dihedral_angle": "8 deg", "chord": "120 mm",
    "incidence_angle": "-1 deg",
    "profile": {"type": "naca_four_digit", "camber_ratio": 0,
                "camber_position_ratio": 0, "thickness_ratio": "9 %"}}],
 "wingtip": {"type": "rounded"}, "symmetry": "both", "operation": "new_body"}
```

| Field of a section | Unit | Meaning |
|---|---|---|
| `id` |  | `p1` to `p499`, each once. It names the section's parameters, faces and bodies and stays with it wherever it is in the list |
| `name`, `station_name` |  | the panel's and the station's names; left out: Panel 2 and Station 2 after the id |
| `span` | length | the panel's own, along the plane's normal. All spans have the same sign |
| `sweep_angle` | angle | of the line through the chords' points at `sweep_reference_ratio`; left out: 0. Less than 90° either way |
| `sweep_reference_ratio` | share of the chord | 0 the leading edge, 1 the trailing edge; left out: 0.25 |
| `dihedral_angle` | angle | of the quarter chord line of this panel; left out: 0. Less than 90° either way |
| `chord` | length | the station's; left out: that of the station before |
| `incidence_angle` | angle | the station's own incidence, against the plane's x axis |
| `twist_angle` | angle | or its incidence less that of the station before. A section has one of the two; with neither it has the incidence of the station before |
| `twist_axis_ratio` | share of the chord | as the wing's, for this station; left out: the wing's |
| `profile` |  | `previous` (left out: that of the station before), `root`, or an airfoil of its own |
| `trailing_edge` |  | as the wing's, for this station; left out: the wing's |
| `chord_distribution` |  | how the panel's chord goes from its inner end to its outer end: `{"type": "linear"}` (left out) or `{"type": "elliptical"}`, [below](../topics/wing-a-solid-panel-from-two-airfoils.md#chord-distribution-of-a-panel) |
| `transition` |  | how the panel goes over into the next one outwards: `break` (left out, an edge), `tangent` or `smooth`, [below](../topics/wing-a-solid-panel-from-two-airfoils.md#transitions) |

The slots of `p1` are those of a single panel (`span`, `tip_chord`, `sweep_angle`, `dihedral_angle`, `twist_angle`, `tip_profile.thickness_ratio`), so its parameters stay when the wing gets more sections. Every other value's slot is `sections[p2].chord`, `sections[p2].profile.thickness_ratio`, `sections[p1].incidence_angle`, `sections[p2].chord_distribution.start_ratio` and so on.

Along each panel the chord (unless its distribution is elliptical), the incidence and the twist axis change evenly and the shape goes from one section to the next, as the table of [the axes and signs](../topics/wing-a-solid-panel-from-two-airfoils.md#the-wings-axes-and-signs) says of a single panel.

**Editing the sections.** `edit_wing_sections` changes the list in one undo step and keeps the formulas, parameters and names of what it does not touch. Send a whole new list with `edit_feature` only to set values.

```json
{"cmd": "edit_wing_sections", "uid": "F1", "op": "split", "section": "p2", "at_ratio": "40 %"}
{"cmd": "edit_wing_sections", "uid": "F1", "op": "rename", "section": "p2", "name": "Aileron", "station_name": "Aileron End"}
{"cmd": "edit_wing_sections", "uid": "F1", "op": "copy_profile", "section": "p1", "from": "root"}
```

| `op` | Other fields | What it does |
|---|---|---|
| `add` |  | a section outside the last one, with its span, chord and angles; its profile follows the last one's, its chord distribution is linear |
| `insert` | `section` | a section before it: its panel is parted in the middle, the shape stays |
| `split` | `section`, `at_ratio` (left out: 50 %) | the panel in two at that share of its span from its inner end; the shape stays. `section` stays the outer part, the new section is the inner one |
| `remove` | `section` | takes it away; the sections outside it move in. The next one takes over the airfoil and the chord it followed |
| `duplicate` | `section` | a copy after it, with values of its own |
| `rename` | `section` (also `root`), `name`, `station_name` | the names; an empty one brings the automatic name back |
| `move` | `section`, `to` | its place in the order, 0 next to the root; every section keeps its airfoil and its chord |
| `copy_profile` | `section`, `from` (a section or `root`) | an airfoil of its own with the values of that station's |
| `reset_profile` | `section`, `profile` (`previous` or `root`) | follows that station's airfoil again |

A new section has the number after the highest one in the wing. A split station between two different airfoils gets the section that is there as a stored airfoil, as no designation names it. A span that is a formula stays one: `HalfSpan * 0.6` split at 25 % is `(HalfSpan * 0.6) * 0.25` and `(HalfSpan * 0.6) * 0.75`. What else in the wing uses the divided span or twist by its parameter keeps its value and its link: `Span / 4` becomes `(Span / 0.75) / 4`. The parts of a panel with an elliptical chord distribution get the `start_ratio` and the `end_ratio` of their parts of it, formulas where the panel had formulas. A split is refused while something outside the wing uses that parameter. A wing with a single panel gets `sections` with its first edit, its panel being `p1`.

The answer has `section`, the one to go on with (the new one of `add`, `insert`, `split` and `duplicate`, the neighbor of a removed one, else the one edited), and `parameters`, `user_parameters`, `notes` and `warnings` as `edit_feature` has them. An edit that the wing cannot have (the last section removed, a split at 0 %, a field the edit does not take) is refused in words, and the design stays as it was.

| Query | Fields | Answer |
|---|---|---|
| `wing_sections` | `def` (a definition not made yet, with its expressions) or `uid`, and the fields of `edit_wing_sections` | `def`, the definition after the edit, and `section`. What did not change is as it was given. With both, `uid` is the wing that `def` edits. Nothing changes in the design |
| `wing_info` | `uid` or `def`, or both as above | the numbers and lines below; for values that make no wing only `error`, a sentence, with `error_detail` and `places` where there are some |

```json
{"query": "wing_sections", "op": "split", "section": "p1", "at_ratio": "50 %",
 "def": {"type": "wing", "plane": "xy", "span": "Span = 800 mm", "root_chord": "300 mm",
         "root_profile": {"type": "naca_four_digit", "camber_ratio": 0,
                          "camber_position_ratio": 0, "thickness_ratio": "12 %"},
         "operation": "new_body"}}
{"query": "wing_info", "uid": "F1"}
```

`wing_info` answers in mm, mm² and radians:

- `half_span` (the panels' spans together), `half_span_with_tip`, `wingspan` (from one end to the other with the wingtips; of a single half the same as `half_span_with_tip`) and `planform_area` (each panel's mean chord, along its chord distribution, times its span, of every half there is, without the wingtips);
- `stations`, the root's first: `id` (`root` or the section's), `name`, `at` (its distance from the root's plane), `point` (its quarter chord before the incidence), `chord`, `incidence_angle`, `twist_angle` (against the station before; null at the root), `profile` (the airfoil's designation or its file's name; null when it has none) and `outline`;
- `panels`: `id`, `name`, `start` and `end` (distances from the root's plane), `chord_distribution` (`linear` or `elliptical`), `outline` (a closed line round the panel: its inner section, trailing edge, outer section and leading edge) and `station` (the closed outline of its outer section);
- `mirrored_panels` with both halves: the same of the mirrored one;
- `tip_alignment` with an aligned wingtip: `chord_ratio` (the point of the chord), `line` (that point's line through the last panel and on to the tip's end, without the tip's own `offset`, `height` and `sweep_angle`) and `end_point` (where the tip has that point with them); of a wing with both halves the first one's;
- `developed_half_span` and `developed_wingspan`: the same along the wing as seen from the front, its dihedral and a winglet's length with it;
- `transition` of each of the `panels`: `break`, `tangent` or `smooth`;
- `winglet`, and `mirrored_winglet` with both halves: `developed_length`, `junction_length` (the bend's), `projected_span` and `projected_height` (the tip's quarter chord from the last station, negative below it) and `stations`: where it starts, where its bend ends and its tip, each with `along`, `point`, `x_axis`, `y_axis`, `normal`, `chord`, `incidence_angle` and `outline`.

A guided wingtip whose curves are not found, or make no tip, has an `error`.

The points are in the component's coordinates, the wing's plane taken at the timeline's marker. When the plane cannot be found, `error` says so beside the numbers and the points are null.

A formula uses the span, the area, the aspect ratio and the mean aerodynamic chord through a [Measured Parameter](../topics/feature-definitions.md#a-wings-values) with `wing`: read-only, and for features after it only.

#### Transitions

```json
{"id": "p1", "span": "400 mm", "chord": "260 mm", "transition": "tangent"}
```

With `tangent` the next panel starts in this one's direction, which itself stays as it is; with `smooth` both bend, to one direction and one curvature. The stations keep their places, chords, incidences and profiles. On the last section it does nothing. A panel beside a transition has a linear chord distribution, and `insert` and `split` of a panel that bends are refused: set its transitions to `break` first.

### Chord distribution of a panel

With `{"type": "elliptical"}` the chord follows an ellipse between the same two end chords: it leaves the wider end evenly and narrows ever faster towards the narrower one. With `cA` and `cB` the chords of the inner and the outer end and `s` the share of the panel's span, a panel that narrows outwards has the chord `√((1 − s²) cA² + s² cB²)`; one that widens is the same seen from its outer end.

```json
{"id": "p2", "span": "500 mm", "chord": "80 mm", "chord_distribution": {"type": "elliptical"}}
{"id": "p3", "span": "250 mm", "chord": "40 mm",
 "chord_distribution": {"type": "elliptical", "start_ratio": "50 %", "end_ratio": "100 %"}}
```

`start_ratio` and `end_ratio` say which part of the ellipse the panel has: 0 % is its wide end and 100 % its narrow end. Both are given or neither, from 0 % to 100 % and different; left out, the panel has all of it. A split writes them, so that its two parts are the panel.

The end chords, the stations' places and the line at `sweep_reference_ratio` stay where they are; the leading and the trailing edge bend by their distance from that line. No end is closed to a point: that is a [wingtip's](../topics/wing-a-solid-panel-from-two-airfoils.md#wingtips). The solid, the ribs and the spars all follow the bent edges.

### Wingtips

`wingtip` goes on from the last station's whole outline. Its `extension` runs along the span and comes on top of the panels' spans. Every value may be left out.

```json
{"type": "wing", "plane": "xy", "span": 400, "root_chord": 200, "tip_chord": 120,
 "root_profile": {"type": "naca_four_digit", "camber_ratio": 0.02,
                  "camber_position_ratio": 0.4, "thickness_ratio": 0.12},
 "wingtip": {"type": "raked", "extension": "40 mm", "sweep_angle": "40 deg",
             "chord_ratio": "45 %", "separate_body": true},
 "operation": "new_body"}
```

| `type` | Shape | Values |
|---|---|---|
| `flat` | the plane end of the last panel |  |
| `beveled` | the last panel goes on to a plane end at an angle | `extension` (of its farthest point; left out: 10 % of the last chord), `rotation_angle` (positive: the upper edge is the longer; left out: 30°) |
| `rounded` | from the upper to the lower surface in a half ellipse | `extension` (where the section is thickest; left out: half that thickness) |
| `elliptical` | the section shrinks along an ellipse to a point | `extension` (left out: 25 % of the chord), `termination_ratio` (the point's place on the chord; left out: 50 %) or `alignment`, `offset` (moves it aft), `height` (moves it up) |
| `raked` | a swept panel to a smaller end | `extension` (left out: 25 % of the chord), `sweep_angle` (left out: 45°, with an `alignment` 0), `alignment`, `chord_ratio` (the end's chord over the station's; left out: 50 %), `height`, `rotation_angle` (the end's incidence less the station's), `leading_edge_radius`, `trailing_edge_radius` (the end's corners seen from above) |
| `pointed` | straight lines to a point | `extension` (left out: 50 % of the chord), `termination_ratio` or `alignment`, `offset`, `height`, as `elliptical` |
| `guided` | between two curves | `leading_guide`, `trailing_guide` (required: paths as a sweep's), `profile` |
| `winglet` | bent up or down | `height` (along it, with the bend; left out: the last chord), `cant_angle` (0 outwards, 90° up, negative down; left out: 90°), `sweep_angle` (left out: 30°), `toe_angle` (left out: 0), `chord` (left out: half the last one), `profile`, `twist_angle` (left out: 0), `junction_radius` (left out: 15 % of the last chord) |

`separate_body` (not of `flat`) makes the tip a body of its own. The slots are `wingtip.extension`, `wingtip.sweep_angle` and so on.

**`alignment`** keeps the tip's end on the line that a point of the chord has in the last panel, gone on past its last station as seen from above. The end is the point of an `elliptical` or a `pointed` tip, and the point at the same share of a `raked` one's end chord; `flat`, `beveled` and `rounded` tips have no such point and refuse it.

| `alignment` | The point of the chord |
|---|---|
| left out | the tip is placed as above |
| `{"type": "leading_edge"}` | 0 % |
| `{"type": "quarter_chord"}` | 25 % |
| `{"type": "mid_chord"}` | 50 % |
| `{"type": "trailing_edge"}` | 100 % |
| `{"type": "custom", "chord_ratio": "30 %"}` | its `chord_ratio`, 0 % to 100 % |

```json
{"type": "elliptical", "extension": "40 mm", "alignment": {"type": "quarter_chord"}}
{"type": "raked", "alignment": {"type": "custom", "chord_ratio": "TipLine = 30 %"}, "sweep_angle": "10 deg"}
```

It takes the place of `termination_ratio`: both together are refused. `offset` and `height` move the end from the line. A raked tip's `sweep_angle` is then measured from the line, positive aft, and is 0 when left out. The last station stays as it is, and the tip follows every change of the panel. The custom ratio's slot is `wingtip.alignment.chord_ratio`.

```json
{"type": "guided", "leading_guide": {"sketch": "F1", "curves": ["c1"]},
 "trailing_guide": {"sketch": "F2", "curves": ["c1"]}}
{"type": "winglet", "height": "90 mm", "cant_angle": "Cant = 80 deg", "chord": "60 mm",
 "junction_radius": "20 mm", "separate_body": true}
```

`profile`, the airfoil at the end of a `guided` tip or a `winglet`, is `previous` (left out), `root`, an airfoil or a closed sketch profile `{"sketch": "F3", "region": "r{c1}"}` in a plane parallel to the root. The guides start at the last station's leading edge and at the end of its chord, and end equally far out or in one point. Curves that make no wingtip fail the feature with the reason; numbers that make none are refused. Neither type takes an `alignment`.

### Both halves and separate bodies

`symmetry` `both` makes the half that the spans give and its mirror image in the root's plane. Joined they are one solid without a wall at the root; `mirrored` makes only the other half.

`bodies` `halves` (only with `both`) gives each half a body, `panels` each panel. These and a wingtip's `separate_body` need the operation `new_body` or `new_component`, as several bodies are not joined to or cut from others.

| Body |  |
|---|---|
| `<feature>.b0` | the joined wing, or the first half |
| `b500000` | the mirrored half |
| `b2`, `b500002` | the panel `p2` and its mirrored one |
| `b499000`, `b999000` | the separate wingtip and its mirrored one |

They are named after the feature and what they are (Wing1 Panel 2, Wing1 Wingtip (mirrored)) until renamed. When there are several, they are in a body folder with the wing's name, which follows a rename of the wing; a body you moved to another folder stays there.

### The wing's faces and accuracy

- **Faces**: `<feature>:upper`, `lower`, `trailing_edge` (none when it is sharp), `root` and `tip`, whatever the values are. What refers to them, a plane on the tip or a hole through the upper surface, follows every change of size, angle and profile. The leading edge is `E{<feature>:lower|<feature>:upper}`.
- **Faces of the other panels** have the section's id: `upper(p2)`, `lower(p2)`, `trailing_edge(p2)`; those of `p1` have none. The mirrored half of a wing with both adds `m`: `upper(m)`, `upper(p2,m)`, `tip(m)`. `tip` is the wing's flat end, whichever section it is at. A joined wing with both halves has no `root`.
- **Faces of a wingtip**: `wingtip_upper`, `wingtip_lower`, `wingtip_trailing_edge` and `tip` where it ends in a flat end; a rounded one's surface is `wingtip_side`. A separate panel's flat ends are `start(p2)` and `end(p2)`, a separate wingtip's inner one is `wingtip_base`.
- **Accuracy**: the surfaces are within 0.000 002 of the longer chord (0.0006 mm for 300 mm) of the profiles' fitted curves, which are within 0.000 002 of the chord of the exact airfoil. Without twist and with a linear chord the surfaces are ruled, straight along the span; else as many sections are made between the ends as that takes.
- **Checked**: the solid has exactly those faces and the panel's volume, or the feature fails.

Refused in words, and a parameter changed into one of these fails the feature with the same words: a span of 0 or under 0.02 mm, a chord of 0 or less, an angle beyond its limit, a twist axis off the chord, spans to both sides, a section with both an incidence and a twist, one of the ratios of an elliptical chord distribution without the other, an `alignment` beside a `termination_ratio` or on a wingtip without a point, `span` beside `sections`, separate bodies with a join or a cut, a profile or a trailing edge outside its ranges, a trailing edge that is not sharp and thinner than 0.000 002 of the wing's size (the diagonal of its box: 0.0018 mm for the panel above) or than 0.0002 mm (of a standard edge that is a 6A-series profile's, 0.0042 of its thickness: 0.076 mm on a 180 mm chord of 10 %), a panel twisted too far for its span (more than 64 sections), profiles so different that the surfaces cross between them, one station sharp while another is not (choose `sharp` or `custom`; a 6-series profile ends in a point by its definition), and a beveled wingtip whose end would cut into the last panel, as it does with the default values on a section thicker than about 17 % (use a longer extension or a smaller angle).
