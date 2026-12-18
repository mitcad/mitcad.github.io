# `flex.hang_set`

Changes the hanging item's pins, length or damping (one or more of them); changes only the session (no undo step).

A command of [Hanging cables](../topics/hanging-cables.md). Run as `{"cmd": "flex.hang_set", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `damping` | number |  |  | no | How strongly the air holds it back, 0 to 1 |
| `length` | number | mm |  | no | The item's length, mm |
| `pins` | array of string |  |  | no | The nodes pinned; the others are let go |

## Example

```json
{
  "cmd": "flex.hang_set",
  "length": 320
}
```

```json
{
  "cmd": "flex.hang_set",
  "damping": 0.3,
  "pins": [
    "n1"
  ]
}
```

## Result

the hanging item (flex, length, segment, at_rest, time, taut, grabbed, damping, polyline, normals, touching, nodes). model_reference {"section": "Hanging cables"}.

the hanging item: a new length spreads the chain evenly along where it is now, its pinned points where they are; a new damping holds it back from the next step on. Refused with none of them (`flex.hang_set takes pins, a length, a damping or more of them`) and for a damping outside 0 to 1 (`the damping must be from 0 to 1, got 1.5`)

## Refusals and errors

- Refused with none of them (`flex.hang_set takes pins, a length, a damping or more of them`) and for a damping outside 0 to 1 (`the damping must be from 0 to 1, got 1.5`)

## In the reference

- **The chain.** Its centre line as points at even steps (a segment is twice the section's resting distance, at most half its bend radius, and there are at most 400 of them), as long as the item's route when it is let hang. The length stays as it is unless `flex.hang_set` sets it.
- **Pins.** Each node is a point of the chain (its ends the chain's ends). By default (`flex.hang` without `pins`) both ends are pinned, and so is every node attached to a face, an edge, a point or a port (a clip: it stays attached to what it is attached to; one whose attachment is lost stays where it was); only the nodes placed freely in space are let go. Given `pins` replace the default; any node can be pinned or let go (an end hangs free) with `flex.hang_set`. An end pinned on a port also holds the next point, so the item leaves along the port. Every other point is free.
- **Damping.** It settles as a real hose does, with a slight swing: the air holds every point back, as strongly as the session's `damping` says (0 to 1, 0.5 by default; given with `flex.hang`, changed with `flex.hang_set`, for a panel to set): its velocity falls by e^-(damping × 12) each second while it swings, and by up to e^-(damping × 48) as the whole chain slows below 30 times its rest speed (below), so that its last small swings die out (the default: 6 per second, a slight overshoot; it rests within about two seconds). 0 is no air at all: it swings on. Besides, whatever the damping, the item's own material damps its short wiggles (the rate of each joint's change of bend, by e^-60 a second; nothing of the chain's swing as a whole), and a push off an obstacle gives it no speed away from it (it does not bounce). The bending's constraint is the joint's vector x0 + x2 - 2 x1 with a vector of multipliers, so that a nearly straight joint puts no energy into the chain.
- **The session.** Runtime state of the document, as a preview is: the design does not change until the lock, and any change of it (an edit, an undo, another item let hang) ends the session, but `gravity.set`: with a new direction the item goes on hanging, awake, its gravity the new one and its obstacles the bodies as they are after the change, so that a panel can turn gravity while the item hangs; `gravity.clear` lets it go. No simulation ever runs in a recompute. `flex.hang_step`, `flex.hang_set` and `flex.hang_cancel` change only the session: they run without a design change's work (no policy, failures or warnings before and after, no comments' places, no `recomputed` or `error` in their answers), so that a step can run many times a second.

## Also described in

- [Hanging cables](../topics/hanging-cables.md)
