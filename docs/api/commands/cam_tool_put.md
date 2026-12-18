# `cam_tool_put`

Puts a tool into a machine's tool library, replacing the tool of its number.

A command of [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md). Run as `{"cmd": "cam_tool_put", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `machine` | string |  |  | yes | The machine's id |
| `tool` | object | mm |  | yes | The tool; lengths and angles as values with units (model_reference {"section": "CAM: setups, operations and machines"}). Milling tools on a mill, lathe tools on a lathe: the number is then the turret station (1 to 99), diameter the holder's size (a boring bar's diameter), flute_length the deepest the insert cuts (4 mm, a grooving insert's 5, a parting blade's 25 when left out), length the overhang (model_reference {"section": "CAM: turning on a lathe"}) |

## Example

```json
{
  "cmd": "cam_tool_put",
  "machine": "router",
  "tool": {
    "cutting": {
      "feed": 1200,
      "plunge_feed": 300,
      "spindle_rpm": 18000
    },
    "diameter": 6,
    "flutes": 2,
    "name": "6 mm flat",
    "number": 1,
    "shape": {
      "kind": "flat"
    }
  }
}
```

```json
{
  "cmd": "cam_tool_put",
  "machine": "lathe",
  "tool": {
    "diameter": "20 mm",
    "number": 2,
    "shape": {
      "kind": "parting",
      "width": "3 mm"
    }
  }
}
```

## Result

tool (as kept, in mm and degrees).

`{"tool"}` as kept, in mm and degrees; replaces the tool of its number; undo `Set CAM Tool`

## Also described in

- [Router Edge and router bits](../topics/router-edge-and-router-bits.md)
- [Router Edge milling](../topics/router-edge-milling.md)
- [CAM: turning on a lathe](../topics/cam-turning-on-a-lathe.md)
- [CAM: live tools on a lathe's C axis](../topics/cam-live-tools-on-a-lathes-c-axis.md)
- [CAM: the Y axis, the B head and the sub-spindle](../topics/cam-the-y-axis-the-b-head-and-the-sub-spindle.md)
- [CAM: a turning tool's insert and holder](../topics/cam-a-turning-tools-insert-and-holder.md)
- [CAM: posts of your own and the changed lines of a repeat post](../topics/cam-posts-of-your-own-and-the-changed-lines-of-a-repeat-post.md)
- [CAM: a lathe tool's own offset number](../topics/cam-a-lathe-tools-own-offset-number.md)
- [CAM: machine libraries edited in place and tool tables](../topics/cam-machine-libraries-edited-in-place-and-tool-tables.md)
