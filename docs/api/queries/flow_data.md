# `flow_data`

Gives a component's flow data, of an occurrence's component or of all the design uses, as written and with the values its row and options give: its ends, the laws of its paths, junctions and stores, and what is not calculated with why.

A query of [Flow data of components](../topics/flow-data-of-components.md). Asked as `{"query": "flow_data", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` |  |  |  |  | (uid or name) or `occurrence` (its component's), or neither |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "component": "C2",
  "query": "flow_data"
}
```

## Result

the component's entry (refused without flow data: `… has no flow data`); without fields `components`, the entries of all that the design uses, each component once

## Refusals and errors

- the component's entry (refused without flow data: `… has no flow data`); without fields `components`, the entries of all that the design uses, each component once
