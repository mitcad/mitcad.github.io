# `simulation_surfaces`

Gives the aircraft MitCad finds on an aircraft study's bodies, before any solve: its axes, each wing, tailplane and fin with its measures, sections and twist, the control surfaces with their ends and hinges, the fuselage, and the mass, center of gravity and inertia, with what to check in words.

A query of [Simulation: aerodynamics of an aircraft](../topics/simulation-aerodynamics-of-an-aircraft.md). Asked as `{"query": "simulation_surfaces", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "simulation_surfaces",
  "study": "Aircraft1"
}
```

## Refusals and errors

- A study of another kind refuses it.
- What is no wing is refused in words: bodies that are not closed, pieces above each other, no thin trailing edge, a direction of flight that cannot be told.
- What the chosen source cannot tell is refused in words, and `notes` say when the trained model does not know an outline.

## In the reference

A study of the kind `aerodynamics`, called **Aircraft** in the app, tells how a modelled fixed-wing model aircraft flies: the stall speed and where the wing stalls first, level flight and the glide by speed, the neutral point and the stability margin, the curves by angle of attack, the control surfaces' effect, and the lift along the span. MitCad reads the wing, the tail and the fin off the study's bodies itself: span, chord, twist, sweep, dihedral and the section at each place. The bodies may be solids or meshes, hollow or with ribs inside: only their outside counts. It needs no support, load or mesh; the materials give the mass.

```json
{"cmd": "add_simulation_study", "kind": "aerodynamics", "bodies": ["Battery"],
 "aerodynamics": {
   "surfaces": [{"name": "Wing", "role": "wing", "bodies": ["Wing"]},
                {"name": "Tailplane", "role": "tailplane", "bodies": ["Tail"]},
                {"name": "Fin", "role": "fin", "bodies": ["Fin"]}],
   "controls": [{"name": "Elevator", "kind": "elevator", "surface": "Tailplane", "bodies": ["Elevator"]},
                {"name": "Ailerons", "kind": "aileron", "surface": "Wing",
                 "from": 0.55, "to": 0.95, "hinge": 0.75}],
   "fuselage": ["Fuselage"], "speed": 9}}
```

A body is given by its uid or name, or as `{body, occurrence}`. One that `aerodynamics` names and the study does not have joins the study; the study's other bodies (a battery, a motor) count in the mass only. The whole object replaces the study's in `edit_simulation_study`. A study of another kind refuses it.

