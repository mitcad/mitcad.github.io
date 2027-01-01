# `cam_setups`

Lists the CAM setups with their operations, work coordinates and stock.

A query of [CAM: setups, operations and machines › CAM setup and operation queries](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-queries). Asked as `{"query": "cam_setups", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "cam_setups"
}
```

## Result

`setups`: each setup's fields (`visible` always) with `operations` (each with its `state`, `tool_name`: the name of its tool in the setup's machine, left out where the machine has no such tool, `warning`: its drill is larger than its holes, in words), `work` (`{origin, x, y, z}` in model coordinates, `stock_min`, `stock_max`, `model_min`, `model_max`, `bodies_top`, `safe_z` in work coordinates, with a mill's round bar `stock_bar`: `{axis, diameter, length}`, the bar in that box; or `{error}`), `effective_dialect`, the toolpath patterns' values as they come to now and their `copies`, or `error`, and `warning` ([Toolpath patterns](../topics/cam-toolpath-patterns-and-sort-by-tool.md#toolpath-patterns)), and, when the setup cannot be computed, its own `error`; `machines`: `[{id, name, controller, tools}]`

## Also described in

- [CAM: setups, operations and machines › Values, ids and messages](../topics/cam-setups-operations-and-machines.md#values-ids-and-messages)
- [CAM: setups, operations and machines › Work coordinates](../topics/cam-setups-operations-and-machines.md#work-coordinates)
- [CAM: setups, operations and machines › The setup's and an operation's eye](../topics/cam-setups-operations-and-machines.md#the-setups-and-an-operations-eye)
- [CAM: setups, operations and machines › Out of date and failed operations](../topics/cam-setups-operations-and-machines.md#out-of-date-and-failed-operations)
- [CAM: setups, operations and machines › CAM setup and operation commands](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-commands)
- [CAM: toolpath patterns and Sort by Tool › Toolpath patterns](../topics/cam-toolpath-patterns-and-sort-by-tool.md#toolpath-patterns)
- [CAM: turning on a lathe](../topics/cam-turning-on-a-lathe.md)
- [CAM: turning on a lathe › Lathe setups](../topics/cam-turning-on-a-lathe.md#lathe-setups)
- [CAM: turning limits and the spun target › The spun target](../topics/cam-turning-limits-and-the-spun-target.md#the-spun-target)
- [CAM: points profiles for turning › A lathe setup without bodies](../topics/cam-points-profiles-for-turning.md#a-lathe-setup-without-bodies)
- [CAM: Reverse Z on a lathe setup](../topics/cam-reverse-z-on-a-lathe-setup.md)
- [CAM: the sub-spindle](../topics/cam-the-sub-spindle.md)
- [CAM: the sub-spindle › Main spindle after the sub-spindle](../topics/cam-the-sub-spindle.md#main-spindle-after-the-sub-spindle)
- [Nest Parts › A nest's lengths](../topics/nest-parts.md#a-nests-lengths)
- [Nest Parts › The setups of a nest's sheets](../topics/nest-parts.md#the-setups-of-a-nests-sheets)
- [CAM: Copies of operations and setups](../topics/cam-copies-of-operations-and-setups.md)
- [The threads CAM reads from the design](../topics/the-threads-cam-reads-from-the-design.md)
- [CAM: the stock is a material of the design](../topics/cam-the-stock-is-a-material-of-the-design.md)
- [Comments](../topics/comments.md)
