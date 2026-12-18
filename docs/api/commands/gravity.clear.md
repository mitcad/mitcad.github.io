# `gravity.clear`

Takes the design's direction of gravity away; an item that hangs is let go (put back as it was).

A command of [Gravity › Commands](../topics/gravity.md#commands). Run as `{"cmd": "gravity.clear", …}`.

## Fields

No fields besides `cmd`.

## Example

```json
{
  "cmd": "gravity.clear"
}
```

## Result

as the gravity query. model_reference {"section": "Gravity"}.

the same; undo step `Clear Gravity`

## In the reference

A Flex item that hangs while the direction changes (the Let It Hang panel's Direction From) goes on hanging and settles again toward the new direction, among the bodies as they are after the change; `gravity.clear` leaves no direction, so it is let go (put back as it was). The change is an undo step of its own all the same; undoing it, as any other change of the design, ends the hanging (*The session* in [Hanging cables](../topics/hanging-cables.md)).

## Also described in

- [Gravity › Commands](../topics/gravity.md#commands)
- [Hanging cables](../topics/hanging-cables.md)
