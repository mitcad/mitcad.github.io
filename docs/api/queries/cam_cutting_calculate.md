# `cam_cutting_calculate`

Gives conservative starting speeds and feeds from the speeds and feeds calculator: a tool's spindle speed, feed and plunge feed for a work material on a machine, or an operation's speeds, stepover and step down for its kind of cut, with the reasons in words, without changing the design.

A query of [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md). Asked as `{"query": "cam_cutting_calculate", …}`.

## Fields

a tool's row: `tool` (as `cam_tool_put` takes it), `material`, `machine` (a design machine's id, or `{min_rpm, max_rpm, max_feed, max_feed_z, power_kw, rigidity}`); an operation's values: `setup`, `operation` (a new one when left out), `changes` (as `cam_operation_auto` takes them), `material` (the setup's `stock_material` when left out); a `material` is `{"material": "<id>"}`, an id, or a cutting group's word

## Example

```json
{
  "operation": 2,
  "query": "cam_cutting_calculate",
  "setup": 1
}
```

## Result

`{spindle_rpm, feed, plunge_feed, stepdown, stepover, vc, chip_load, power_kw, notes, shop (true when a shop number was used), own_numbers (true when a number of the material's own was used, in `shop`'s place), material (its cutting group), material_id, material_name, cut}`, and for a tool `row: {material, spindle_rpm, feed, plunge_feed}` (its `material` the cutting group, or with `design_row: true` the id of a material with numbers of its own: a row of `design_cutting_data`; worked out with flood coolant for a full-width cut, so safe in every operation using the tool: the table's chip load, never raised for a light stepover), for an operation `changes` (`cutting`, and where it has them `stepover` and the whole `depths` with `step_down`, as `cam_operation_edit` takes them). The shop's numbers from the cutting data (`cam_cutting_data`'s `used`) replace the table's; an operation's own `coolant` slows steel and stainless (Mist 0.9, Air or Off 0.8, said in `notes`). Nothing is changed. Refused in words: a tool kind or operation it does not work out (slot, dovetail and lollipop mills, thread mills, counterbores, boring heads, probes, lathe tools and turning), no material, no machine

## Refusals and errors

- Refused in words: a tool kind or operation it does not work out (slot, dovetail and lollipop mills, thread mills, counterbores, boring heads, probes, lathe tools and turning), no material, no machine

## Also described in

- [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md)
- [CAM: posts, machines and tool libraries › CAM: machine and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md#cam-machine-and-tool-libraries)
