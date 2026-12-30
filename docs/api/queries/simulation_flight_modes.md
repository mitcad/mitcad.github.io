# `simulation_flight_modes`

Gives the steady flight of an aircraft study's aircraft (speed, angle of attack, elevator, glide angle, how far the neutral point is behind the center of gravity) and its own motions about it: each one's period, the time in which it halves or doubles, and how the aircraft moves in it.

A query of [Simulation: test flight](../topics/simulation-test-flight.md). Asked as `{"query": "simulation_flight_modes", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `study` |  |  |  |  |  |
| `start` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "simulation_flight_modes",
  "study": "Aircraft1"
}
```

## Result

`trim`, `modes`, `stable`, `notes`

## Also described in

- [Simulation: experimental](../topics/simulation-experimental.md)
- [Linked wings](../topics/linked-wings.md)
