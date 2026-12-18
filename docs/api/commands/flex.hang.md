# `flex.hang`

Lets a Flex item hang toward the design's direction of gravity: a session that changes nothing in the design until flex.hang_lock. Refused without a direction of gravity, or for an item without a route.

A command of [Hanging cables](../topics/hanging-cables.md). Run as `{"cmd": "flex.hang", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `flex` | string |  |  | yes | The Flex item (the feature's uid) |
| `damping` | number |  |  | no | How strongly the air holds it back, 0 to 1 (0.5 when left out) |
| `pins` | array of string |  |  | no | The nodes that stay where they are; left out: both ends and every node attached to a face, an edge, a point or a port |

## Example

```json
{
  "cmd": "flex.hang",
  "flex": "F7"
}
```

```json
{
  "cmd": "flex.hang",
  "damping": 0.6,
  "flex": "F7",
  "pins": [
    "n1",
    "n4"
  ]
}
```

## Result

the hanging item (flex, length, segment, at_rest, time, taut, grabbed, damping, polyline, normals, touching, nodes). model_reference {"section": "Hanging cables"}.

the hanging item (below); refused without a direction of gravity (`set the direction of gravity first`), for a feature that is not a Flex item, or an item without a route

## Refusals and errors

- the hanging item (below); refused without a direction of gravity (`set the direction of gravity first`), for a feature that is not a Flex item, or an item without a route
- Refused without a direction of gravity, or for an item without a route.

## In the reference

- **Pins.** Each node is a point of the chain (its ends the chain's ends). By default (`flex.hang` without `pins`) both ends are pinned, and so is every node attached to a face, an edge, a point or a port (a clip: it stays attached to what it is attached to; one whose attachment is lost stays where it was); only the nodes placed freely in space are let go. Given `pins` replace the default; any node can be pinned or let go (an end hangs free) with `flex.hang_set`. An end pinned on a port also holds the next point, so the item leaves along the port. Every other point is free.
- **Damping.** It settles as a real hose does, with a slight swing: the air holds every point back, as strongly as the session's `damping` says (0 to 1, 0.5 by default; given with `flex.hang`, changed with `flex.hang_set`, for a panel to set): its velocity falls by e^-(damping × 12) each second while it swings, and by up to e^-(damping × 48) as the whole chain slows below 30 times its rest speed (below), so that its last small swings die out (the default: 6 per second, a slight overshoot; it rests within about two seconds). 0 is no air at all: it swings on. Besides, whatever the damping, the item's own material damps its short wiggles (the rate of each joint's change of bend, by e^-60 a second; nothing of the chain's swing as a whole), and a push off an obstacle gives it no speed away from it (it does not bounce). The bending's constraint is the joint's vector x0 + x2 - 2 x1 with a vector of multipliers, so that a nearly straight joint puts no energy into the chain.

## Also described in

- [Hanging cables](../topics/hanging-cables.md)
