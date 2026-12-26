# `wing`

A straight wing panel, solid, from a root and a tip airfoil: no sketch, no plane and no loft is made for it.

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

A straight wing panel, solid, from a root and a tip airfoil: no sketch, no plane and no loft is made for it. The profiles are [the airfoils' own definition](../topics/airfoils-in-a-sketch.md#an-airfoils-profile-values), each a generated one or [a file's](../topics/airfoils-in-a-sketch.md#an-airfoil-from-a-file).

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
| `span` | length | from the root to the tip along the plane's normal; negative: against it. Not zero |
| `root_chord` | length | the root's chord, above 0 |
| `tip_chord` | length | the tip's chord, above 0; left out: the root's |
| `sweep_angle` | angle | of the quarter chord line; positive moves the tip towards the trailing edge. Less than 90° either way |
| `dihedral_angle` | angle | of the quarter chord line; positive raises the tip. Less than 90° either way |
| `incidence_angle` | angle | of the root's chord against the plane's x axis; positive raises the leading edge. Less than 90° either way |
| `twist_angle` | angle | the tip's incidence less the root's; negative (the leading edge down) is washout. With the incidence less than 90° either way |
| `twist_axis_ratio` | share of the chord | the point the incidence and the twist turn each chord about, 0 the leading edge, 1 the trailing edge; left out: 0.25, the quarter chord |
| `root_profile` |  | the root's airfoil |
| `tip_profile` |  | the tip's airfoil; left out: the root's, which it follows |
| `trailing_edge` |  | of the whole panel: `standard` (left out), `sharp`, or `custom` with `thickness`, the same along the span |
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
| its chord | from the root's to the tip's, evenly |
| its incidence | the root's + `s` · twist, about the twist axis |
| its shape | between the root's and the tip's section, each at its own size |

- **The span is the projected one**: it does not change with the sweep or the dihedral, and the sections stay parallel to the root's plane, so two panels meet at one root. The length along a panel's quarter chord is `b · √(1 + tan² Λ + tan² Γ)`.
- **Sweep is the quarter chord's**, not the leading edge's.
- With another twist axis than the quarter chord the incidence moves the quarter chord off its line: the line above is the chords' at incidence 0.

The example's tip: chord 180 mm, quarter chord at x = 800 · tan 12° = 170.05 mm and y = 800 · tan 5° = 69.99 mm, incidence 2° − 3° = −1°.

### The wing's faces and accuracy

- **Faces**: `<feature>:upper`, `lower`, `trailing_edge` (none when it is sharp), `root` and `tip`, whatever the values are. What refers to them, a plane on the tip or a hole through the upper surface, follows every change of size, angle and profile. The leading edge is `E{<feature>:lower|<feature>:upper}`.
- **Accuracy**: the surfaces are within 0.000 002 of the longer chord (0.0006 mm for 300 mm) of the profiles' fitted curves, which are within 0.000 002 of the chord of the exact airfoil. Without twist the surfaces are ruled, straight along the span; with it as many sections are made between the ends as that takes.
- **Checked**: the solid has exactly those faces and the panel's volume, or the feature fails.

Refused in words, and a parameter changed into one of these fails the feature with the same words: a span of 0 or under 0.02 mm, a chord of 0 or less, an angle beyond its limit, a twist axis off the chord, a profile or a trailing edge outside its ranges, a trailing edge that is not sharp and thinner than 0.000 002 of the wing's size (the diagonal of its box: 0.0018 mm for the panel above) or than 0.0002 mm (of a standard edge that is a 6A-series profile's, 0.0042 of its thickness: 0.076 mm on a 180 mm chord of 10 %), a panel twisted too far for its span (more than 64 sections), profiles so different that the surfaces cross between them, and one end sharp while the other is not (choose `sharp` or `custom`; a 6-series profile ends in a point by its definition).
