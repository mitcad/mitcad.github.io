# `simulation_flight_modes`

Gives the steady flight of an aerodynamics study's aircraft (speed, angle of attack, elevator, glide angle, how far the neutral point is behind the center of gravity) and its own motions about it: each one's period, the time in which it halves or doubles, and how the aircraft moves in it.

A query of [Simulation studies: test flight](../topics/simulation-studies-test-flight.md). Asked as `{"query": "simulation_flight_modes", …}`.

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
  "study": "Aerodynamics1"
}
```

## Result

`trim`, `modes`, `stable`, `notes`

## Also described in

- [Simulation studies: experimental](../topics/simulation-studies-experimental.md)
