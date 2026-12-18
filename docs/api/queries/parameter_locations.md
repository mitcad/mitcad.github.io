# `parameter_locations`

Lists every parameter's direct uses with the model paths of each dimension and field use: the sketch, feature, body and component placements from child to parent, then the formulas and other uses. Nothing changes.

A query of [Parameters by model location](../topics/parameters-by-model-location.md). Asked as `{"query": "parameter_locations", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "parameter_locations"
}
```

## Result

`{parameters}`: one per parameter in the parameters' order, `{name, references}`

## In the reference

GitHub mitcad/: to follow shared parameters through a design, from a place of the model or from a parameter. The `parameter_locations` query gives every parameter's direct references at once, each dimension's and field's with the model paths it is in, so that Edit Parameters' two grouped views (app/COMMANDS.md, "Parameters grouped by model location or by name") are built from one answer. It only reads: no undo step, no recompute.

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

- [Parameters by model location](../topics/parameters-by-model-location.md)
