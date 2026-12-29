# `set_flow_data`

Sets the flow data of a component: what it tells about the flow of a liquid or a gas through it, in the place of the data it had. The block names the component's mount frames as its ends and gives the loss of each path between them by laws of five kinds: pipe (friction by diameter, length and roughness), local (a loss coefficient, or a bend or a change of diameter worked out from its shape), kv (a valve, by its position), curve (points of flow and pressure) and mover (a pump or a fan by its settings). Units are fixed: mm, degrees, m³/h, kPa, a pump's head in m, W. A value is a number or an expression of the design's parameters; points are written in the block or are rows of a design table picked by a key. Refused when a value cannot be worked out, an end has no mount frame, or the component's data are those of the design it is linked to or made from. One undo step that recomputes nothing.

A command of [Flow data of components](../topics/flow-data-of-components.md). Run as `{"cmd": "set_flow_data", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `data` | object |  |  | yes | The block: ends (an object by mount frame name, each with bore and the maker's mark), nodes and closed (lists of names), positions, paths (each id, from, to and laws in series; laws null when the loss is not known, an empty list when there is none), junctions, stores |
| `component` | string |  |  | no | The component, by uid or name; the design's root when left out |
| `sources` | object |  |  | no | Where values come from, by an id the block's laws name as source: each an object with text, and url, file, page, date when known. Merged into the design's sources; a null takes one out |

## Example

```json
{
  "cmd": "set_flow_data",
  "data": {
    "ends": {
      "end_a": {
        "bore": "Bore"
      },
      "end_b": {
        "bore": "Bore"
      }
    },
    "paths": [
      {
        "from": "end_a",
        "id": "main",
        "laws": [
          {
            "diameter": "Bore",
            "kind": "pipe",
            "length": "Length",
            "roughness": 0.045,
            "source": "handbook"
          }
        ],
        "to": "end_b"
      }
    ]
  },
  "sources": {
    "handbook": {
      "text": "Roughness of new welded steel pipe, a handbook's table"
    }
  }
}
```

## Result

the flow_data query's answer for the component.

Effect: sets the component's block in the place of what it had; undo step `Set Flow Data of Pump`, nothing recomputes; expressions are kept trimmed, with decimal points; refused in words: a value that cannot be worked out (`the path main: a value cannot be worked out: …`), an end without a mount frame (`the end end_c: there is no mount frame of its name`), a list that is not one, a path without an id or with one that is there already, a linked component, and a component made from a design with options that has flow data (`the flow data of … are those of the design it is made from; they change only there`); an unknown key or kind is kept; result the component's entry as the query gives it

## Refusals and errors

- sets the component's block in the place of what it had; undo step `Set Flow Data of Pump`, nothing recomputes; expressions are kept trimmed, with decimal points; refused in words: a value that cannot be worked out (`the path main: a value cannot be worked out: …`), an end without a mount frame (`the end end_c: there is no mount frame of its name`), a list that is not one, a path without an id or with one that is there already, a linked component, and a component made from a design with options that has flow data (`the flow data of … are those of the design it is made from; they change only there`); an unknown key or kind is kept; result the component's entry as the query gives it
- Refused when a value cannot be worked out, an end has no mount frame, or the component's data are those of the design it is linked to or made from.
