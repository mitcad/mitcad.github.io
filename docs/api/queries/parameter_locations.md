# `parameter_locations`

Lists every parameter's direct uses with the model paths of each dimension and field use: the sketch, feature, body and component placements from child to parent, then the formulas and other uses. Nothing changes.

A query of [Parameter commands and queries › Parameters by model location](../topics/parameter-commands-and-queries.md#parameters-by-model-location). Asked as `{"query": "parameter_locations", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "parameter_locations"
}
```

## Result

`{parameters}`: one per parameter in the parameters' order, `{name, references}`. Read-only: no undo step, no recompute

## In the reference

```json
{"query": "parameter_locations"}
→ {"parameters": [{"name": "width", "references": [
     {"kind": "dimension", "owner": "Sketch1", "owner_type": "sketch",
      "field": "length", "slot": "dimensions[k3].length", "parameter": "d1",
      "own": true, "expression": "width", "component": "Peg",
      "paths": [[{"kind": "sketch", "uid": "F1", "name": "Sketch1", "occurrence": "O1/O2", "feature": "F1"},
                 {"kind": "feature", "uid": "F2", "name": "Extrude1", "occurrence": "O1/O2", "feature": "F2"},
                 {"kind": "body", "uid": "F2.b0", "name": "Pin", "occurrence": "O1/O2", "feature": "F2"},
                 {"kind": "component", "uid": "C2", "name": "Peg:1", "occurrence": "O1/O2"},
                 {"kind": "component", "uid": "C1", "name": "Asm:1", "occurrence": "O1"}]]},
     {"kind": "formula", "parameter": "depth", "expression": "width / 2", "paths": []}]},
   {"name": "free", "references": []}]}
```

## Also described in

- [Parameter commands and queries › Parameters by model location](../topics/parameter-commands-and-queries.md#parameters-by-model-location)
