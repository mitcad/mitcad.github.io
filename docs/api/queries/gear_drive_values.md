# `gear_drive_values`

Gives the derived values of a gear drive, such as a planetary set's ring teeth, center distance and ratios.

A query of [Gear Drive](../topics/gear-drive.md). Asked as `{"query": "gear_drive_values", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drive` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`type`; a planetary set's `ring_teeth`, `centre_distance`, `ratios` (`ring_fixed`: sun turns per carrier turn `1 + zr/zs`; `sun_fixed`: ring turns per carrier turn `1 + zs/zr`; `carrier_fixed`: sun turns per ring turn `-zr/zs`, negative as they turn opposite ways), `fixed`, `input`, `output`, `ratio` (the fixed member's), `pitch_diameters` (`sun`, `planet`, `ring`), `outside_diameter` (the ring's); a gear train's `ratio` (input turns per output turn, negative when the output turns the other way), `centre_distances`, `shafts`, `pitch_diameters`; a rack and pinion's `pitch_diameter`, `travel_per_turn`, `rack_teeth`, `rack_length`; a bevel pair's `ratio`, `pitch_angles`, `shaft_angle`, `cone_distance`, `pitch_diameters`; or `error` with the refusal in words

## Refusals and errors

- **Refused in words** (the command, and `error` of `gear_drive_values`): a planetary set whose planets cannot be spaced evenly (`the planets cannot be spaced evenly: the sun's and the ring's teeth together must divide by the number of planets`), whose planets touch each other (the distance of neighbouring planets' axes not more than a planet's tip diameter), a bore reaching its gear's tooth roots, tooth counts that are not whole numbers of at least 5 (a rack's 1), a compound train of an odd number of gears, a bevel pair's face width of half its cone distance or more.
- A gear, joint or link that fails refuses the drive with its failure; nothing of the drive stays then, and the undo and redo steps are as they were.
- `type`; a planetary set's `ring_teeth`, `centre_distance`, `ratios` (`ring_fixed`: sun turns per carrier turn `1 + zr/zs`; `sun_fixed`: ring turns per carrier turn `1 + zs/zr`; `carrier_fixed`: sun turns per ring turn `-zr/zs`, negative as they turn opposite ways), `fixed`, `input`, `output`, `ratio` (the fixed member's), `pitch_diameters` (`sun`, `planet`, `ring`), `outside_diameter` (the ring's); a gear train's `ratio` (input turns per output turn, negative when the output turns the other way), `centre_distances`, `shafts`, `pitch_diameters`; a rack and pinion's `pitch_diameter`, `travel_per_turn`, `rack_teeth`, `rack_length`; a bevel pair's `ratio`, `pitch_angles`, `shaft_angle`, `cone_distance`, `pitch_diameters`; or `error` with the refusal in words

## In the reference

**Refused in words** (the command, and `error` of `gear_drive_values`): a planetary set whose planets cannot be spaced evenly (`the planets cannot be spaced evenly: the sun's and the ring's teeth together must divide by the number of planets`), whose planets touch each other (the distance of neighbouring planets' axes not more than a planet's tip diameter), a bore reaching its gear's tooth roots, tooth counts that are not whole numbers of at least 5 (a rack's 1), a compound train of an odd number of gears, a bevel pair's face width of half its cone distance or more. A gear, joint or link that fails refuses the drive with its failure; nothing of the drive stays then, and the undo and redo steps are as they were.

## Also described in

- [Gear Drive](../topics/gear-drive.md)
- [Gear Drive: housing, lists, edit in place and the worm drive](../topics/gear-drive-housing-lists-edit-in-place-and-the-worm-drive.md)
- [Gear Drive: the crown drive and driven values kept by an edit](../topics/gear-drive-the-crown-drive-and-driven-values-kept-by-an-edit.md)
