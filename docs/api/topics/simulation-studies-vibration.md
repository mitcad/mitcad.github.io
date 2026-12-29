# Simulation studies: vibration

A study of `kind` `vibration`, **Vibration** in the app, tells how strongly its bodies shake and how large their stress gets while loads swing, or while the supports shake, over a range of frequencies (a harmonic response); or what a random shaking of the supports does (a random vibration). The bodies, materials (with a density), supports, bonded contacts, point masses and mesh are the study's own, as a modal study's are.

```json
{"cmd": "add_simulation_study", "kind": "vibration", "bodies": ["Bracket"],
 "supports": [{"name": "Base", "faces": ["F1:side3"], "type": "fixed"}],
 "vibration": {
   "shaking": {"type": "supports", "direction": [0, 0, 1], "motion": "acceleration", "size": 5},
   "from": 10, "to": 500, "damping": 0.02, "mode_damping": [{"mode": 1, "damping": 0.01}]}}
```

| Field of `vibration` | What it holds |
|---|---|
| `shaking` | what shakes the bodies, by its `type` below; the loads by default |
| `from`, `to` | the range of frequencies, Hz; 10 and 1000 by default. A random shaking has its spectrum's |
| `damping` | the share of critical damping of every mode, 0.0001 to 0.5; 0.02 by default |
| `mode_damping` | modes with a share of their own, `{mode, damping}`; mode 1 is the lowest |

| `type` of `shaking` | What shakes | Fields |
|---|---|---|
| `loads` | every force, pressure, moment, remote and bearing load of the study, at the same frequency, between its size and its opposite | `phases`: `{load, phase}`, how many degrees that load is ahead |
| `supports` | all supports together, with the same amplitude at every frequency | `direction`, `size`, and `motion`: `acceleration` (g, the default), `displacement` (mm) or `speed` (mm/s) |
| `random` | all supports together, at random | `direction`, `spectrum`: 2 to 200 points `[Hz, g²/Hz]` with rising frequencies, straight between them on logarithmic scales |

Usual shares of critical damping: one piece of metal 0.002 to 0.01, bolted or riveted metal 0.02 to 0.05, printed or molded plastic 0.01 to 0.04. At a natural frequency the result follows it directly: half the damping doubles it.

In `edit_simulation_study` the whole object replaces the study's; a renamed load keeps its phase. Another kind refuses it (`only a vibration study takes a shaking`). `simulation_check` tells what is missing: supports, a load that swings, and loads that do not swing (gravity, rotation, a liquid, a propeller's load). Its `notes` name the loads that are not used while the supports shake.

`solve_simulation_study` and `simulation_results` give `analysis` `vibration` and no `cases`; `vibration` holds:

- `verdict` in words (`The stress is the largest at 209 Hz, a natural frequency (mode 1): 34 % of the yield strength`), `safety_factor` (the yield strength over the largest stress; null without a yield strength), `shaking`, `from`, `to`, and `limits`, the method's own, in words;
- `modes`: every mode up to twice the highest frequency, each with its number `mode`, `name`, `frequency`, `damping`, `mass_fraction` (the share of the mass that a shaking along X, Y and Z moves) and `in_range`;
- `largest_stress` (von Mises, MPa), `largest_displacement` (mm) and `largest_acceleration` (g), each with its `value`, `at`, `body`, `frequency` and `mode` (null away from a natural frequency);
- `peaks`: where the largest stress of the bodies has a peak over the frequencies, with the `mode` and `name` of the mode that moves them the most there, `stress`, `displacement` and `acceleration`;
- `curve`: the lists `frequency`, `stress`, `displacement` and `acceleration`, the largest of the bodies at each frequency. The points gather around the natural frequencies by themselves;
- `bodies`: each one's `name`, largest `stress` with its place `at` and `frequency`, `yield_strength` and `safety_factor`;
- of a random shaking, in the place of the last four, `rms` and `three_sigma` (three times it, which is passed for 0.3 % of the time): `stress`, `displacement` and `acceleration`, each with its `value` and `at`. The bodies' `stress` and `safety_factor` are then of three times the RMS.

Every value is an amplitude: from the middle to the end of the swing. The displacement is against the shaken supports; the acceleration is the place's own, with the supports'. `warnings` tells when the stress passes the yield strength, and when it still grows where the range ends (with the mode above it).

With `at`, `probe.vibration` has the point's `largest_stress` with its `stress_frequency`, its `peaks` (`frequency`, `mode`, `name`, `displacement`, `acceleration`) and its `curve`: `frequency`, `displacement`, `acceleration`, `displacement_xyz` and `phase_xyz` (degrees ahead of a load without a phase, or of the supports). Under a random shaking it has `rms` and `three_sigma` (`stress`, `displacement`, `displacement_xyz`, `acceleration`, `acceleration_xyz`) and the `curve` of the `displacement_density` (mm²/Hz) and `acceleration_density` (g²/Hz), X, Y and Z together.

`simulation_field` takes `quantity`, `frequency` (Hz; that of the largest stress when left out), `phase` (degrees; that of the largest movement when left out) and `motion`:

| Shaking | `quantity` |
|---|---|
| `loads`, `supports` | over the whole range `largest_stress` (the default), `stress_frequency`, `largest_displacement`, `largest_acceleration`; at `frequency` `stress`, `displacement`, `acceleration` |
| `random` | `rms_stress`, `three_sigma_stress` (the default), `rms_displacement`, `three_sigma_displacement`, `rms_acceleration`, `three_sigma_acceleration`; the bodies are drawn undeformed |

`von_mises` stands for the default. The values are amplitudes and stay as the phase goes on; the bodies are drawn as they are at the phase. With `motion` true the answer has `motion`: `points`, the drawn points undeformed, and `re` and `im`, so that the shape at a phase φ is `points + scale (re cos φ − im sin φ)` and can be played without another query. The answer has `frequency`, `phase` and `mode` beside the usual fields; sections (without `motion`), iso-surfaces, probes and the outline are as in other studies. A load case and a VTK file are refused.

`simulation_studies` gives a solved study's `vibration_results` (`verdict`, `safety_factor`, `random`, `current`). `simulation_report` holds what shakes the bodies, the damping, the largest values, the peaks, the modes, the probes and the limits. The results are kept in the results folder like a static study's. Cancel Solve works in every stage.

**In a fatigue study.** `fatigue.study` may name a vibration study whose loads or supports swing: its stress is then the one load case, `Vibration`, and the load cycles must be `reversed`. `fatigue.frequency` chooses the frequency. Each place counts with its own largest stress of the period. A random shaking is refused.

What it leaves out: contacts that open and slide, yielding, supports that move unlike each other, beams and shells, and the stress of steady loads.
