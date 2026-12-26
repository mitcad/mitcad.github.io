# `delete_parameter`

Deletes a user parameter; refused while something uses it (a feature, an expression, a drawing sketch's dimension, a drawing's dimensional constraint), naming each.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "delete_parameter", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The parameter by its name |

## Example

```json
{
  "cmd": "delete_parameter",
  "name": "w"
}
```

## Refusals and errors

- `name`; refused while something uses it, naming each (the `used_by` of `parameters`): a feature, another parameter, a binding, a dimension of a drawing sketch (`parameter Reach is used by a sketch dimension of the drawing Drawing1`), a drawing's dimensional constraint (`… by a dimensional constraint of the drawing Drawing1`), …
- Deletes a user parameter; refused while something uses it (a feature, an expression, a drawing sketch's dimension, a drawing's dimensional constraint), naming each.

## Also described in

- [Queries](../topics/queries.md)
- [Feature definitions › equation_curve](../topics/feature-definitions.md#equation_curve)
- [Exploded views › Explode views and edits of the design](../topics/exploded-views.md#explode-views-and-edits-of-the-design)
- [The user parameters of a linked skeleton](../topics/the-user-parameters-of-a-linked-skeleton.md)
- [Drawing sketches](../topics/drawing-sketches.md)
- [CAM: setups, operations and machines › Values, ids and messages](../topics/cam-setups-operations-and-machines.md#values-ids-and-messages)
- [Optimize Design: unused resources](../topics/optimize-design-unused-resources.md)
