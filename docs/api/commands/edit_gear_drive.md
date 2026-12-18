# `edit_gear_drive`

Makes a gear drive again from a changed definition, in one undo step; its component and occurrence stay. Refused while other features use its members.

A command of [Gear Drive](../topics/gear-drive.md). Run as `{"cmd": "edit_gear_drive", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The drive's component, or one of its members, by uid or name |
| `drive` | object | mm or rad |  | yes | The drive: type (planetary, gear_train, rack_pinion, bevel_pair), module (mm), face_width (mm), optional pressure_angle and helix_angle (radians) and backlash (mm), contact_set; a planetary set's sun_teeth, planet_teeth, planets, fixed (ring, sun or carrier), sun_bore, planet_bore, rim, carrier_thickness; a gear train's teeth (in order) with compound, stage_gap and bore; a rack and pinion's pinion_teeth, rack_teeth, rack_height and bore; a bevel pair's teeth (two) and shaft_angle. model_reference {"section": "Gear Drive"} |

## Example

```json
{
  "cmd": "edit_gear_drive",
  "component": "Planetary Drive",
  "drive": {
    "face_width": 8,
    "module": 1,
    "planet_teeth": 30,
    "planets": 3,
    "sun_teeth": 24,
    "type": "planetary"
  }
}
```

## Result

as add_gear_drive.

as `add_gear_drive`; one undo step `Edit Gear Drive`

## Refusals and errors

- A copy of a drive keeps the original's record and is refused by `edit_gear_drive`.
- Refused while other features use its members.

## In the reference

**Kept with the drive.** The drive's first gear (the sun, the first gear of a train, the pinion, the bevel pair) keeps the definition, the features made and the contact set's name as its `drive`. `gear_drive` gives them back for a component of the drive or of one of its members; `edit_gear_drive` changes the drive in place from the new definition, one undo step, keeping the ids of what it still makes ([Gear Drive: housing, lists, edit in place and the worm drive](../topics/gear-drive-housing-lists-edit-in-place-and-the-worm-drive.md)). A copy of a drive keeps the original's record and is refused by `edit_gear_drive`.

## Also described in

- [Gears](../topics/gears.md)
- [Gear Drive](../topics/gear-drive.md)
- [Gear Drive: housing, lists, edit in place and the worm drive](../topics/gear-drive-housing-lists-edit-in-place-and-the-worm-drive.md)
- [Gear Drive: the crown drive and driven values kept by an edit](../topics/gear-drive-the-crown-drive-and-driven-values-kept-by-an-edit.md)
