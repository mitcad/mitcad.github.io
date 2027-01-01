# `propeller`

A propeller of solid blades from one definition: a hub, an optional shaft bore, and equally spaced blades through sections at stations along the radius.

A feature definition of type `propeller` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Propeller: a hub and equal blades](../topics/propeller-a-hub-and-equal-blades.md).

## Fields

The section below describes its fields.

## Example

```json
{"type": "propeller", "plane": "xy", "diameter": "Diameter = 300 mm", "count": 3,
 "rotation": "clockwise", "hub_diameter": "40 mm", "hub_length": "32 mm",
 "bore_diameter": "8 mm",
 "profile": {"type": "naca_four_digit", "camber_ratio": "4 %",
             "camber_position_ratio": "40 %", "thickness_ratio": "12 %"},
 "stations": [
   {"id": "s1", "radius": "22 mm", "section": {"type": "circle", "diameter": "Shank = 14 mm"}},
   {"id": "s2", "radius": "30 mm", "section": {"type": "circle", "diameter": "Shank"}},
   {"id": "s3", "radius_ratio": "28 %", "section": {"type": "ellipse", "chord": "20 mm", "thickness": "11 mm"}},
   {"id": "s4", "name": "Middle", "radius_ratio": "50 %",
    "section": {"type": "airfoil", "chord": "MiddleChord = 34 mm"}},
   {"id": "s5", "radius_ratio": "90 %", "section": {"type": "airfoil", "chord": "18 mm"}}],
 "pitch": "Pitch = 150 mm", "twist_axis_ratio": "25 %",
 "tip": {"type": "elliptical", "length": "12 mm", "chord_reference_ratio": "50 %"},
 "operation": "new_body"}
{"type": "propeller", "plane": "xy", "start_angle": "90 deg", "rotation": "counterclockwise",
 "diameter": 250, "count": 2, "hub_diameter": 34, "hub_length": 24,
 "profile": {"type": "naca_four_digit", "camber_ratio": 0.04,
             "camber_position_ratio": 0.4, "thickness_ratio": 0.12},
 "stations": [
   {"radius": 20, "section": {"type": "circle", "diameter": 12}},
   {"radius": 34, "section": {"type": "ellipse", "chord": 16, "thickness": 9}, "blade_angle": "34 deg"},
   {"radius": 60, "blade_angle": "22 deg",
    "section": {"type": "airfoil", "chord": 26,
                "profile": {"type": "naca_four_digit", "camber_ratio": 0.02,
                            "camber_position_ratio": 0.4, "thickness_ratio": 0.18}}},
   {"radius": 110, "section": {"type": "airfoil", "chord": 16}, "blade_angle": "11 deg"}],
 "tip": {"type": "rounded", "length": 4}, "transition": {"length": 8, "growth_ratio": "120 %"},
 "output": "separate", "operation": "new_body"}
```

## In the reference

