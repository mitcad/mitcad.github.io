# `cam_setup_sheet`

Gives a setup's sheet for the operator as one HTML page to print: machine, work zero and offset, stock, the tools in load order with stick-out and holder, the operations with speeds, times and notes, and the totals, without changing the design.

A query of [CAM: setups, operations and machines › CAM setup and operation queries](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-queries). Asked as `{"query": "cam_setup_sheet", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  |  |
| `design` |  |  |  |  | (the design's name, to head the page) |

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
