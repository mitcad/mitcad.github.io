# `cam_hole_plan`

Gives Make Hole Operations' plan for a milling setup: its holes in groups within the asked diameters, each with the drill picked for it (a tapped group its tap drill) and the operations that drill them, one Spot then one Drill a group, ready to add, without changing the design.

A query of [CAM: setups, operations and machines › CAM setup and operation queries](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-queries). Asked as `{"query": "cam_hole_plan", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  | (a milling setup) |
| `min` |  |  |  |  |  |
| `max` |  |  |  |  | (the diameters taken) |
| `tool_search` |  |  |  |  |  |
| `spot` |  |  |  |  | (Spot + Drill; on when left out) |
| `spot_diameter` |  |  |  |  | (the smallest drill's when left out) |
| `skip_groups` |  |  |  |  | (group indices unticked) |
| `tools` |  |  |  |  | (`[{group, tool}]`: a group's tool chosen by its machine number) |
| `spot_tool` |  |  |  |  |  |
| `tap` |  |  |  |  | (tap the tapped groups after their drills; on when left out) |
| `tap_clearance` | value | mm |  |  | (mm a tap keeps above a blind hole's bottom; left out, at least three pitches above the last of the hole's full width) |
| `material` |  |  |  |  | (the material a made tool's speeds are for when the setup has none; the setup is not changed) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "max": 12,
  "min": 3,
  "query": "cam_hole_plan",
  "setup": 1
}
```

## Result

`{rows, spot, tools, operations, message}`: Make Hole Operations' plan ([Make Hole Operations](../topics/cam-drill-and-holes.md#make-hole-operations)); the design is unchanged. Refused on a lathe setup ("Make Hole Operations is for a mill setup: a lathe setup drills on its axis.")

## Refusals and errors

- Refused on a lathe setup ("Make Hole Operations is for a mill setup: a lathe setup drills on its axis.")

## Also described in

- [CAM: Drill and holes › Make Hole Operations](../topics/cam-drill-and-holes.md#make-hole-operations)
- [CAM: Helical Bore › Helical Bore in Make Hole Operations](../topics/cam-helical-bore.md#helical-bore-in-make-hole-operations)