A propeller of solid blades from one definition: a hub, an optional shaft bore, and equally spaced blades through sections at stations along the radius. No sketch, no plane and no loft is made for it. The airfoils are [the shared definition](../topics/airfoils-in-a-sketch.md#an-airfoils-profile-values), each a generated one or [a file's](../topics/airfoils-in-a-sketch.md#an-airfoil-from-a-file).

```json
{"type": "propeller", "plane": "xy", "diameter": "Diameter = 300 mm", "count": 3,
 "rotation": "clockwise", "hub_diameter": "40 mm", "hub_length": "32 mm",
 "bore_diameter": "8 mm",
 "profile": {"type": "naca_four_digit", "camber_ratio": "4 %",
             "camber_position_ratio": "40 %", "thickness_ratio": "12 %"},
 "stations": [
   {"id": "s1", "radius": "22 mm", "section": {"type": "circle", "diameter": "Shank = 14 mm"}},
   {"id": "s2", "radius": "30 mm", "section": {"type": "circle", "diameter": "Shank"}},
   {"id": "s3", "radius_ratio": "28 %", "section": {"type": "ellipse", "chord": "20 mm", "thickness": "11 mm"}},
   {"id": "s4", "name": "Middle", "radius_ratio": "50 %",
    "section": {"type": "airfoil", "chord": "MiddleChord = 34 mm"}},
   {"id": "s5", "radius_ratio": "90 %", "section": {"type": "airfoil", "chord": "18 mm"}}],
 "pitch": "Pitch = 150 mm", "twist_axis_ratio": "25 %",
 "tip": {"type": "elliptical", "length": "12 mm", "chord_reference_ratio": "50 %"},
 "operation": "new_body"}
{"type": "propeller", "plane": "xy", "start_angle": "90 deg", "rotation": "counterclockwise",
 "diameter": 250, "count": 2, "hub_diameter": 34, "hub_length": 24,
 "profile": {"type": "naca_four_digit", "camber_ratio": 0.04,
             "camber_position_ratio": 0.4, "thickness_ratio": 0.12},
 "stations": [
   {"radius": 20, "section": {"type": "circle", "diameter": 12}},
   {"radius": 34, "section": {"type": "ellipse", "chord": 16, "thickness": 9}, "blade_angle": "34 deg"},
   {"radius": 60, "blade_angle": "22 deg",
    "section": {"type": "airfoil", "chord": 26,
                "profile": {"type": "naca_four_digit", "camber_ratio": 0.02,
                            "camber_position_ratio": 0.4, "thickness_ratio": 0.18}}},
   {"radius": 110, "section": {"type": "airfoil", "chord": 16}, "blade_angle": "11 deg"}],
 "tip": {"type": "rounded", "length": 4}, "transition": {"length": 8, "growth_ratio": "120 %"},
 "output": "separate", "operation": "new_body"}
```

| Field | Unit | Meaning |
|---|---|---|
| `plane`, `center`, `at`, `links` |  | where the **middle of the hub** lies, as a [cylinder's](../topics/feature-definitions.md#box-cylinder-cone-sphere-torus) base center. The plane is the plane of rotation, its normal the shaft's axis, which points the way the propeller **pulls** |
| `start_angle` | angle | the first blade from the plane's x axis, about the normal; left out: 0 |
| `rotation` |  | `clockwise` (left out) or `counterclockwise`, [seen from behind](../topics/propeller-a-hub-and-equal-blades.md#the-propellers-axes-and-signs) |
| `used_as` |  | `propeller` (left out) or `wind_turbine`, [turned by the wind](../topics/propeller-a-hub-and-equal-blades.md#a-wind-turbine-from-propeller) |
| `diameter` | length | the circle the blades sweep, **their tips included** |
| `count` | whole number | the blades, 1 to 60 |
| `hub_diameter`, `hub_length` | length | the hub, a cylinder, half its length on either side of the plane |
| `bore_diameter` | length | a round bore along the shaft, less than 0.98 of the hub's; left out: none |
| `profile` |  | the airfoil of every airfoil station without one of its own |
| `stations` |  | two to 40, from the hub outward; below |
| `pitch` | length | a constant geometric pitch, above 0; left out: the stations' `blade_angle` |
| `twist_axis_ratio` | share of the chord | the point of every airfoil on the blade's axis, about which the blade is twisted, 0 the leading edge, 1 the trailing edge; left out: 0.25 |
| `trailing_edge` |  | of every airfoil: `standard` (left out), `sharp`, or `custom` with `thickness`, the same at every station |
| `tip` |  | how the blade ends; left out: `flat` |
| `least_thickness` | length | the blade is nowhere thinner, its trailing edge and its tip included, but in its round nose (for a printed blade); left out: as thin as its sections |
| `transition` |  | the blade growing towards the hub: `length` from the hub's surface, `growth_ratio` 1 to 3 the size there |
| `blend_radius` | length | rounds the edges between the hub and the blades of one joined solid; with half the root's height along the shaft it must be less than half the hub's length |
| `output` |  | `joined` (left out), `separate` or `single_blade` |
| `operation`, `participants` |  | as a cylinder's; `separate` only makes new bodies |

A **station**:

| Field | Unit | Meaning |
|---|---|---|
| `id` |  | `s1`, `s2`, …: what the station's parameters are named after (`stations[s4].chord`). It stays through every edit; a station sent without one gets the next free number |
| `name` |  | what messages and the panel call it |
| `radius` or `radius_ratio` | length, or share of the outer radius | from the shaft's axis: one of the two. A share moves with the diameter, a radius stays |
| `section` |  | `circle` with `diameter`; `ellipse` with `chord` and `thickness`; `airfoil` with `chord` and optionally a `profile` of its own; `plate` with `chord`, `thickness` and optionally `camber_ratio` (left out: flat) at `camber_position_ratio` of the chord (left out: 0.5) |
| `blade_angle` | angle | without a `pitch`, of every station that is not a circle; less than 90° either way |
| `sweep` | length | how far the section lies behind the blade's straight axis in the plane of rotation, against the way the blade moves; negative: ahead. Left out: 0 |
| `lean` | length | how far it lies along the shaft, the way the propeller pulls; negative: the other way. Left out: 0 |

Circles come first, at the root, and the last station is an airfoil or a plate. The station with the longest chord may be anywhere, with narrower ones outside it. Every number is a value (a number, an expression or a parameter) and becomes a dimension of the feature, the count and the ratios too, which also take a [percentage](../topics/ratios-in-percent.md).

### The propeller's axes and signs

Drawn in the user guide, Propeller.

- **The way it pulls** is the plane's normal, for both rotations.
- **The rotation** is what one sees from behind, looking the way it pulls. Clockwise is by the right-hand rule about the normal: on the XY plane the blade along +X moves towards +Y. `counterclockwise` mirrors the blade, so that the propeller still pulls along the normal; it does not turn the same blade over.
- **The blade angle** lies between the section's chord and the plane of rotation. Positive has the leading edge ahead, on the side it pulls to.
- **Sections** are flat and square to the blade's axis, which goes from the shaft's axis through the middle of each round section and through each airfoil at `twist_axis_ratio`.

### A wind turbine from Propeller

`"used_as": "wind_turbine"` makes the rotor that the wind turns from the same values. The wind comes from where the plane's normal points to and blows against it, for both rotations; `rotation` is seen from behind, looking into the wind. A positive blade angle, and a `pitch`, turn the leading edge into the wind, as on every wind turbine: about 0 to 5° at the tip and 20 to 30° near the hub. Only the airfoils' and plates' camber is turned over, so that the blades bulge away from the wind; a profile is given as for a propeller, with its camber positive. The faces keep their names, `blade<n>_upper` on the normal's side, so what stands on them stays when the choice changes. A [wind turbine study](../topics/simulation-wind-turbine-performance.md) calculates it.

### The blade along the radius

| Of the section at the radius `r` | Value |
|---|---|
| its chord | the cubic through the stations' chords that rises and falls only where they do (Fritsch and Butland's slopes), so the longest one is a station's |
| its blade angle with a `pitch` P | `atan(P / (2 π r))` |
| its blade angle without one | the same kind of cubic through the stations' angles |
| its angle in a round shank | constant up to the last circle, then turning steadily more until the first station that is not round, where it follows the line above |
| its `sweep` and its `lean` | the same kind of cubic through the stations' values, 0 at a station without; inside the first and outside the last station straight on |
| its shape | from one station's section to the next one's by `3 t² − 2 t³` over the way `t` between them, on a chord of 1, leading edge to leading edge and trailing edge to trailing edge |

A circle and an ellipse have their upper and lower surfaces meet in the leading edge, as an airfoil does, and end in a small arc, 1 % of the way round, where the airfoils' trailing edge is not sharp. So the blade's surfaces need no matching from the root to the tip, and a shank between two equal circles stays a round cylinder. The round shank, out to the last of the circles and ellipses the stations begin with, has faces of its own, which run smoothly into the airfoils' ones.

**A plate** is as thick all along and between two stations of the same thickness, whatever their chords are; its nose is round and its trailing edge cut off square, so it takes no `sharp` trailing edge beside it. It is at most 40 % of its chord thick, and its `camber_ratio` goes up to 0.5.

**A least thickness** adds a plate of that thickness to every airfoil, along its mean line: half the thickness is `(a⁴ + b⁴)^¼` of the airfoil's `a` and the plate's `b`, so an airfoil twice as thick gets 1.5 % thicker, and one that is thinner becomes the plate. It is refused with a sharp trailing edge, with a tip that ends in a point, with a thinner round station and where the chord is less than 2.5 times as long.

**The tip** is part of the blade within the diameter, not a station:

| `tip` | Shape |
|---|---|
| `flat` | square to the blade's axis |
| `cylindrical` | on the cylinder of the diameter about the shaft's axis: the gap to a round duct is the same along the whole tip |
| `rounded`, `length` | square with rounded corners, less than half the chord there |
| `elliptical`, `length` | half an ellipse, to a point |
| `raked`, `length`, `rake_angle`, `end_chord_ratio` | turning back towards the trailing edge, by the angle at its end (at most 75°), with 5 to 100 % of the chord left |
| `pointed`, `length` | two arcs that meet in a point |

`chord_reference_ratio` is the point of the chord that keeps its place while the chord shortens: 0.5 (left out), or 0.25 for the quarter chord. The tip starts where the diameter less its `length` says, so a longer one starts farther in and **the swept diameter stays the one asked for**: the farthest point of the blade, a corner of a flat tip among them, is on that circle. The last station must lie inside the tip.

### The propeller's bodies and faces

- **Bodies**: the hub, or the one joined solid, is the feature's body 0 (`F1.b0`), and the blade `n` its body `n` (`F1.b2`), in all three outputs. Another blade count keeps the hub and the blades that are still there. Until they are renamed they are `Propeller`, `Hub`, `Blade 1`, ….
- **Faces**: `<feature>:hub`, `hub_front` (the side it pulls to), `hub_back`, `bore`, and of the blade `n` `blade<n>_upper`, `blade<n>_lower`, `blade<n>_trailing_edge` (none when it is sharp), `blade<n>_tip` (none when it ends in a point; round when it is `cylindrical`) and, of a separate blade, `blade<n>_root`. Those of its round shank are `blade<n>_shank_upper`, `blade<n>_shank_lower` and `blade<n>_shank_trailing_edge`; there are none when the stations begin with an airfoil.
- **Accuracy**: the surfaces are within 0.000 005 of the longest chord of the sections above; the airfoils' curves as in a [wing](../topics/wing-a-solid-panel-from-two-airfoils.md#the-wings-faces-and-accuracy).
- **Checked**: each blade is one closed solid of exactly those faces with the volume of its sections, and the joined propeller one solid, or the feature fails.

Refused in words, and a parameter changed into one of these fails the feature with the same words while the definition stays: a hub or a bore of the wrong size, a hub too short for the blade's root, a station at the axis, outside the diameter or in the tip, stations out of order or closer than 0.001 of the outer radius, a chord or thickness of 0 or less, a profile outside its ranges, a pitch beside blade angles, blades that run into each other, a tip or a transition that leaves no blade, and a blend the hub has no room for. What a propeller gives in thrust, noise and strength is not checked here: [a propeller study](../topics/simulation-propeller-performance.md) estimates the first.

### The blade in numbers

The `propeller_blade` query gives a propeller's sizes, directions, stations and the section at any radius between the hub and the start of the tip:

```json
{"query": "propeller_blade", "uid": "F1", "radii": [60, 100]}
```

With `"preview": true` instead of `uid` it is of the previewed definition, whose preview report has the same as `propeller`.

| Field | Meaning |
|---|---|
| `blades`, `rotation`, `diameter`, `hub_diameter`, `hub_length`, `bore_diameter`, `spacing_deg` | as defined (mm), the angle between two blades |
| `used_as`, `wind_direction` | only of a wind turbine: that it is one, and where the wind blows to |
| `center`, `axis`, `blade_direction`, `motion` | the middle of the hub, the way it pulls (of a wind turbine: where the wind comes from), along the first blade, and the way that blade moves |
| `root`, `tip`, `tip_start_radius` | where the first blade's axis leaves the hub and ends, and where its tip starts |
| `widest`, `sections` | a section: `radius`, `radius_ratio`, `chord`, `thickness`, `blade_angle_deg`, and `sweep` and `lean` where they are not 0; the longest chord's, and those at `radii` |
| `stations` | the same of each station with its `id`, `name`, `center`, `leading_edge`, `trailing_edge` and `outline`, points in the component's coordinates |
| `uid`, `name`, `status`, `error` | the feature |

### Station commands

Each is one undo step, and the other stations keep their ids, names and parameters. `edit_feature` with the whole definition does the same, matched by the stations' ids.

```json
{"cmd": "add_propeller_station", "uid": "F1", "station": {"radius_ratio": "70 %", "name": "Outer"}}
{"cmd": "add_propeller_station", "uid": "F1", "station": {"radius": "90 mm"}, "like": "s4"}
{"cmd": "edit_propeller_station", "uid": "F1", "station": "s4", "changes": {"section": {"chord": "36 mm"}}}
{"cmd": "remove_propeller_stations", "uid": "F1", "stations": ["s7"]}
```

| Command | Fields | Result |
|---|---|---|
| `add_propeller_station` | `station` as in the definition; what it leaves out of `section` (with its `sweep` and `lean`) and `blade_angle` is what the blade has at its radius, or what the station `like` has, as values of its own | `station` (its id), `index`, `parameters` |
| `edit_propeller_station` | `station` (an id), `changes`: `name`, `radius` or `radius_ratio` (one takes the other's place), `section` (its fields that change, or a whole one of another type), `blade_angle`, `sweep`, `lean`; null takes a field away | `parameters` |
| `remove_propeller_stations` | `stations`, ids | `parameters` |

### A propeller in a propeller study

The bodies go into a [propeller study](../topics/simulation-propeller-performance.md) as any modeled propeller's do. The study reads the blades off the solids again, by cuts with cylinders about the axis, and does not take this definition: its `simulation_blade` agrees with `propeller_blade` in the blade count, the rotation and the way it pulls, in the diameter within 0.2 mm on 300 mm, and with the cylinder's own cut of the blade in chord within 3 % and in twist within 1°. Against the flat sections here a broad blade reads up to 5 % and 2° apart, as a cylinder cuts it aslant. The round root is left out of the study's blade. The study's `axis`, `reverse` and `blade_start` stay what the user sets.
