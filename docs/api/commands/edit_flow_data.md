# `edit_flow_data`

Changes keys of a component's flow data: each key of changes (ends, nodes, closed, positions, paths, junctions, stores) takes the place of the block's own whole, a null takes it out, and what is left out stays. Refused as set_flow_data is, and for a component without flow data. One undo step that recomputes nothing.

A command of [Flow data of components](../topics/flow-data-of-components.md). Run as `{"cmd": "edit_flow_data", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `changes` | object |  |  | no | The block's keys with their new values |
| `component` | string |  |  | no | The component, by uid or name; the design's root when left out |
| `sources` | object |  |  | no | Where values come from, by an id the block's laws name as source: each an object with text, and url, file, page, date when known. Merged into the design's sources; a null takes one out |

## Example

```json
{
  "changes": {
    "ends": {
      "end_a": {
        "bore": 20
      },
      "end_b": {
        "bore": 25
      }
    }
  },
  "cmd": "edit_flow_data",
  "component": "C2"
}
```

## Result

the flow_data query's answer for the component.

Effect: changes these keys whole, what is left out stays; undo step `Edit Flow Data of Pump` (none when nothing changes); refused as `set_flow_data` is, and for a component without flow data (`… has no flow data`); result the entry

## Refusals and errors

- changes these keys whole, what is left out stays; undo step `Edit Flow Data of Pump` (none when nothing changes); refused as `set_flow_data` is, and for a component without flow data (`… has no flow data`); result the entry
- Refused as set_flow_data is, and for a component without flow data.