| Field | Meaning | When left out |
|---|---|---|
| `surfaces` | each `name`, `role` (`wing`, `tailplane`, `fin`) and `bodies`, without its control surfaces, or `wing` | no wing: Check says so |
| `surfaces[].wing` | the Wing or the Wing Structure it takes its shape from ([an aircraft linked to its wing](../topics/linked-wings.md)); null: none | read off its `bodies` |
| `surfaces[].mirror` | only one half is modelled, the other is its mirror image (it counts in the mass too) | false |
| `surfaces[].stations` | values typed over the ones read: `at` from the root (0) to the tip (1), `chord` (mm), `twist` (degrees, nose up) | as read |
| `surfaces[].section` | a table of the section's `reynolds`, `angle` (degrees), `lift`, `drag` and `moment` coefficients; on a swept wing those of the section across the sweep | from the outlines by `section_source` |
| `surfaces[].section_source` | what gives the sections' coefficients from the outlines: `model`, a trained model, or `estimate`, formulas fitted to measured airfoils | `model` for a wing, `estimate` for a tailplane and a fin |
| `controls` | each `name`, `kind` (`elevator`, `aileron`, `rudder`, or `flap`: both sides go together, and neither the balance nor a pilot's stick moves it), its `surface`, and its `bodies` (one, or the left and the right one) or `from`, `to` and `hinge` | none, or those of the linked Wing Structure |
| `controls[].from`, `to`, `hinge` | its ends from the root (0) to the tip (1) and the hinge's place along the chord (0.3 to 0.98; 0: the whole section turns) | read off its bodies: the gap is the hinge |
| `fuselage` | its bodies | none: a warning says what is missing |
| `forward`, `up` | directions in the design's coordinates | found: the tail lies behind the wing, the fin stands up, else by the wing's section |
| `speed` | m/s, up to 100 | the flight with the highest lift-to-drag ratio |
| `height`, `temperature` | above the sea, m, and the air's there, °C | 0 and 15 |
| `mass` | the whole flying aircraft, kg; the bodies are counted heavier or lighter to match it | the bodies' by their materials, and the added masses |
| `center_of_gravity` | in the design's coordinates (mm) | from the masses |
| `added_masses` | what is not modelled: `name`, `mass` (kg), `at` (mm) | none |
| `rough_surface` | the skin is rough from the nose on, as a 3D printed one: more drag; the highest lift stays a smooth wing's, and `warnings` say that the real stall speed can be 10 to 20 % higher | false |
| `extra_drag_area` | the drag of a landing gear or wires as an area, mm² | 0 |
| `target_margin` | the stability margin wanted, by the mean chord (0 to 0.5), for the results' `balance_advice`; it changes no result and keeps them current | 0.1 |

`simulation_surfaces` gives the aircraft as read, before any solve:

```json
{"query": "simulation_surfaces", "study": "Aircraft1"}
→ {"study": "Aircraft1",
   "axes": {"forward": [-1, 0, 0], "right": [0, 1, 0], "up": [0, 0, 1], "origin": [0, 0, 0]},
   "surfaces": [{"name": "Wing", "role": "wing", "span": 1600, "area": 297131, "aspect_ratio": 8.62,
                 "mean_chord": 187.0, "sweep": 1.1, "dihedral": 5, "mirrored": true, "section_data": "model",
                 "stations": [{"at": 0, "leading_edge": [0, 0, 0], "chord": 200, "twist": 2,
                               "thickness": 0.1, "camber": 0.04, "outline": [[1, 0], …],
                               "typed": {"chord": false, "twist": false}}, …],
                 "linked": null, "notes": []}, …],
   "controls": [{"name": "Elevator", "kind": "elevator", "surface": "Tailplane",
                 "from": 0, "to": 1, "hinge": 0.7}, …],
   "fuselage": {"length": 900, "volume": 2540000, "fineness": 15},
   "mirrored_bodies": [],
   "balance": {"mass": 0.6, "center_of_gravity": [75, 0, 0], "inertia": [[…], …], "notes": []},
   "notes": []}
```

Lengths are in mm, areas in mm², angles in degrees; `thickness` and `camber` are shares of the chord, `outline` the section with its chord from 0 to 1, `section_data` where the sections' coefficients come from (`table`, `model` or `estimate`), `mirrored_bodies` the bodies (`body`, and `occurrence` when the study names one) of the surfaces with `mirror`, which the aircraft has a second time, mirrored in the plane through `axes.origin` across `axes.right`, `inertia` in kg·m² about the center of gravity along aft, right and up. `notes` say in words what to check. What is no wing is refused in words: bodies that are not closed, pieces above each other, no thin trailing edge, a direction of flight that cannot be told.

`solve_simulation_study` calculates it (with `cache` and `report`; it has no mesh to write with `vtk`), `simulation_check` names a missing wing and bodies that are gone, and `simulation_results` gives:

- `mass`, `center_of_gravity`, `inertia`, `density` (of the air), `speed` (the speed the stability, the curves by angle and the strips belong to), `reference` (the wing's `area`, `span` and mean `chord`) and `axes`;
- `stall`: `speed`, `lift` (the highest lift coefficient of the balanced aircraft), `angle`, `first` (where the wing stalls first, in words) and `elevator_ends` (the elevator's largest deflection, 25°, ends slow flight before the wing stalls);
- `level` (at `speed`) and `best_glide` (with the highest lift-to-drag ratio), and `speeds`, a row for each of up to 16 speeds: `speed`, `angle`, `elevator` (degrees, trailing edge down positive), `drag` (N: the thrust level flight needs), `lift_to_drag`, `sink_rate` and `glide_angle` without thrust, and `used`, the most any section uses of its highest lift;
- `neutral_point` (in the design), `ahead_of_neutral_point` (mm the center of gravity lies in front of it), `stability_margin` (the same by the mean chord), `stable`, `fuselage_margin` (what the fuselage takes from it) and `usual_center`, the foremost and the rearmost center of gravity that model aircraft usually fly well with (a margin of 15 and 5 %);
- `section_data`, for each `surface` the `source` of its sections' coefficients: `model`, `estimate` or `table`;
- `neutral_spread`, how far the neutral point is uncertain: the same flight with every section by the trained model (`by_model`) and with every one by the estimate (`by_estimate`), the `front` and the `rear` one of these and of `neutral_point` (all in the design), and how far these are `apart` (mm). Null when they lie within 3 % of the mean chord. Else `warnings` say so, and `usual_center` and `balance_advice` are counted from the `front` one, the safe side;
- `balance_advice`, what gives the study's `target_margin`: `center_of_gravity`, where it must be (in the design), and `aft`, how far toward the tail that is (mm; toward the nose negative); `move_mass`, the added mass to move, with its `name`, `mass`, `aft` (mm) and its place then, `to`: the one named battery, else the heaviest that stays between the fuselage's ends; `enough` (false when no single added mass is enough, null when nobody can tell: no added mass, or no fuselage); and all of it in words in `text`, with a `note` when it is counted from the front one of several neutral points. Null without a mass and when the results are not current;
- `angles`: by `angle` of attack until past the stall, the coefficients `lift`, `induced_drag`, `profile_drag`, `body_drag`, `drag` and `moment` (about the center of gravity, nose up), and `lift_to_drag`;
- `derivatives` (per radian) and `controls` (each one's `lift`, `side`, `roll`, `pitch` and `yaw` for a degree; roll to the right and yaw with the nose to the right are positive);
- `flight` and `at_stall`: their `speed`, `angle` and `strips`, each with its `surface`, `at` (in the design), `width`, `chord`, `lift_per_span` (N/m), `lift`, `drag`, `moment`, `angle`, `reynolds`, `stall_margin` (the part of its highest lift it has left) and `trusted`;
- `notes`, `warnings` (what makes these numbers less sure, or an aircraft that is not stable or cannot be balanced) and `limits`, what the method leaves out, in words.

`simulation_field` colors the wing, the tail and the fin by `stall_margin` (the default), `section_lift` or `lift_per_span`, with `load_case` `flight` (the default) or `stall`; the bodies without a value are apart in `plain` (`points`, `triangles`). A surface with `mirror` has both halves here, the one that is not modelled as the other's mirror image. Its `along` gives three numbers for each point: the places in the results' `strips` of the two strips it lies between and the share of the way from the first to the second, so that the strips of `simulation_air_forces` color the same points in another flight. `simulation_studies` gives a solved study's `aerodynamics_results` (`stall_speed`, `lift_to_drag`, `stability_margin`, `current`). The results folder keeps them in `<key>.aero.json`, counted and cleared with the other results; the key follows the shapes, their places, their densities and the study's values, not its name.

**Method.** A vortex lattice over all surfaces, solved once; each strip is then corrected until it carries the lift its own section has at its angle and its Reynolds number, so that the drag of the sections, the stall, the balance and the stability come out of one calculation. The fuselage adds its friction, the suction behind its end where that is cut off, and what it takes from the stability. Each section's lift, drag and moment over every angle come from its own outline or the table given. On a swept wing the outline, cut along the flight, is taken as the air across the sweep meets it: thicker and more bent by 1/cos of the sweep, at most as for 45 degrees. The coefficients come by a trained model for a wing and by an estimate for a tailplane and a fin, whose thin symmetric sections it gives better, unless a surface's `section_source` says otherwise. What the chosen source cannot tell is refused in words, and `notes` say when the trained model does not know an outline. The trained model is NeuralFoil (P. Sharpe, MIT licence): its released numbers, evaluated by MitCad's own code.

Limits, also in `limits`: an estimate for fixed-wing models in air up to the first stall, below 0.3 times the speed of sound, with rigid wings; whole aircraft were not compared with measurements. Against measured airfoils at model sizes the sections' drag was about 10 % off and their highest lift about 0.1 too high, so the real stall speed can be higher than told, by about 5 % with sections of 4 to 6 % camber and 10 to 15 % with little or none: the unsafe side. Against large measured wings the highest lift came out 7 to 23 % too high, the most with sections over 18 % thick (`notes` say so), and the lift-to-drag ratio 5 to 15 % too high. The lift of thin symmetric sections at small angles, as in a tail, is less sure, and the neutral point with it: on a glider of 1.6 m it lies at 80 mm with every section by the trained model, at 112 mm by the estimate and at 99 mm with the usual sources (`neutral_spread`). The estimate puts the drag about 30 % too high and the highest lift about 0.14 too low. Below a Reynolds number of 60,000 (the estimate: 100,000) the drag and the stall are uncertain, below 20,000 there is no result. A wing swept by more than 15 degrees without a tailplane balances at less lift in reality than told, up to about 30 % faster; `warnings` say so. The control surfaces count as sealed at the hinge: with an open gap of 1 % of the chord about 76 % of their effect is left (Sears, NACA, 1941). The fuselage counts as smooth, and as laminar below a Reynolds number of 500,000 unless `rough_surface` is on: wing joints, hatches and a rough skin can make its friction up to 2.5 times as large. Left out: the propeller's stream, the ground, the flow where wing and fuselage meet, flutter.

## Also described in

- [Linked wings](../topics/linked-wings.md)
