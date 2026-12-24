# `simulation_flight`

Flies the aircraft of an aerodynamics study by control inputs over time (elevator, ailerons, rudder, throttle) and gives its states (place, attitude, speed, height, angle of attack), the stalls and the touch of the ground, and why the flight ended. The design is not changed.

A query of [Simulation studies: test flight](../topics/simulation-studies-test-flight.md). Asked as `{"query": "simulation_flight", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `study` |  |  |  |  |  |
| `seconds` |  |  |  |  | (at most 600) |
| `controls` |  |  |  |  | (rows `{t, elevator, ailerons, rudder, throttle}` with growing `t`, straight between two rows; none: hands off) |
| `every` |  |  |  |  | (seconds between the states given, 0.1; at most 20,000 states) |
| `start` |  |  |  |  | (a `flight` object in place of the study's) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "controls": [
    {
      "t": 0
    },
    {
      "elevator": 0.3,
      "t": 2
    },
    {
      "t": 3
    }
  ],
  "every": 0.5,
  "query": "simulation_flight",
  "seconds": 20,
  "start": {
    "height": 50,
    "wind_speed": 3
  },
  "study": "Aerodynamics1"
}
```

## Result

`trim` (null when the aircraft cannot be balanced, then `no_trim` says why), `states`, `events` (`stall`, `stall_end`, `ground` with its `speed`; each with its `time`), `end` (`reason`: `time`, `ground` or `broken`; `text`), `notes`

## Refusals and errors

- A study keeps how its flight starts in `flight`, given to `add_simulation_study` and `edit_simulation_study` (the whole object replaces the study's; changing it keeps the results current; a study of another kind refuses it: `Bracket: only an aerodynamics study takes flight settings`):

## In the reference

A study keeps how its flight starts in `flight`, given to `add_simulation_study` and `edit_simulation_study` (the whole object replaces the study's; changing it keeps the results current; a study of another kind refuses it: `Bracket: only an aerodynamics study takes flight settings`):

```json
{"query": "simulation_flight", "study": "Aerodynamics1", "seconds": 20, "every": 0.5,
 "controls": [{"t": 0}, {"t": 2, "elevator": 0.3}, {"t": 3}],
 "start": {"height": 50, "wind_speed": 3}}
```

Limits, also in `notes`: rigid fixed-wing models at low speed; stall is quasi-steady, so stall and spin are indicative only and spins are not validated; the downwash is good to about 15 to 20 degrees of angle of attack; the air that moves with the wing is left out (told when it is above 10 % of the aircraft's mass); the air is the study's at every height (at 1000 m its speeds are about 5 % too low, by the standard atmosphere of ISO 2533); no ground effect, take-off, landing roll, propeller wash, gusts or thermals.

## Also described in

- [Simulation studies: test flight](../topics/simulation-studies-test-flight.md)
- [Simulation studies: experimental](../topics/simulation-studies-experimental.md)
