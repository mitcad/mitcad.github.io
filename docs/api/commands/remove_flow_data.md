# `remove_flow_data`

Removes the flow data of a component, with the sources no other block names. One undo step that recomputes nothing.

A command of [Flow data of components](../topics/flow-data-of-components.md). Run as `{"cmd": "remove_flow_data", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | no | The component, by uid or name; the design's root when left out |

## Example

```json
{
  "cmd": "remove_flow_data",
  "component": "C2"
}
```

## Result

component.

Effect: removes the block with the sources that no other block names; undo step `Remove Flow Data of Pump`; result `component`
