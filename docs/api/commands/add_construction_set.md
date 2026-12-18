# `add_construction_set`

Adds a named construction set to a component: a Browser group that collects the sketches, 3D sketches, construction geometry and surface bodies made in that component while the set is active. Organisation only: the items keep their component, timeline place and references. Activating it also activates its component. One undo step that recomputes nothing.

A command of [Construction sets](../topics/construction-sets.md). Run as `{"cmd": "add_construction_set", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `activate` | boolean |  | `true` | no | Make it the active set (and its component the active component) |
| `component` | string |  |  | no | Its component (uid or name); the active component when left out |
| `name` | string |  |  | no | Its name, unique in the design; the next free ConstructionSet<n> when left out |

## Example

```json
{
  "cmd": "add_construction_set",
  "name": "Guides"
}
```

## Result

name, component, active.

Effect: undo step `Add Construction Set Guides`; with `activate` the set becomes the active one (the set active before is not any more) and its component the active component; refused: a name another set has, a component linked from another file or around a design edited in place; result `name`, `component`, `active`

## Refusals and errors

- undo step `Add Construction Set Guides`; with `activate` the set becomes the active one (the set active before is not any more) and its component the active component; refused: a name another set has, a component linked from another file or around a design edited in place; result `name`, `component`, `active`
