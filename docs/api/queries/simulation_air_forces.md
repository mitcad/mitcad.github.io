# `simulation_air_forces`

Gives a solved aerodynamics study's aircraft at any speed, angle of attack, sideslip and deflection of its control surfaces, without a new solve: the forces, moments and coefficients, the lift along the span and how close each part is to its stall, and the range in which the method holds.

A query of [Simulation studies: an aircraft's air forces in any flight](../topics/simulation-studies-an-aircrafts-air-forces-in-any-flight.md). Asked as `{"query": "simulation_air_forces", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "angle": 4,
  "controls": {
    "Elevator": -3
  },
  "query": "simulation_air_forces",
  "sideslip": 0,
  "speed": 10,
  "study": "Aerodynamics1"
}
```

## Refusals and errors

- Beyond it the query is refused in words, as before the solve (`Aerodynamics1: solve it first`) and after a change (`Aerodynamics1: it changed since it was solved: solve it again first`).

## In the reference

`simulation_air_forces` gives the aircraft of a solved aerodynamics study ("Simulation studies: aerodynamics of an aircraft") at any speed, angle of attack, sideslip and deflection of its control surfaces, for numbers and a picture that follow a slider. It needs no new solve: the study's matrix is kept in the session, and only the strips are brought to their sections' lift again, a million multiplications near the solved flight and at most about six million farther off. Results that came from the results folder work their matrix out once, with the first query.

```json
{"query": "simulation_air_forces", "study": "Aerodynamics1", "speed": 10, "angle": 4,
 "sideslip": 0, "controls": {"Elevator": -3}}
→ {"study": "Aerodynamics1", "speed": 10, "angle": 4, "sideslip": 0,
   "controls": {"Elevator": -3, "Ailerons": 0, "Rudder": 0},
   "coefficients": {"lift": 0.78, "drag": 0.047, "induced_drag": 0.023, "profile_drag": 0.024,
                    "body_drag": 0, "side": 0, "roll": 0, "pitch": 0.02, "yaw": 0},
   "forces": {"lift": 14.2, "drag": 0.86, "side": 0, "roll": 0, "pitch": 0.07, "yaw": 0},
   "lift_to_drag": 16.6, "load_factor": 2.4, "stall_margin": 0.29,
   "strips": [{"surface": "Wing", "at": [57, 0, -795], "stall_margin": 0.6, …}, …],
   "solved": {"speed": 8, "angle": 0.5, "sideslip": 0, "controls": {"Elevator": 0.7, …}},
   "range": {"angle": [-9, 13], "sideslip": [-15, 15], "speed": [1.6, 102], "deflection": [-25, 25]},
   "warnings": []}
```

- `speed` (m/s), `angle` and `sideslip` (degrees, the air from the right positive) and `controls`, each surface's deflection by its name (degrees: the trailing edge down, ailerons that roll to the right and a rudder that turns the nose to the right are positive). What is left out is as in the solved flight, `solved`; with nothing given the answer is the stored result.
- `coefficients` are by the wing's area, `roll` and `yaw` also by its span and `pitch` by its mean chord; `forces` are in N, their moments about the center of gravity in N·m. `side` points to the right, `roll` is to the right, `pitch` nose up, `yaw` nose to the right.
- `load_factor` is the lift in weights (null without a mass). `strips` are as in `simulation_results`; `stall_margin` is the least of theirs, below 0 when a part is past its stall, which `warnings` says too.
- `range` is where the method holds for this aircraft, for a slider's ends: `angle` from a little lift downward to just past the highest lift, `speed` from a Reynolds number of 20,000 to 0.3 times the speed of sound. Beyond it the query is refused in words, as before the solve (`Aerodynamics1: solve it first`) and after a change (`Aerodynamics1: it changed since it was solved: solve it again first`).

## Also described in

- [Simulation studies: aerodynamics of an aircraft](../topics/simulation-studies-aerodynamics-of-an-aircraft.md)
- [Simulation studies: experimental](../topics/simulation-studies-experimental.md)
