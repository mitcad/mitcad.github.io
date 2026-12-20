# `cam_tools_place`

Gives a CAM machine with tools added as they would be, each keeping its number when free or taking the next free one, and the tools the machine cannot take with the reasons, without changing the design.

A query of [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md). Asked as `{"query": "cam_tools_place", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `machine` |  |  |  |  | (whole, as it is now) |
| `tools` |  |  |  |  | (as the machines keep them) |
| `reserved` |  |  |  |  | (numbers not to give) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "machine": {
    "id": "router",
    "machine": {
      "controller": "grbl",
      "name": "Router"
    },
    "tools": {
      "tools": []
    }
  },
  "query": "cam_tools_place",
  "reserved": [
    2
  ],
  "tools": [
    {
      "diameter": "6 mm",
      "flutes": 2,
      "name": "6 mm flat end mill",
      "number": 1,
      "shape": {
        "kind": "flat"
      }
    }
  ]
}
```

## Result

`{machine, placed: [{from, to, name}], left_out: [{number, name, reason}]}`: the tools added as they would be: a tool keeps its number when it is free, within the machine's slots (a lathe's turret stations, else 1 to 999) and not `reserved`, else takes the next free one above it; a lathe tool is left out on a milling machine ("it is a lathe tool and this machine takes milling tools only"), a milling tool on a lathe without live tools; a live tool's `mount` is dropped on a milling machine. Nothing is kept

## Also described in

- [CAM: posts, machines and tool libraries › CAM: machine and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md#cam-machine-and-tool-libraries)
