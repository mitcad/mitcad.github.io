# `flex.hang_lock`

Locks the hanging item where it rests: an ordinary Flex item again, one undo step.

A command of [Hanging cables › Hanging cable commands and query](../topics/hanging-cables.md#hanging-cable-commands-and-query). Run as `{"cmd": "flex.hang_lock", …}`.

## Fields

No fields besides `cmd`.

## Example

```json
{
  "cmd": "flex.hang_lock"
}
```

## Result

flex, nodes, length, warnings and deviation (mm, the farthest the chain is from the route through the nodes). model_reference {"section": "Hanging cables"}.

as the `flex.*` commands (`flex`, `nodes`, `length`, `warnings`) and `deviation` (mm: the farthest the chain is from the route through the nodes); one undo step `Edit Flex1`. Refused (the item still hangs) when the kept nodes are not a valid item or the item is not made whole along them ([Locking a hanging cable](../topics/hanging-cables.md#locking-a-hanging-cable))

## Refusals and errors

- Refused (the item still hangs) when the kept nodes are not a valid item or the item is not made whole along them ([Locking a hanging cable](../topics/hanging-cables.md#locking-a-hanging-cable))

## Also described in

- [Hanging cables › The hanging session](../topics/hanging-cables.md#the-hanging-session)
