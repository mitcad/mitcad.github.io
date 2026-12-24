# `flex.hang_step`

Simulates the hanging item for a time, optionally with a point of it held by the pointer; changes only the session (no undo step).

A command of [Hanging cables › Hanging cable commands and query](../topics/hanging-cables.md#hanging-cable-commands-and-query). Run as `{"cmd": "flex.hang_step", …}`.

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

```json
{"cmd": "flex.hang", "flex": "F7", "pins": ["n1", "n4"], "damping": 0.6}
{"cmd": "flex.hang_step", "grab": {"point": [40, 0, 10], "target": [40, 20, 30]}}
{"cmd": "flex.hang_set", "length": 320}
{"cmd": "flex.hang_set", "restart": true}
```

The hanging item, points in the item's component's coordinates (as the `flex` query's):

## Also described in

- [Hanging cables › The hanging session](../topics/hanging-cables.md#the-hanging-session)
- [Hanging cables › Hanging cable commands and query](../topics/hanging-cables.md#hanging-cable-commands-and-query)
