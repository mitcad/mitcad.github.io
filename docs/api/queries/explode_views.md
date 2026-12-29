# `explode_views`

Lists the exploded views with their steps and the occurrences each step moves.

A query of [Exploded views › Explode view commands and queries](../topics/exploded-views.md#explode-view-commands-and-queries). Asked as `{"query": "explode_views", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "explode_views"
}
```

## Result

every view in the order added: `name`, `component`, `component_name`, `seconds` (the animation's length), `steps`: each with `index`, `id`, `instruction` (its number in [assembly instructions](../topics/assembly-instructions.md): 1 is the last step), `name` (shown), `own_name`, `note`, `occurrences` (`path`, `name`), `bodies` (`body`, `name`), `placed_bodies` when there are any (`body`, `occurrence`, `name`, `occurrence_name`), `distance`, `direction`, `angle`, `axis` (as kept, a geometry's `occurrence_name` too, and `resolved`: the unit direction it gives at the query in the component's coordinates, `flip` applied, left out when it cannot be found), `trails`, `point`, `seconds`

## Also described in

- [Exploded views › Explode view steps](../topics/exploded-views.md#explode-view-steps)
- [Exploded views › Exploded views in the design file and the application](../topics/exploded-views.md#exploded-views-in-the-design-file-and-the-application)
- [One step of an explode view](../topics/one-step-of-an-explode-view.md)
