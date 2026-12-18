# `activate_construction_set`

Makes a construction set the active one, and its component the active component: new sketches, construction geometry and surface bodies of that component join it. The set active before is not any more.

A command of [Construction sets](../topics/construction-sets.md). Run as `{"cmd": "activate_construction_set", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The set |

## Example

```json
{
  "cmd": "activate_construction_set",
  "name": "Guides"
}
```

## Result

name, component.

Effect: the set becomes the active one and its component the active component; undo step `Activate Construction Set Guides`; result `name`, `component`

## In the reference

In the application: the sets' rows before each component's Bodies folder in the Browser, New Construction Set on a component's row and in the Surface tab's Construct group with Deactivate Construction Set (app/COMMANDS.md "Construction Sets").

## Also described in

- [Construction sets](../topics/construction-sets.md)
