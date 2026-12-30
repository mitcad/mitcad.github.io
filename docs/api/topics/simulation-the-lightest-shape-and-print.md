# Simulation: the lightest shape and print

Both optimizations also take the target `lightest`: the least material that carries the loads with a wanted safety factor, instead of the stiffest shape or print of a given volume or mass.

```json
{"cmd": "edit_simulation_study", "name": "Arm",
 "topology": {"target": "lightest", "min_safety_factor": 2, "max_displacement": 0.5}}
{"cmd": "edit_simulation_study", "name": "PrintStrength1",
 "infill": {"target": "lightest", "min_safety_factor": 2, "wall_loops": [2, 4]}}
```

| Field | Value | Left out |
|---|---|---|
| `target` | `"lightest"` in `topology`; in `infill` `"lightest"` or a mean infill density in % | the share of the volume or the mass; the study's infill density |
| `min_safety_factor` | above 0: the lowest safety factor of every load case; a print's material and layer adhesion both | 2 with `lightest` |
| `max_displacement` | above 0, mm: how far the loaded faces may move in any load case; only with `lightest` | not limited |

A study without `target` means what it meant before, and an old design opens and solves the same. Refused in words: `lightest` in `topology` with a `volume_fraction` or a `mass` ("the target Lightest finds the volume itself") or with `verify` false ("always checks the shape"); `max_displacement` without `lightest`; in `infill` `min_safety_factor` without it. Check names supports and loads on edges and vertices: the shape is checked as a body, which is held and loaded on faces. The other settings are those of "Topology studies" and "Simulation: an optimized infill".

**The method** ("The lightest shape and the lightest print"):

- the volume is made least with the highest stress of every load case under the yield strength over the factor, and the loaded faces' movement under its limit, by the method of moving asymptotes;
- **the body decides**: after each optimization the shape is meshed and analysed as a body, and the print as it is printed, with its zones' surfaces on the study's mesh. When that misses what is wanted, the limits are tightened by the ratio, when it has clearly too much they are loosened, and the optimization goes on from the design it has. In each round a print's zones are also made evenly denser or lighter and analysed again, at most four times, until its factor is between the wanted one and 5 % over it; a shape's surface grows where the body's own stress is over the limit and shrinks where it is under it, in at most eleven steps with an analysis each, and is made evenly thicker when it still does not hold. A shape's factor can jump where a thin member gives way: when one less than 3 % lighter does not hold, the search ends with the lightest that does, also with more than 5 % to spare. At most five rounds; done when the lightest that held has that factor (and a print was nearly right as it was optimized), or when a round found nothing lighter. The lightest design that held is the result;
- a shape's factor is judged outside the kept regions, whose material the optimization cannot change; the lowest inside them is given beside it;
- a print is looked for with every wall loop count of the range: with the least infill that holds, its zones never weaker than their places need. The lightest whole part is taken, its shell included;
- the shape's body is then analysed for buckling on the check's mesh, in each load case.

`max_iterations` is of the first round; a later one takes at most half as many. A shape's first round takes up to as many again while its design still changes.

**When nothing holds** the solve stops with an error: `the whole design space does not carry the loads: its lowest safety factor is 1.4 of the 2 wanted; …` or `the densest print allowed does not carry the loads: …`, and with a displacement that decides `… moves too far under the loads: 0.8 mm of the 0.5 mm allowed; …`.

**Results.** `simulation_results` has `lightest` in `topology`, and in `printed.optimised` for a print; it is null for the other targets:

```json
{"holds": true, "end": "found", "mass": 0.042,
 "safety_factor": 2.04, "material_safety": null, "layer_safety": null,
 "kept_safety_factor": 1.6, "displacement": 0.11,
 "wanted": {"safety_factor": 2, "max_displacement": 0.5},
 "rounds": [{"round": 1, "iterations": 96, "settled": true, "share": 0.23, "even": false,
             "chosen": false, "holds": false, "mass": 0.04, "safety_factor": 1.9, "…": "…"}],
 "buckling": [{"load_case": "Load case 1", "multiplier": 14.2, "no_multiplier_up_to": null,
               "at": [30, 4, 12], "below_wanted": false, "error": null}],
 "messages": [{"id": "end", "level": "success", "text": "the shape holds: …"}]}
```

(The numbers show the form only.)

- `holds`: whether the result's own body or print holds what is wanted. A result that does not is kept and usable, but its message says so and never calls it the lightest.
- `end`: `found`; `rounds` (it holds with more than 5 % to spare after the last round); `least` (the lowest infill with the fewest wall loops already holds, so the print settings decide and not the loads); `not_held`; `stopped` (cancelled).
- `mass`: a shape's in kg (null with bodies of different or unknown densities), a print's in g. `safety_factor` is the lowest, for a print the lower of `material_safety` and `layer_safety`.
- `rounds`: each round's design; `share` is that of the design space, or the mean infill (0 to 1); `even` marks a print of one infill density everywhere, which a print's search starts from; `error` instead of the numbers when a shape could not be analysed.
- `buckling` (a shape's): how many times its loads each load case can take before a member gives way sideways, and where that mode moves the most; `no_multiplier_up_to` when none was found up to there. A multiplier below the wanted factor is a warning in `messages`: a larger smallest member makes thicker members. Buckling is not a limit of the optimization.
- `messages`: `id` `end`, `not_settled`, `buckling` or `estimate` (a print's infill strength is an estimate), each with its `level` (`success`, `information`, `warning`), its `text` and, for buckling, the `load_case` and `at`.
- `topology.history` has each iteration's `round`, null with other targets. `topology.notes` says with every target when the iterations ended before the design settled (`status` `iteration_limit`): more iterations may find a better one.
- For a print besides: `own` (the study's own print settings, in the form of `uniform`, which is the lightest print of one infill density that holds), `less_than_own` and `less_than_uniform` (how much less plastic, 0 to 1). `tried` has two more outcomes: `too_weak` (does not hold even at the highest infill; its mass there and its factors) and `not_lighter` (even with the lowest infill no lighter than a count that holds).

**Progress and cancel.** While it runs, the solve's progress has `lightest` in `topology`: `{"round", "rounds", "step", "mass", "safety_factor", "checked_safety_factor"}`, `step` being `optimise`, `check` or `buckling`; and in `infill`: `{"round", "rounds", "mass", "safety_factor"}`, round 0 being the prints of one infill density. A cancelled search keeps the best design it analysed, and the design it was at when none was.

The report has a part on the lightest shape or print with its numbers beside the wanted ones, the rounds, the buckling and, for a print, every wall loop count tried, in metric and inch units. Results format 18.

Limits: it finds a light structure, not a proven least one; the analysis is linear; the loads and the factor are only as good as what is given. A shape made a body with `make_simulation_topology_body` can then be given a print strength study.
