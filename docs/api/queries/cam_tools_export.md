# `cam_tools_export`

Gives the text of a file of a CAM machine's tools: a CSV or tab-separated table in millimetres, a MitCad tools file, or the machine file with its tools.

A query of [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md). Asked as `{"query": "cam_tools_export", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `machine` |  |  |  |  | (whole) |
| `numbers` |  |  |  |  | (the tools in this order; all when left out) |
| `format` |  |  |  |  | (`csv`, `tsv`, `tools`, `machine`) |
| `version` |  |  |  |  | (a machine file's) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "format": "csv",
  "machine": {
    "id": "router",
    "machine": {
      "controller": "grbl",
      "name": "Router"
    },
    "tools": {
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
  },
  "query": "cam_tools_export"
}
```

## Result

`{text}`: a CSV table (CR LF lines, fields with a comma, a quote or a line break quoted) or a tab-separated one, their headings with the units (`Diameter (mm)`, `Point Angle (deg)`, `Spindle Speed (rpm)`, `Feed (mm/min)`; a lathe's `Station`, `Kind`, `Holder Size (mm)` and its insert columns after), the values as the machine keeps them; a tools file; or the machine file with its `id`

## Also described in

- [CAM: posts, machines and tool libraries › CAM: machine and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md#cam-machine-and-tool-libraries)
