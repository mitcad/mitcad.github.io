# `flex.hang_cancel`

Ends the hanging session and puts the item back as it was; the design does not change.

A command of [Hanging cables › Hanging cable commands and query](../topics/hanging-cables.md#hanging-cable-commands-and-query). Run as `{"cmd": "flex.hang_cancel", …}`.

## Fields

No fields besides `cmd`.

## Example

```json
{
  "cmd": "flex.hang_cancel"
}
```

## Result

cancelled (whether an item hung). model_reference {"section": "Hanging cables"}.

`cancelled`: whether an item hung; the item is put back as it was and the design is not changed

## Also described in

- [Hanging cables › The hanging session](../topics/hanging-cables.md#the-hanging-session)
