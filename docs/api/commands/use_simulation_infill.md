# `use_simulation_infill`

Uses a print strength study's optimized infill in the design: its own print values and the wall loops chosen go into its body's print settings, and the zones become the body's Infill Zones feature (infill_zones), or replace those of the one it has. Slicer 3MF exports write the zones as modifier volumes. Needs current results of a study with infill set. One undo step.

A command of [Simulation studies: an optimized infill](../topics/simulation-studies-an-optimized-infill.md). Run as `{"cmd": "use_simulation_infill", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The print strength study |

## Example

```json
{
  "cmd": "use_simulation_infill",
  "name": "PrintStrength1"
}
```

## Result

feature, feature_name, replaced, body, wall_loops, zones (density in %, share, triangles).

## Refusals and errors

- Another kind of study refuses it.
- Check and Solve refuse in words: more than one body, a gravity load ("an infill optimization takes no gravity, as the part's weight changes with its infill") or a rotation, supports that move, a target outside `floor` to `cap`, and at the solve a part whose shell leaves no interior or is heavier than the budget at every count.
- It answers `{feature, feature_name, replaced, body, wall_loops, zones: [{density, share, triangles}]}`, and refuses in words results that are not there or not of the design as it is.

## In the reference

A print strength study with an `infill` part looks for the wall loops and the infill density by place that make the printed part stiffest for its loads at the mass it has with the study's own print values, and gives the density as printable zones.

```json
{"cmd": "edit_simulation_study", "name": "PrintStrength1",
 "infill": {"target": 20, "levels": 3, "floor": 10, "cap": 70,
            "member_size": 0.9, "wall_loops": [2, 4]}}
{"cmd": "solve_simulation_study", "name": "PrintStrength1"}
{"cmd": "use_simulation_infill", "name": "PrintStrength1"}
```

| `infill` field | Value | Left out |
|---|---|---|
| `target` | the interior's mean density with the study's own wall loops, %; with the shell it is the mass budget; or `lightest` ("Simulation studies: the lightest shape and the lightest print" below) | the study's infill density |
| `levels` | the densities the zones are printed in, 2 to 5 | 3 |
| `floor`, `cap` | the lowest and highest density, % | 10 and 70 |
| `member_size` | the smallest member, mm: the filter's radius and the smallest zone follow it | twice the line width |
| `wall_loops` | `[from, to]`, the counts tried, at most 20; the same number twice keeps it | the study's count to twice it |
| `voxel_size` | the grid's voxel side, mm | about 60 000 voxels in the body's box |
| `max_iterations` | design iterations per count, 1 to 1000 | 100 |

In `add_simulation_study` and `edit_simulation_study` `infill` replaces the whole part; `true` takes the defaults (or keeps the settings it has), `false` turns it off. Another kind of study refuses it. Check and Solve refuse in words: more than one body, a gravity load ("an infill optimization takes no gravity, as the part's weight changes with its infill") or a rotation, supports that move, a target outside `floor` to `cap`, and at the solve a part whose shell leaves no interior or is heavier than the budget at every count.

- the compliance summed over the load cases is made least for the target mean density of the interior (§10.3); each interior voxel's density is a variable from `floor` to `cap`, its stiffness the pattern's `c ρⁿ` with no artificial penalty (§4.3, §4.6), the shell solid (§4.4);
- a linear density filter of radius `member_size / 2`, 1.6 to 8 voxels (§10.3, §10.4), and the optimality criteria update (O. Sigmund, "A 99 line topology optimization code written in Matlab", 2001, with its move limit 0.2 and end at a change of 0.01, which the manual does not give);
- the density in `levels`: the lowest at the floor, the others the k-means of the stiffnesses weighted by strain energy (§10.3), assigned within the mass budget; pieces smaller than a ball of `member_size` go to the level below (§10.4);
- each level's blurred indicator's surface, smoothed, nested from the lowest density to the highest (§10.3).

**The wall loops** are MitCad's own search around it. The budget is the whole part's mass, shell included. Each count of the range is optimized with the mass its shell leaves; the stiffest is taken. A count whose shell leaves no interior, or weighs more than the budget with the infill at the floor, is left out and says so. There are no wall loops by region.

Each count and the uniform infill of the same mass are then analysed as printed on the study's mesh for their two safety factors, and the chosen print's analysis is the study's results.

**Progress and cancel.** While it runs, the solve's progress has `infill`: `{"wall_loops", "done", "counts", "iteration", "compliance"}`. Cancelled after its first count, the search keeps the best count so far with `stopped` true; those results are current, and Solve searches again.

**Results.** `simulation_results` has them in `printed.optimised` (densities in %, shares 0 to 1), and `printed.zoned` says whether the infill changes by place:

```json
{"wall_loops": 3, "stopped": false, "mean_density": 16.2,
 "zones": [{"density": 10, "share": 0.61}, {"density": 24.1, "share": 0.27},
           {"density": 58.3, "share": 0.12}],
 "budget": 12.4, "mass": 12.4, "compliance": 3.1, "stiffness_gain": 0.18,
 "tried": [{"wall_loops": 2, "outcome": "solved", "chosen": false, "mean_density": 20,
            "mass": 12.4, "compliance": 3.3, "stiffness": 1.11, "iterations": 41,
            "min_material_safety": 2.0, "min_layer_safety": 1.5},
           {"wall_loops": 6, "outcome": "too_heavy", "mass": 13.1}],
 "uniform": {"wall_loops": 2, "density": 20, "mass": 12.4, "compliance": 3.66,
             "min_material_safety": 1.9, "min_layer_safety": 1.6},
 "lower_safety": ["layer"], "notes": ["…"],
 "estimate": {"zones": {"mass": 12.9, "filament_length": 4.2}, "uniform": {"mass": 12.9}}}
