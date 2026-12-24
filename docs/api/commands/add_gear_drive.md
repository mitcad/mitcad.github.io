# `add_gear_drive`

Adds a gear drive in one undo step: a component of its own holding each moving member (gears, a planetary set's carrier) as a component on a revolute joint (a rack on a slider, the fixed member on a rigid joint), with motion links that keep the teeth in mesh.

A command of [Gear Drive](../topics/gear-drive.md). Run as `{"cmd": "add_gear_drive", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drive` | object | mm or rad |  | yes | The drive: type (planetary, gear_train, rack_pinion, bevel_pair), module (mm), face_width (mm), optional pressure_angle and helix_angle (radians) and backlash (mm), contact_set; a planetary set's sun_teeth, planet_teeth, planets, fixed (ring, sun or carrier), sun_bore, planet_bore, rim, carrier_thickness; a gear train's teeth (in order) with compound, stage_gap and bore; a rack and pinion's pinion_teeth, rack_teeth, rack_height and bore; a bevel pair's teeth (two) and shaft_angle. model_reference {"section": "Gear Drive"} |
| `name` | string |  |  | no | The drive's component; default after its type |
| `transform` | object |  |  | no | Where the drive goes in the active component, as create_component takes it |

## Example

```json
{
  "cmd": "add_gear_drive",
  "drive": {
    "face_width": 8,
    "module": 1,
    "planet_teeth": 30,
    "planets": 3,
    "sun_teeth": 18,
    "type": "planetary"
  }
}
```

## Result

component, occurrence, name, members, joints, links, input (the joint to drive), contact_set, made, values.

`component`, `occurrence`, `name`, `feature` (the first gear), `members` (`name`, `component`, `occurrence`, `feature`), `joints` and `links` (`name`, `uid`), `input` (the joint to drive: the sun's with the ring fixed or the carrier fixed, the ring's with the sun fixed, the first shaft's, the pinion's, the first bevel gear's, the worm's, a crown drive's pinion's), `contact_set`, `made`, `values` (as `gear_drive_values`), `housing` with a housing ([Housing](../topics/gear-drive.md#housing)); one undo step `Add Gear Drive`

## In the reference

```json
{"cmd": "add_gear_drive", "drive": {"type": "planetary", "module": 1, "face_width": 8,
 "sun_teeth": 18, "planet_teeth": 30, "planets": 3, "fixed": "ring", "planet_bore": 6}}
{"cmd": "add_gear_drive", "drive": {"type": "gear_train", "module": 2, "face_width": 10,
 "teeth": [20, 40, 15, 45], "compound": true, "bore": 8}, "name": "Reducer"}
{"cmd": "add_gear_drive", "drive": {"type": "rack_pinion", "module": 2, "face_width": 10,
 "pinion_teeth": 20, "rack_teeth": 30}}
{"cmd": "add_gear_drive", "drive": {"type": "bevel_pair", "module": 2, "face_width": 8, "teeth": [20, 30]}}
{"cmd": "add_gear_drive", "drive": {"type": "worm_drive", "module": 2, "face_width": 10,
 "wheel_teeth": 30, "housing": true}}
{"cmd": "add_gear_drive", "drive": {"type": "gear_train", "module": 2, "face_width": 10,
 "teeth": [20, 40, 30], "housing": true, "housing_wall": 5, "housing_clearance": 2}}
{"cmd": "add_gear_drive", "drive": {"type": "crown_drive", "module": 2, "face_width": 4,
 "pinion_teeth": 20, "crown_teeth": 40, "housing": true}}
```

The definition (`drive`): lengths in mm, angles in radians, tooth counts whole numbers.

## Also described in

- [Gear Drive](../topics/gear-drive.md)
- [Ground first component](../topics/ground-first-component.md)
