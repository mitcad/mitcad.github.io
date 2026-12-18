# `cam_setup_sort_by_tool`

Sorts a mill setup's operations by tool, as one undo step, so the program changes tools fewer times: never one ahead of an operation it depends on (an earlier one cutting where it cuts with another tool, the one a rest machining follows, an earlier one of its tool). Nothing moves past an operation with manual G-code after it, a suppressed one or a rest machining of the previous operations; a pattern's operations move together. Needs the setup's toolpaths (refused when one fails).

A command of [CAM: Sort by Tool (PT3)](../topics/cam-sort-by-tool-pt3.md). Run as `{"cmd": "cam_setup_sort_by_tool", …}`.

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

## Refusals and errors

- Needs the setup's toolpaths: refused when one fails, and on a lathe setup.
- Needs the setup's toolpaths (refused when one fails).

## In the reference

`cam_setup_sort_by_tool` `{"setup"}` sorts a mill setup's operations by tool, as one undo step, so the program changes tools fewer times. It never moves an operation ahead of one it depends on: an earlier operation that cuts where it cuts with another tool (each operation's footprint: the cells of a grid its cutting moves pass over, widened by the tool's radius; rapids left out), the operation a rest machining follows, and an earlier operation of its own tool (their order is kept). Nothing moves past an operation with manual G-code after it, a suppressed operation (its toolpath is not known) or a rest machining of the previous operations (which those are would change). A pattern's operations move together, every copy's cuts in their footprint. Each next operation is the earliest free to go that starts with the tool in the spindle, else the earliest free one, so an order already by tool stays as it is (no undo step). Needs the setup's toolpaths: refused when one fails, and on a lathe setup. Result: `changed`, `seconds_before` and `seconds_after` (when it changed: the program's run time as `cam_timeline` gives it, before and after, idea A4), `tool_changes` and `tool_changes_before` (each time the tool is not the one before, the first counted), `kept`: each operation left apart from the others of its tool, with `after` (the operation it stays after) and `why` (`cuts_there`, `rest`, `manual_code`, `suppressed`, `rest_previous`).

## Also described in

- [CAM: toolpath patterns (PT1)](../topics/cam-toolpath-patterns-pt1.md)
