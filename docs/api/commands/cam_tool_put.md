# `cam_tool_put`

Puts a tool into a machine's tool library, replacing the tool of its number.

A command of [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md). Run as `{"cmd": "cam_tool_put", …}`.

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

## Refusals and errors

- `machine`, `tool`: `{number (1-999), name, shape, diameter, shank_diameter, flute_length (three diameters when left out), length (the stick-out; the flute length and 5 mm when left out), flutes, holder, cutting: {spindle_rpm, feed, plunge_feed} (a feed a length per minute), cutting_data ([{material, spindle_rpm, feed, plunge_feed}] in rpm and mm/min, as `cam_cutting_calculate` gives a tool's `row`; left out, the tool it replaces keeps its own), neck: {diameter, length}, tool_material ("hss" | "cobalt" | "carbide" | "insert"), catalog: {vendor, part_number, notes}, insert, min_bore (the smallest bore, a diameter, a boring bar or an inside grooving or threading tool goes into; refused on other tools), offset}`, lengths and angles as values with units.

## Also described in

- [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md)
- [CAM: turning on a lathe › Lathe tools](../topics/cam-turning-on-a-lathe.md#lathe-tools)
- [CAM: a turning tool's insert and holder](../topics/cam-a-turning-tools-insert-and-holder.md)
- [CAM: a lathe tool's own offset number](../topics/cam-a-lathe-tools-own-offset-number.md)
- [CAM: live tools on a lathe's C axis](../topics/cam-live-tools-on-a-lathes-c-axis.md)
- [CAM: tool shapes, holders, machine tables and fixtures](../topics/cam-tool-shapes-holders-machine-tables-and-fixtures.md)
- [Router Edge: `router_edge` › Router bits](../topics/router-edge-router_edge.md#router-bits)
- [CAM: the stock is a material of the design](../topics/cam-the-stock-is-a-material-of-the-design.md)
