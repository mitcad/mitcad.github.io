# Gravity

The design's direction of gravity. It is for flexible items only: a Flex item's fixed length hangs its slack toward it (*Hanging slack* in [Flex](../topics/flex.md)), and a Flex item can be let hang ([Hanging cables](../topics/hanging-cables.md)).

## The direction of gravity

Stored in the design file (`gravity`, left out without one) and undone as any change: a unit vector in the design's coordinates and what it was taken from.

```json
{"gravity": {"direction": [0, 0, -1],
             "source": {"geometry": {"body": "F1.b0", "face": "F1:top"}, "occurrence": "O1",
                        "reverse": false}}}
```

- From a planar face or a plane (an origin plane, a construction plane, a fixed plane) gravity pulls against its normal; from an axis (an origin axis, a construction axis, a straight edge, a sketch line, a fixed axis) along it; `reverse` the other way. A face of another component is picked where an occurrence shows it (`occurrence`, its path from the root), as a joint origin is.
- Recompute reads the vector only: what it was taken from may change later without the design changing; the `gravity` query says what that gives now (`source_direction`), and `gravity.set` with it again takes it.

## Commands

| Command | Fields | Result |
|---|---|---|
| `gravity.set` | `direction` [x, y, z] (any length), or `geometry` (a reference) with `occurrence` (optional, the path it was picked at) and `reverse` (default false) | the `gravity` query's answer; undo step `Set Gravity` |
| `gravity.clear` |  | the same; undo step `Clear Gravity` |

| Query | Fields | Result |
|---|---|---|
| `gravity` |  | `direction` (null without one), `source`, `source_direction` (what the source gives at the marker now), `hanging` (the uid of the Flex item that hangs, null when none does) |

The app sets and clears the direction in the Let It Hang panel ("Hanging cables"); there is no tool of its own.

A Flex item that hangs while the direction changes (the Let It Hang panel's Direction From) goes on hanging and settles again toward the new direction, among the bodies as they are after the change; `gravity.clear` leaves no direction, so it is let go (put back as it was). The change is an undo step of its own all the same; undoing it, as any other change of the design, ends the hanging (*The session* in [Hanging cables](../topics/hanging-cables.md)).
