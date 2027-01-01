# Simulation: test flight

The aircraft of an aerodynamics study flies as a rigid body with six degrees of freedom: at 480 steps a second the air forces are summed over the strips of its wings and tail, each with its own speed, angle and section data, so that damping, stall and a bad balance follow from the design. The aircraft is the study's ("Simulation: aerodynamics of an aircraft"): its model is worked out from the bodies as they are, so a flight needs no solve before it. A flight changes nothing: not the design, not the study's results, not the undo history. A study of any other kind is refused (`Bracket cannot fly: only an aircraft study gives the air forces of a flight`).

A study keeps how its flight starts in `flight`, given to `add_simulation_study` and `edit_simulation_study` (the whole object replaces the study's; changing it keeps the results current; a study of another kind refuses it: `Bracket: only an aircraft study takes flight settings`):

| Field | Meaning | When left out |
|---|---|---|
| `height` | the center of gravity's start height over the ground, m (above 0, at most 1000) | 30 |
| `speed` | the start speed through the air, m/s (at most 100) | the speed at which the aircraft balances hands off |
| `wind_speed` | the steady wind 2 m over the ground, m/s; it grows with the height by the one-seventh power | 0 |
| `wind_direction` | where the wind blows from, degrees clockwise from the start heading: 0 a head wind, 90 from the right | 0 |
| `throttle` | the throttle at the start, 0 to 1: the share of the propeller study's rotation speed | 0 |
| `propeller` | the propeller study whose propeller pulls the aircraft; it must be solved | a glider: the throttle does nothing |

| Query | Fields | Result |
|---|---|---|
| `simulation_flight` | `study`, `seconds` (at most 600), `controls` (rows `{t, elevator, ailerons, rudder, throttle}` with growing `t`, straight between two rows; none: hands off), `every` (seconds between the states given, 0.1; at most 20,000 states), `start` (a `flight` object in place of the study's) | `trim` (null when the aircraft cannot be balanced, then `no_trim` says why), `states`, `events` (`stall`, `stall_end`, `ground` with its `speed`; each with its `time`), `end` (`reason`: `time`, `ground` or `broken`; `text`), `notes` |
| `simulation_flight_modes` | `study`, `start` | `trim`, `modes`, `stable`, `notes` |

- **Controls:** `elevator`, `ailerons` and `rudder` from -1 to 1: positive raises the nose, rolls to the right and turns the nose to the right. They are added to the trimmed elevator, so 0 goes on with the trimmed flight. `throttle` is the share of the propeller study's rotation speed; left out, the start's.
- **The propeller** pulls where its study's axis is in the design: its thrust and torque follow from the study's curves by the advance ratio, the airframe takes the torque's reaction, and its bodies' inertia makes it a gyroscope. Flown faster than it pulls it brakes, and with the throttle at 0 it stands still and brakes; one that turns freely or folds brakes less, which is left out (`notes` say so). It is refused when it pulls backwards. Its mass counts when its bodies are the aerodynamics study's too, or as an added mass.
- **A state:** `time` (s), `forward` and `right` (m, from the start along and across its heading), `height` (m), `roll`, `pitch`, `heading` (degrees), `speed` through the air and `climb_rate` (m/s), `angle_of_attack` and `sideslip` (degrees), `load_factor` (the lift in weights), `stalled` (the share of the wing and tail area past stall) and the `controls` as they are, the trim in them.
- **`trim`**, the steady straight flight: `speed` (m/s), `angle_of_attack` and `climb_angle` (degrees, negative in a glide), `elevator`, `throttle`, `neutral_point_behind` (mm behind the center of gravity; negative is unstable), `stalled`. It balances the lift, the thrust and the pitching: a running propeller's torque is not balanced and rolls the aircraft (`notes` say to which side).
- **`modes`**, the aircraft's own motions about it: `kind` (`fast_pitching`, `slow_pitching`, `side_swing`, `roll`, `spiral`), `text` (`The slow pitching motion: 4.6 s, halves in 7.1 s`; times under a second with two or three decimals), `period`, `time_to_half` and `time_to_double` (s; null when it has none) and `root` (its real and imaginary part, 1/s). `stable` is false when any but the spiral grows.
- **A motion's `shape`**, for a moving picture of it: the aircraft's way beside the steady flight, `forward`, `right` and `up` (m, along its own axes), and its turning, `roll` (to the right), `pitch` (nose up) and `yaw` (nose to the right) in degrees, each with an `amplitude` and a `phase` (degrees). At the time `t` each is `amplitude · e^(root[0] t) · cos(root[1] t + phase)`. The largest turning is 1° at phase 0 and the others are in proportion; the motion is a small one, so all six may be made larger or smaller together.
- An aircraft that cannot be balanced is refused in words (`hands off, the nose rises at every speed: move the center of gravity forward, or give a speed to start from`). With a `speed` it flies all the same. The center of gravity is named only when moving it gives a stable balance; else the answer is `no steady flight was found: give a speed to start from`.

```json
{"query": "simulation_flight", "study": "Aircraft1", "seconds": 20, "every": 0.5,
 "controls": [{"t": 0}, {"t": 2, "elevator": 0.3}, {"t": 3}],
 "start": {"height": 50, "wind_speed": 3}}
```

Limits, also in `notes`: rigid fixed-wing models at low speed; stall is quasi-steady, so stall and spin are indicative only and spins are not validated; the downwash is good to about 15 to 20 degrees of angle of attack; the air that moves with the wing is left out (told when it is above 10 % of the aircraft's mass); the air is the study's at every height (at 1000 m its speeds are about 5 % too low, by the standard atmosphere of ISO 2533); no ground effect, take-off, landing roll, propeller wash, gusts or thermals.
