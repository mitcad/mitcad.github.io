# Waterline Finishing's Ramp

The operation kind `waterline_finish` takes `ramp`, `{"angle", "max_stepdown", "feed"}` (values as the other CAM values: `angle` an angle, `max_stepdown` and `feed` lengths, `feed` per minute): the tool goes down round each wall in one long ramp in place of level by level. Left out, it cuts at constant heights. Given with the whole `kind`, by `cam_operation_add` and `cam_operation_edit`.

```json
{"cmd": "cam_operation_add", "setup": 1, "operation": {
  "kind": {"type": "waterline_finish", "slope": "45 deg",
           "ramp": {"angle": "2 deg", "max_stepdown": "0.5 mm"}},
  "tool": 1, "depths": {"step_down": "1 mm"}}}
```

- Round and round each wall, following its outline as it changes with the height, never steeper than `angle` and never more than `max_stepdown` a lap (`depths.step_down` when left out). The laps going down run at `feed` (the cutting feed when left out).
- `depths.step_down` is still the height between the levels at which the walls are compared: where a wall's loop splits, or loops join, between two levels the ramp ends on the upper one, and each loop below starts a ramp of its own from that height. A ledge between two levels ends the ramp just above it in the same way.
- Each ramp ends with one lap round level, at the cutting feed. The tool goes down beside the wall at the plunge feed and moves in to it level, and out again before it lifts; only where there is no room beside the wall it goes down on it.
- With a `slope` or a boundary the tool lifts over the stretches of the laps they leave out.
- Refused by Generate: an `angle` not more than 0 or not less than 90 degrees ("The ramping angle must be more than 0 and less than 90 degrees."), a `max_stepdown` or a `feed` of zero or less, a `max_stepdown` longer than the tool's flutes, and values that need more than 10 000 laps down one wall ("The ramp needs too many laps to go down the walls: make the ramping angle or the maximum ramp stepdown larger.").
