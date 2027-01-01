# `cam_setup_sort_by_tool`

Sorts a mill setup's operations by tool, as one undo step, so the program changes tools fewer times: never one ahead of an operation it depends on (an earlier one cutting where it cuts with another tool, the one a rest machining follows, an earlier one of its tool). Nothing moves past an operation with manual G-code after it, a suppressed one or a rest machining of the previous operations; a pattern's operations move together. Needs the setup's toolpaths (refused when one fails).

A command of [CAM: setups, operations and machines › CAM setup and operation commands](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-commands). Run as `{"cmd": "cam_setup_sort_by_tool", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` | integer or string |  |  | yes | The setup: its id (a number) or its name |

## Example

```json
{
  "cmd": "cam_setup_sort_by_tool",
  "setup": 1
}
```

## Result

changed, tool_changes, tool_changes_before, kept (each operation left apart from the others of its tool: operation, after (the operation it stays after) and why: cuts_there, rest, manual_code, suppressed or rest_previous).

`{changed, tool_changes, tool_changes_before, kept: [{operation, after, why}], seconds_before, seconds_after}` ([Sort by Tool](../topics/cam-toolpath-patterns-and-sort-by-tool.md#sort-by-tool)); undo `Sort CAM Operations by Tool`, none when the order stays. Refused on a lathe setup ("Sort by Tool sorts a mill setup's operations: a lathe setup keeps its order.") and when an operation's toolpath fails ("Sort by Tool needs the setup's toolpaths: …")

## Refusals and errors

- Refused on a lathe setup ("Sort by Tool sorts a mill setup's operations: a lathe setup keeps its order.") and when an operation's toolpath fails ("Sort by Tool needs the setup's toolpaths: …")
- Needs the setup's toolpaths (refused when one fails).

## Also described in

- [CAM: toolpath patterns and Sort by Tool › Sort by Tool](../topics/cam-toolpath-patterns-and-sort-by-tool.md#sort-by-tool)
- [CAM: posts, machines and tool libraries › CAM: Split output by tool](../topics/cam-posts-machines-and-tool-libraries.md#cam-split-output-by-tool)
