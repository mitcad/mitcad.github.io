# `gear_drive`

Gives the gear drive a component belongs to: its definition, what it made and its values.

A query of [Gear Drive](../topics/gear-drive.md). Asked as `{"query": "gear_drive", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` |  |  |  |  | (the drive's or a member's, uid or name) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`component`, `name`, `occurrence` (the drive's), `feature` (the first gear), `drive` (the definition), `made`, `contact_set`, `values`; refused for a component in no drive

## Refusals and errors

- A copy of a drive keeps the original's record and is refused by `edit_gear_drive`.
- `component`, `name`, `occurrence` (the drive's), `feature` (the first gear), `drive` (the definition), `made`, `contact_set`, `values`; refused for a component in no drive

## In the reference

**Kept with the drive.** The drive's first gear (the sun, the first gear of a train, the pinion, the bevel pair) keeps the definition, the features made and the contact set's name as its `drive`. `gear_drive` gives them back for a component of the drive or of one of its members; `edit_gear_drive` changes the drive in place from the new definition, one undo step, keeping the ids of what it still makes ([Gear Drive: housing, lists, edit in place and the worm drive](../topics/gear-drive-housing-lists-edit-in-place-and-the-worm-drive.md)). A copy of a drive keeps the original's record and is refused by `edit_gear_drive`.

## Also described in

- [Gears](../topics/gears.md)
- [Gear Drive](../topics/gear-drive.md)
- [Gear Drive: housing, lists, edit in place and the worm drive](../topics/gear-drive-housing-lists-edit-in-place-and-the-worm-drive.md)
