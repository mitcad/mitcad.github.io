# Gravity

The design's direction of gravity. It is for flexible items only: a Flex item's fixed length hangs its slack toward it ([Hanging slack](../topics/flex-items.md#hanging-slack)), and a Flex item can be let hang ([Hanging cables](../topics/hanging-cables.md)).

## The direction of gravity

Stored in the design file (`gravity`, left out without one) and undone as any change: a unit vector in the design's coordinates and what it was taken from.

```json
{"gravity": {"direction": [0, 0, -1],
             "source": {"geometry": {"body": "F1.b0", "face": "F1:top"}, "occurrence": "O1",
                        "reverse": false}}}
```

- From a planar face or a plane (an origin plane, a construction plane, a fixed plane) gravity pulls against its normal; from an axis (an origin axis, a construction axis, a straight edge, a sketch line, a fixed axis) along it; `reverse` the other way. A face of another component is picked where an occurrence shows it (`occurrence`, its path from the root), as a joint origin is.
- Recompute reads the vector only: what it was taken from may change later without the design changing; the `gravity` query says what that gives at the marker (`source_direction`), and `gravity.set` with it again takes it.

## Gravity commands and query

| Command | Fields | Result |
|---|---|---|
| `gravity.set` | `direction` [x, y, z] (any length, finite and not zero), or `geometry` (a [reference](../topics/references-to-geometry.md): a planar face, a plane or an axis) with `occurrence` (optional, the path it was picked at, from the root) and `reverse` (default false) | the `gravity` query's answer; undo step `Set Gravity`. Refused: both or neither of `direction` and `geometry` (`gravity.set takes a direction or a geometry`), `occurrence` or `reverse` with a `direction` (`occurrence and reverse go with a geometry, not a direction`), a zero or not finite vector (`the direction of gravity must be a finite vector that is not zero`) |
| `gravity.clear` |  | the same; undo step `Clear Gravity` |

| Query | Fields | Result |
|---|---|---|
| `gravity` |  | `direction` (null without one), `source` (null for a direction given as a vector), `source_direction` (what the source gives at the marker; null without a source or when it cannot be resolved there), `hanging` (the uid of the Flex item that hangs, null when none does) |

```json
{"cmd": "gravity.set", "direction": [0, 0, -1]}
{"cmd": "gravity.set", "geometry": "xy", "reverse": true}
```

The app sets and clears the direction in the Let It Hang panel ("Hanging cables"); there is no tool of its own.

A Flex item that hangs while the direction changes (the Let It Hang panel's Direction From) goes on hanging and settles again toward the new direction, among the bodies as they are after the change; `gravity.clear` leaves no direction, so it is let go (put back as it was). The change is an undo step of its own all the same; undoing it, as any other change of the design, ends the hanging ([The hanging session](../topics/hanging-cables.md#the-hanging-session)).
