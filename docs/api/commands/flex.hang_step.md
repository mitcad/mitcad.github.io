# `flex.hang_step`

Simulates the hanging item for a time, optionally with a point of it held by the pointer; changes only the session (no undo step).

A command of [Hanging cables](../topics/hanging-cables.md). Run as `{"cmd": "flex.hang_step", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `grab` | object |  |  | no | A point of the chain held by the pointer: where it took the chain and where the pointer is now; left out, it is let go |
| `seconds` | number |  | `0.0333` | no | The seconds to simulate (1/30 when left out, at most 10) |

## Example

```json
{
  "cmd": "flex.hang_step",
  "seconds": 0.5
}
```

```json
{
  "cmd": "flex.hang_step",
  "grab": {
    "point": [
      40,
      0,
      10
    ],
    "target": [
      40,
      20,
      30
    ]
  }
}
```

## Result

the hanging item (flex, length, segment, at_rest, time, taut, grabbed, damping, polyline, normals, touching, nodes). model_reference {"section": "Hanging cables"}.

the hanging item after the step. With `grab`, the chain's point nearest to `point` at the first step that has one is pulled to `target` (no faster than half the resting distance per substep, and not into a body) at this step and every step after that has a `grab`, whatever its `point`; a step without one lets it go. A pinned point that is dragged stays pinned where it is left

## In the reference

- **The session.** Runtime state of the document, as a preview is: the design does not change until the lock, and any change of it (an edit, an undo, another item let hang) ends the session, but `gravity.set`: with a new direction the item goes on hanging, awake, its gravity the new one and its obstacles the bodies as they are after the change, so that a panel can turn gravity while the item hangs; `gravity.clear` lets it go. No simulation ever runs in a recompute. `flex.hang_step`, `flex.hang_set` and `flex.hang_cancel` change only the session: they run without a design change's work (no policy, failures or warnings before and after, no comments' places, no `recomputed` or `error` in their answers), so that a step can run many times a second.

## Also described in

- [Hanging cables](../topics/hanging-cables.md)
