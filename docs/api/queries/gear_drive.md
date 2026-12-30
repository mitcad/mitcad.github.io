# `gear_drive`

Gives the gear drive a component belongs to: its definition, what it made and its values.

A query of [Gear Drive](../topics/gear-drive.md). Asked as `{"query": "gear_drive", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` |  |  |  |  | (the drive's or a member's, uid or name) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "component": "C3",
  "query": "gear_drive"
}
```

## Result

`component`, `name`, `occurrence` (the drive's), `feature` (the first gear), `drive` (the definition), `made`, `contact_set`, `values`; refused for a component in no drive

## Refusals and errors

- A copy of a drive keeps the original's record and is refused by `edit_gear_drive`.
- `component`, `name`, `occurrence` (the drive's), `feature` (the first gear), `drive` (the definition), `made`, `contact_set`, `values`; refused for a component in no drive

## In the reference

**Kept with the drive.** The drive's first gear (the sun, the first gear of a train, the pinion, the bevel pair, the worm drive's and the crown drive's first gear) keeps the definition, the features made, their roles and the contact set's name as its `drive`. `gear_drive` gives them back for a component of the drive or of one of its members; `edit_gear_drive` changes the drive in place from the new definition, one undo step, keeping the ids of what it still makes ([Edit in place](../topics/gear-drive.md#edit-in-place)). A copy of a drive keeps the original's record and is refused by `edit_gear_drive`.

## Also described in

- [Gears › gear](../topics/gears.md#gear)
- [Gear Drive](../topics/gear-drive.md)
- [Gear Drive › The lists](../topics/gear-drive.md#the-lists)
- [Component libraries › The parts list](../topics/component-libraries.md#the-parts-list)
- [Deleting Build operations](../topics/deleting-build-operations.md)
