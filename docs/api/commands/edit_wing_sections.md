# `edit_wing_sections`

Edits the sections of a Wing, each a panel and the station at its outer end, keeping the formulas, parameters and names of what the edit does not touch. A wing with one panel in span and tip_chord becomes one with sections, its panel p1. add: a section outside the last; insert: one before `section`, at half its span; split: the panel in two at at_ratio, the shape kept (each part has its part of an elliptical chord distribution), `section` the outer part; remove; duplicate: a copy after it with values of its own; rename: name and station_name; move: to the place `to`; copy_profile: an own airfoil with the values of the station `from`; reset_profile: the airfoil of the previous station or the root again. An edit the wing cannot have is refused and changes nothing. One undo step.

A command of [Wing: a solid panel from two airfoils › A wing of several sections](../topics/wing-a-solid-panel-from-two-airfoils.md#a-wing-of-several-sections). Run as `{"cmd": "edit_wing_sections", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `op` | one of `add`, `insert`, `split`, `remove`, `duplicate`, `rename`, `move`, `copy_profile`, `reset_profile` |  |  | yes | The edit |
| `uid` | string |  |  | yes | The wing, by uid (F2) |
| `at_ratio` | number or string |  | `0.5` | no | split: where, as a share of the panel's span from its inner end: 0.25, "25 %" or an expression |
| `from` | string |  |  | no | copy_profile: the station whose airfoil is copied |
| `name` | string |  |  | no | rename: the panel's name; empty: the automatic one again |
| `profile` | one of `previous`, `root` |  |  | no | reset_profile: the station whose airfoil the section follows |
| `section` | string |  |  | no | The section by its id (p2); every edit but add needs it. The root only to rename its station |
| `station_name` | string |  |  | no | rename: the station's name; empty: the automatic one again |
| `to` | integer |  |  | no | move: the section's place in the order, 0 next to the root |

## Example

```json
{
  "cmd": "edit_wing_sections",
  "op": "add",
  "uid": "F1"
}
```

## Result

section (the one to go on with: the new one, the one edited, or the neighbor of one removed), parameters, and user_parameters, notes and warnings when there are any.

## Refusals and errors

- A split is refused while something outside the wing uses that parameter.
- An edit that the wing cannot have (the last section removed, a split at 0 %, a field the edit does not take) is refused in words, and the design stays as it was.
- A panel beside a transition has a linear chord distribution, and `insert` and `split` of a panel that bends are refused: set its transitions to `break` first.
- An edit the wing cannot have is refused and changes nothing.

## In the reference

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