```

(The numbers show the form only.) `outcome` is `solved`, `no_interior` or `too_heavy`; `stiffness` is the uniform infill's compliance over the count's (above 1: stiffer), `stiffness_gain` the chosen one's less 1. `lower_safety` names the safety factors that are lower than the uniform infill's, each also in words in `notes`: the optimization makes the part stiffer, not stronger. `estimate` is `simulation_print`'s (its mass, filament and `print_time`) with the zones and with the uniform infill; it counts the shell by area and is not the voxels' `mass`. `history`, `member_size`, `filter_radius` and `voxel_size` tell how it was found.

`simulation_field` shows the zones as `infill_zones` and the density before the levels as `infill_density`, in %; both answers list the `zones`. The report adds an Optimized infill part, and the results cache keeps it all (format 12).

**`use_simulation_infill`** writes the result into the design in one undo step: an [Infill Zones](../topics/infill-zones-infill_zones.md) feature on the body (the body's own one is replaced), the chosen wall loops and the study's own print values into the body's print settings, and the study's own wall loops kept in the study, so that its results stay current (they follow the print the study solves with, whether the study or the body's print settings give a value). It answers `{feature, feature_name, replaced, body, wall_loops, zones: [{density, share, triangles}]}`, and refuses in words results that are not there or not of the design as it is.

`simulation_print` lists the body's Infill Zones that count as `infill_zones` (its `estimate` counts them) and gives `optimised_estimate` as above. A study without an `infill` part and without an infill density of its own analyses the body with its Infill Zones; the density then comes `from` `zones`, their mean.

Limits: linear analysis, so the zones are estimates; one body; no gravity and no rotation; the optimization takes the plastic as isotropic (the manual's §4.1), the safety factors' analysis does not; the zones are as coarse as the voxels, and their meshes are smoothed: a zone a few voxels wide comes out smaller than its `share` (one of four voxels about half), so the slicer prints less of it.

## Also described in

- [Infill Zones: infill_zones](../topics/infill-zones-infill_zones.md)
