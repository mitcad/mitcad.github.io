# `fan`

A fan from one definition: a rotor and the housing it turns in, as separate solids.

A feature definition of type `fan` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Fan: axial, ducted and blower](../topics/fan-axial-ducted-and-blower.md).

## Fields

The section below describes its fields.

## Example

```json
{"type": "fan", "kind": "axial", "plane": "xy", "diameter": "Rotor = 113 mm", "count": 7,
 "hub": {"type": "cup", "inner_diameter": "41 mm", "depth": "18 mm", "wall": "2 mm", "open": "back"},
 "bore": {"diameter": "4 mm"},
 "stations": [
   {"radius_ratio": "42 %", "blade_angle": "42 deg",
    "section": {"type": "plate", "chord": "19 mm", "thickness": "1.5 mm", "camber_ratio": "7 %"}},
   {"radius_ratio": "100 %", "blade_angle": "22 deg",
    "section": {"type": "plate", "chord": "28 mm", "thickness": "1.5 mm", "camber_ratio": "7 %"}}],
 "twist_axis_ratio": "50 %", "least_thickness": "1.5 mm", "tip_gap": "1 mm",
 "frame": {"size": "120 mm", "depth": "25 mm", "inset": "1 mm", "hole_spacing": "105 mm",
           "hole_diameter": "4.3 mm", "corner_radius": "4.8 mm", "inlet_radius": "1.4 mm"},
 "mount": {"diameter": "45 mm", "thickness": "2.5 mm", "struts": 4, "strut_width": "3.6 mm",
           "strut_angle": "15 deg", "side": "back"},
 "operation": "new_body"}
{"type": "fan", "kind": "ducted", "plane": "xy", "diameter": "70 mm", "count": 6,
 "hub": {"type": "spinner", "diameter": "32 mm", "length": "21 mm", "nose_length": "24 mm"},
 "bore": {"diameter": "4 mm", "across_flat": "3.5 mm"},
 "profile": {"type": "naca_four_digit", "camber_ratio": "4 %",
             "camber_position_ratio": "40 %", "thickness_ratio": "9 %"},
 "stations": [
   {"radius_ratio": "50 %", "blade_angle": "50 deg", "section": {"type": "airfoil", "chord": "17 mm"}},
   {"radius_ratio": "100 %", "blade_angle": "29 deg", "section": {"type": "airfoil", "chord": "15 mm"}}],
 "twist_axis_ratio": "40 %", "least_thickness": "0.7 mm", "tip_gap": "0.4 mm",
 "duct": {"wall": "1.5 mm", "front": "17 mm", "length": "80 mm", "lip_radius": "5 mm"},
 "nozzle": {"length": "17 mm", "area_ratio": "90 %"},
 "stator": {"count": 5, "chord": "20 mm", "thickness": "1.4 mm", "camber_ratio": "8 %",
            "hub_angle": "22 deg", "tip_angle": "14 deg", "gap": "4 mm",
            "housing_diameter": "32 mm", "housing_length": "35 mm", "tail_length": "28 mm",
            "motor_diameter": "28 mm", "motor_length": "29 mm"},
 "operation": "new_body"}
{"type": "fan", "kind": "blower", "plane": "xy", "diameter": "80 mm", "count": 9,
 "hub": {"type": "plain", "diameter": "22 mm", "length": "19 mm"}, "bore": {"diameter": "3 mm"},
 "wheel": {"inlet_diameter": "40 mm", "inlet_width": "20 mm", "outlet_width": "14 mm",
           "inlet_angle": "30 deg", "outlet_angle": "45 deg", "blade_thickness": "1.2 mm",
           "back_plate": "1.6 mm", "shroud": "1.2 mm"},
 "scroll": {"tongue_gap": "5 mm", "growth": "34 mm", "outlet_width": "28 mm",
            "outlet_height": "32 mm", "outlet_length": "48 mm", "wall": "2 mm",
            "floor_gap": "1.6 mm", "inlet_diameter": "40 mm", "motor_hole_diameter": "12 mm"},
 "ears": {"count": 4, "hole_diameter": "4 mm"},
 "operation": "new_body"}
```

## In the reference

