# `cam_setup_sheet`

Gives a setup's sheet for the operator as one HTML page to print, in the setup's program units: the parts, the setup's facts, the design's version, the program's code, the tools in load order, the operations with speeds, feeds, depths and notes, and the pattern copies, without changing the design.

A query of [CAM: setups, operations and machines › CAM setup and operation queries](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-queries). Asked as `{"query": "cam_setup_sheet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  |  |
| `design` |  |  |  |  | (the design's name, to head the page) |
| `version` |  |  |  |  | (`{number, date}`: the design's version, named on every page) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "design": "Bracket",
  "query": "cam_setup_sheet",
  "setup": 1
}
```

## Result

`{title, html}`: the setup's sheet for the operator as one HTML page to print ([setup sheet](../topics/cam-the-setup-sheet.md)). Refused for a setup without a machine ("Choose a machine for the setup: the tools are in its tool library.")

## Refusals and errors

- Refused for a setup without a machine ("Choose a machine for the setup: the tools are in its tool library.")

## Also described in

- [CAM: the setup sheet](../topics/cam-the-setup-sheet.md)
- [The threads CAM reads from the design](../topics/the-threads-cam-reads-from-the-design.md)
- [CAM: the Sanity Check](../topics/cam-the-sanity-check.md)
