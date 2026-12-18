# `deactivate_construction_set`

No construction set is active any more: new items go to their usual Browser folders.

A command of [Construction sets](../topics/construction-sets.md). Run as `{"cmd": "deactivate_construction_set", …}`.

## Fields

No fields besides `cmd`.

## Example

```json
{
  "cmd": "deactivate_construction_set"
}
```

## Result

name (the set that was active, or null).

Effect: no set is active any more; undo step `Deactivate Construction Set Guides`, none while no set is active; result `name` (the set that was active, or null)

## In the reference

In the application: the sets' rows before each component's Bodies folder in the Browser, New Construction Set on a component's row and in the Surface tab's Construct group with Deactivate Construction Set (app/COMMANDS.md "Construction Sets").

## Also described in

- [Construction sets](../topics/construction-sets.md)