A fan from one definition: a rotor and the housing it turns in, as separate solids. An `axial` fan has a square frame with a motor mount on struts, a `ducted` one a duct with an inlet lip, a stator round the motor and a nozzle, a `blower` a radial wheel in a spiral housing with a lid. The blades of the first two are [a propeller's](../topics/propeller-a-hub-and-equal-blades.md): the same stations, sections, laws and faces.

The shortest way to a definition is to ask for one, by [`fan_start`](../topics/fan-axial-ducted-and-blower.md#a-definition-to-begin-with), and to add it with a plane.

```json
{"type": "fan", "kind": "axial", "plane": "xy", "diameter": "Rotor = 113 mm", "count": 7,
 "hub": {"type": "cup", "inner_diameter": "41 mm", "depth": "18 mm", "wall": "2 mm", "open": "back"},
 "bore": {"diameter": "4 mm"},
 "stations": [
   {"radius_ratio": "42 %", "blade_angle": "42 deg",
    "section": {"type": "plate", "chord": "19 mm", "thickness": "1.5 mm", "camber_ratio": "7 %"}},
   {"radius_ratio": "100 %", "blade_angle": "22 deg",
    "section": {"type": "plate", "chord": "28 mm", "thickness": "1.5 mm", "camber_ratio": "7 %"}}],
 "twist_axis_ratio": "50 %", "least_thickness": "1.5 mm", "tip_gap": "1 mm",
 "frame": {"size": "120 mm", "depth": "25 mm", "inset": "1 mm", "hole_spacing": "105 mm",
           "hole_diameter": "4.3 mm", "corner_radius": "4.8 mm", "inlet_radius": "1.4 mm"},
 "mount": {"diameter": "45 mm", "thickness": "2.5 mm", "struts": 4, "strut_width": "3.6 mm",
           "strut_angle": "15 deg", "side": "back"},
 "operation": "new_body"}
{"type": "fan", "kind": "ducted", "plane": "xy", "diameter": "70 mm", "count": 6,
 "hub": {"type": "spinner", "diameter": "32 mm", "length": "21 mm", "nose_length": "24 mm"},
 "bore": {"diameter": "4 mm", "across_flat": "3.5 mm"},
 "profile": {"type": "naca_four_digit", "camber_ratio": "4 %",
             "camber_position_ratio": "40 %", "thickness_ratio": "9 %"},
 "stations": [
   {"radius_ratio": "50 %", "blade_angle": "50 deg", "section": {"type": "airfoil", "chord": "17 mm"}},
   {"radius_ratio": "100 %", "blade_angle": "29 deg", "section": {"type": "airfoil", "chord": "15 mm"}}],
 "twist_axis_ratio": "40 %", "least_thickness": "0.7 mm", "tip_gap": "0.4 mm",
 "duct": {"wall": "1.5 mm", "front": "17 mm", "length": "80 mm", "lip_radius": "5 mm"},
 "nozzle": {"length": "17 mm", "area_ratio": "90 %"},
 "stator": {"count": 5, "chord": "20 mm", "thickness": "1.4 mm", "camber_ratio": "8 %",
            "hub_angle": "22 deg", "tip_angle": "14 deg", "gap": "4 mm",
            "housing_diameter": "32 mm", "housing_length": "35 mm", "tail_length": "28 mm",
            "motor_diameter": "28 mm", "motor_length": "29 mm"},
 "operation": "new_body"}
{"type": "fan", "kind": "blower", "plane": "xy", "diameter": "80 mm", "count": 9,
 "hub": {"type": "plain", "diameter": "22 mm", "length": "19 mm"}, "bore": {"diameter": "3 mm"},
 "wheel": {"inlet_diameter": "40 mm", "inlet_width": "20 mm", "outlet_width": "14 mm",
           "inlet_angle": "30 deg", "outlet_angle": "45 deg", "blade_thickness": "1.2 mm",
           "back_plate": "1.6 mm", "shroud": "1.2 mm"},
 "scroll": {"tongue_gap": "5 mm", "growth": "34 mm", "outlet_width": "28 mm",
            "outlet_height": "32 mm", "outlet_length": "48 mm", "wall": "2 mm",
            "floor_gap": "1.6 mm", "inlet_diameter": "40 mm", "motor_hole_diameter": "12 mm"},
 "ears": {"count": 4, "hole_diameter": "4 mm"},
 "operation": "new_body"}
```

| Field | Unit | Meaning |
|---|---|---|
| `kind` |  | `axial`, `ducted` or `blower`; a part of another kind is refused |
| `plane`, `center`, `at`, `links` |  | where the **middle of the hub** lies, of a blower the wheel's back, as a [cylinder's](../topics/feature-definitions.md#box-cylinder-cone-sphere-torus) base center. The plane's normal is the shaft and points to **where the air comes from**, the front |
| `start_angle` | angle | the first blade from the plane's x axis. The housing keeps to the plane's axes |
| `rotation` |  | `clockwise` (left out) or `counterclockwise`, seen from behind as [a propeller's](../topics/propeller-a-hub-and-equal-blades.md#the-propellers-axes-and-signs) |
| `diameter` | length | the rotor's outermost circle, a tip ring included; of a blower the wheel's |
| `count` | whole number | the blades, 1 to 60 |
| `hub` |  | `plain` with `diameter`, `length`; `cup` round a motor, with `inner_diameter`, `depth`, `wall`, `open` (`front` or `back`); `spinner` with `diameter`, `length`, `nose_length` and `nose` (`elliptical`, left out; `parabolic`; `conical`) |
| `bore` | length | the shaft's hole: `diameter`, and for a D-shaped shaft `across_flat`, from the flat to the round side |
| `screws` |  | holes in the hub: `count` (1 to 24), `circle_diameter`, `diameter` |
| `spacing_angle` | angle | unevenly spaced blades: how far the one that is moved most stands from its even place; four blades or more. Left out: evenly spaced |
| `profile`, `stations`, `pitch`, `twist_axis_ratio`, `trailing_edge`, `least_thickness`, `blend_radius` |  | the blades of an axial or a ducted fan, as a propeller's. `radius_ratio` is a share of half the `diameter`. `profile` only where an airfoil station has none of its own |
| `tip` |  | as a propeller's; left out: `cylindrical`, along the opening |
| `ring` | length | a ring that joins the tips: `width` along the shaft, `thickness` inward from the `diameter` |
| `tip_gap` | length | between the rotor and the opening of its housing. The opening follows `diameter` and this |
| `frame`, `mount` |  | [an axial fan's housing](../topics/fan-axial-ducted-and-blower.md#a-fans-housing) |
| `duct`, `nozzle`, `stator`, `wires` |  | a ducted fan's |
| `wheel`, `scroll`, `ears` |  | a blower's |
| `leave_out` |  | bodies that are not made: `rotor`, `housing`, `lid` |
| `operation` |  | `new_body` or `new_component` |

Every number is a value and becomes a dimension of the feature, counts and ratios too.

### A fan's housing

Without `frame`, `duct` or `scroll` the rotor is alone.

| Part | Field | Meaning |
|---|---|---|
| `frame` | `size`, `depth` | the square's side and its length along the shaft |
| `mount` | `diameter`, `thickness` | the disk the motor sits on, at the front or the back of the frame (`side`) |
| `duct` | `wall`, `front`, `length` | `front` is from the hub's middle to the duct's front, `length` its whole length |
| `nozzle` | `length`, `area_ratio` | the duct's end narrowing or widening to an outlet whose free area is this share of the area the blades sweep |
| `stator` | `count`, `chord`, `thickness`, `camber_ratio` | the blades that stand behind the rotor, plates; left out `camber_ratio`: flat |
| `wires` | `width`, `length` | an opening through the duct and the motor housing, midway between the first two stator blades |
| `wheel` | `inlet_diameter` | where the blades begin |
| `scroll` | `tongue_gap`, `growth` | from the wheel to where the spiral begins, and how much farther out it is after one turn, more than `wall` |
| `ears` | `count`, `hole_diameter` | 1 to 12 ears round the spiral and its lid, each with a hole |

The square frames' usual hole spacings, which `fan_start` gives: 32 mm for a 40 mm frame, 50 for 60, 71.5 for 80, 82.5 for 92, 105 for 120 and 124.5 for 140.

### A fan's bodies and faces

- **Bodies**: the rotor is always the feature's body 0 (`F1.b0`), the housing (the frame with its struts, the duct with its stator, the spiral with its back) its body 1 and a blower's lid its body 2, also where one of them is left out. Until they are renamed they are `Rotor`, `Housing` and `Lid`.
- **Faces of a rotor**: `hub`, `hub_front`, `hub_back`, `spinner`, `cup_inside`, `cup_floor`, `bore`, `bore_flat`, `screw_hole<n>`, the blades' as a propeller's (`blade<n>_upper`, …; under a ring they have no `_tip`), and `ring_outside`, `ring_inside`, `ring_front`, `ring_back`.
- **Of a wheel**: `wheel_back`, `wheel_rim`, `back_plate`, `shroud`, `shroud_inside`, `shroud_rim`, `shroud_inlet`, and of each blade `blade<n>_ahead` (the side it pushes with), `_behind`, `_inner`, `_outer`, `_front`, the same of each `splitter<n>`.
- **Of a frame**: `frame_front`, `frame_back`, `frame_side1` to `4`, `frame_corner1` to `4`, `frame_hole1` to `4`, `duct`, `inlet`, `mount`, `mount_front`, `mount_back`, `mount_bore`, `strut<n>_side1`, `_side2`, `_front`, `_back`.
- **Of a duct**: `duct`, `lip`, `lip_outside`, `lip_edge`, `duct_front`, `duct_outside`, `nozzle`, `nozzle_outside`, `duct_back`, `vane<n>_upper`, `_lower`, `_trailing_edge`, `motor_housing`, `motor_housing_front`, `motor_housing_back`, `tail`, `motor_room`, `motor_floor`, `wires_side1`, `wires_side2`, `wires_front`, `wires_back`.
- **Of a spiral**: `scroll`, `tongue`, `outlet_top`, `outlet_bottom`, `housing_floor`, `housing_front`, `housing_back`, `housing_outside`, `housing_outlet_end`, `inlet_back`, `motor_hole`, `ear<n>_round`, `ear<n>_hole`; of its lid `lid_inside`, `lid_outside`, `lid_inlet`, `lid_ear<n>_hole`.

Refused in words, and a parameter changed into one of these fails the feature with the same words while the definition stays: a bore or screw holes the hub has no room for, blades that run into each other, a rotor that does not fit its frame or touches the mount, the stator or a spiral's lid, a motor that does not fit its housing, a gap or a wall of 0 or less, a duct that does not reach over the blades, a nozzle that runs into the motor housing, a spiral that closes on itself, an outlet that ends inside it, and a fan all of whose bodies are left out.

### A fan in numbers

```json
{"query": "fan", "uid": "F1"}
```

With `"preview": true` instead of `uid` it is of the previewed definition, whose preview report has the same as `fan`. The blades' sections come from [`propeller_blade`](../topics/propeller-a-hub-and-equal-blades.md#the-blade-in-numbers), and the [station commands](../topics/propeller-a-hub-and-equal-blades.md#station-commands) work on an axial and a ducted fan too.

| Field | Meaning |
|---|---|
| `kind`, `rotation`, `parts`, `diameter`, `blades`, `hub_diameter`, `hub_length`, `tip_ring`, `stator_blades` | as defined (mm), and the bodies it makes |
| `blade_angles_deg`, `evenly_spaced` | where each blade stands from the first one. Uneven ones are balanced: the blades' center of mass lies on the shaft |
| `opening_diameter`, `tip_gap` | the opening the rotor turns in |
| `swept_area`, `outlet_area` | mm²: between the hub and the diameter, and the free area at the end of a duct or a spiral's outlet |
| `wheel`, `scroll` | a blower's sizes; `scroll.start_radius` and `end_radius` are the spiral's inside at the tongue and after its turn, `outlet` the middle of the outlet's end |
| `center`, `axis`, `blade_direction`, `motion`, `back`, `front` | the middle of the hub, the way to where the air comes from, along the first blade, the way it moves, and the rotor's ends on the shaft, a spinner's as its whole tip even where the bore cuts it off |
| `flow` | the way the air leaves; not there of a wheel without a housing |
| `notes` | what is worth knowing and no error: rotor and stator blade counts with a common factor, which makes the tone louder |
| `uid`, `name`, `status`, `error` | the feature |

### A definition to begin with

```json
{"query": "fan_start", "kind": "axial", "size": "120 mm"}
{"query": "fan_start", "kind": "blower", "size": 60, "blades": "forward",
 "with": ["shroud"], "without": ["ears"], "keep": {"count": 30, "scroll.wall": "2 mm"}}
```

| Field | Meaning |
|---|---|
| `kind` | `axial`, `ducted` or `blower` |
| `size` | the side of an axial fan's frame (without `housing` its rotor's diameter), or the diameter of a ducted fan's rotor or of a wheel, 25 to 2000 mm; left out: 120, 70 and 80 mm |
| `hub` | `plain`, `cup` or `spinner`; left out: a cup, a spinner and a plain hub by the kind |
| `blades` | a wheel's: `backward` (left out), `straight` or `forward` |
| `with`, `without` | parts put in and left out: `bore`, `flat`, `screws`, `uneven_spacing`, `least_thickness`, `blend`, `ring`, `housing`; of an axial fan `holes`, `corners`, `inlet`, `mount`, `mount_bore`; of a ducted one `lip`, `nozzle`, `stator`, `tail`, `motor`, `wires`; of a blower `shroud`, `splitters`, `motor_hole`, `ears` |
| `keep` | values that stay, by their slots (`count`, `frame.depth`, `stations[s1].chord`), numbers in mm, radians and fractions or expressions |

The answer: `definition`, ready for `add_feature` with a `plane`, `full`, the same with every part the kind may have, `values`, the values of that by their slots, `options`, the parts in the definition, `size`, `hub`, and `dropped`: the kept values that no fan of this size has together with the others, by their slots, each with what is wrong with it. They have the size's values instead. Nothing in the design changes.
