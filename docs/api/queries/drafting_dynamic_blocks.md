# `drafting_dynamic_blocks`

Lists a drawing's 2D drafting dynamic blocks: their nodes, the parameters (kind, name, label, value list) and actions MitCad decodes, the visibility states with the entities each shows, and for the block references given the visibility state and each parameter's value.

A query of [2D drafting › Dynamic blocks and external references › `drafting_dynamic_blocks`](../topics/2d-drafting.md#drafting_dynamic_blocks). Asked as `{"query": "drafting_dynamic_blocks", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "query": "drafting_dynamic_blocks",
  "references": [
    "2A0"
  ]
}
```

## In the reference

```json
{"query": "drafting_dynamic_blocks", "drawing": "D1", "references": ["2A0"]}
```

- `blocks`: each dynamic block (its block record's extension dictionary has `ACAD_ENHANCEDBLOCK`, an `ACAD_EVALUATION_GRAPH`): `block`, `name` (its `AcDbDynamicBlockTrueName`, else the block's), `guid`, `graph`, `read` (false: the nodes known by class only, for a DXF file or a drawing before R2010, whose layout no sample shows), `nodes` (the graph's, in its order: `handle`, `class`, `kind` `parameter`, `action`, `grip` or `other` by the class's ending, `name` (the first string), `strings`, the block's `entities` and the graph's other `nodes` it names), `visibility` (its visibility parameter: `node`, `name`, `label`, `description`, the `entities` it governs and its `states`, each with its `name`, `entities` and `nodes`), `parameters` and `actions` (those decoded: "Dynamic block values"), `kept` (the classes whose own data stays as stored, with counts).
- `references` (in the model space, or `sheet`'s paper space): for each handle given that is a dynamic block's reference, `reference`, `block` (the dynamic block), `name`, `representation` (the anonymous `*U` block it shows it as, tagged `AcDbBlockRepBTag`), `visibility_state` (from its `AcDbBlockRepresentation` records) and `values`.

The query looks at the drawing's objects, never at every entity.

## Also described in

- [2D drafting: a long multiline text panned › 2D drafting: a dynamic block's unread parameters](../topics/2d-drafting-a-long-multiline-text-panned.md#2d-drafting-a-dynamic-blocks-unread-parameters)
