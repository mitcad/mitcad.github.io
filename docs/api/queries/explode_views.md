# `explode_views`

Lists the exploded views with their steps and the occurrences each step moves.

A query of [Exploded views](../topics/exploded-views.md). Asked as `{"query": "explode_views", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "explode_views"
}
```

## Result

every view in the order added: `name`, `component`, `component_name`, `seconds` (the animation's length), `steps`: each with `index`, `name` (shown), `own_name`, `occurrences` (`path`, `name`), `bodies` (`body`, `name`), `distance`, `direction`, `angle`, `axis` (as kept, a geometry's `occurrence_name` too, and `resolved`: the unit direction it gives now in the component's coordinates, `flip` applied, left out when it cannot be found), `trails`, `point`, `seconds`

## Refusals and errors

- A view of a component the file does not have, or a step of an occurrence not where its path says, is refused.

## In the reference

A step, in commands, in the `explode_views` query and in the design file:

**The design file** keeps the views in `explode_views` (`name`, `component` unless the root, `steps` as above, with uids), left out when there are none. A view of a component the file does not have, or a step of an occurrence not where its path says, is refused.

## Also described in

- [Exploded views](../topics/exploded-views.md)
