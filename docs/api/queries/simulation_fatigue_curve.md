# `simulation_fatigue_curve`

Gives the S-N curves a fatigue study counts with, before any solve: for each body the smooth specimen's curve (the material's own, or estimated from a steel's tensile strength), the part's own curve with what each factor does to it, or why it has none; and the static study's load cases.

A query of [Simulation studies: fatigue](../topics/simulation-studies-fatigue.md). Asked as `{"query": "simulation_fatigue_curve", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "simulation_fatigue_curve",
  "study": "Fatigue1"
}
```

## Refusals and errors

- Another kind refuses it (`only a fatigue study takes load cycles`), and a fatigue study refuses bodies, materials, supports, loads and load cases.
- Any other material without a curve is refused in words by `simulation_check`, and so is a plastic.
- Only the surface is calculated: a section and iso-surfaces are refused, as are a load case, a VTK file and `simulation_mesh`.
- A static study with bolts or with contacts that open and slide is refused, because its stresses do not follow the loads in proportion, and so is one with beams or shells.

## In the reference

A study of `kind` `fatigue` tells how many times the loads of a static study may repeat before its bodies crack, and where. It has no bodies, supports, loads or mesh of its own: it names a static study, whose load cases repeat. Solving it solves the static study first when that is not current; a change of the static study, or of a material's S-N curve or strengths, makes its results out of date.

```json
{"cmd": "add_simulation_study", "kind": "fatigue", "fatigue": {
  "study": "Static1",
  "events": [
    {"name": "Start", "cycles": 100000, "type": "zero_to_full", "load_case": "Service"},
    {"name": "Brake", "cycles": 5000, "type": "between", "load_case": "Service", "other": "Braking"}],
  "criterion": "signed_von_mises", "mean_stress": "goodman",
  "finish": "machined", "diameter": 20, "loading": "bending", "reliability": 99, "notch": 1}}
```

| Field of `fatigue` | What it holds |
|---|---|
| `study` | the static study, or a vibration study whose stress swings; renaming it is followed |
| `frequency` | of a vibration study only: the frequency its stress is taken at, Hz; left out, that of its largest stress ([vibration](../topics/simulation-studies-vibration.md)) |
| `events` | the load cycles, at most 50; the damage of all of them adds up (Miner's rule), counted as if they took turns |
| `criterion` | `signed_von_mises` (the default): the von Mises stress; as a mean stress it counts whole where the mean of the normal stresses pulls and in a pure twist, less with pressure beside the twist, and not at all where nothing pulls; `largest_principal`: the highest and the lowest principal stress, each with its own mean stress, of which the more harmful counts |
| `mean_stress` | `goodman` (the default), `gerber`, `soderberg` or `none`; a mean compression is never counted as a help |
| `finish` | `polished`, `ground`, `machined` (the default), `hot_rolled`, `as_forged` |
| `diameter` | the diameter of the loaded section, mm, at most 254; left out, the size is not counted, nor is it with `axial` |
| `loading` | `bending`, `axial` (the default: 0.85 of the limit, less than a bent section up to 34 mm keeps by its size; a thicker one is the weaker with `bending` and its `diameter`), `torsion`: with `largest_principal` the curve and the mean stress then count by the strengths in shear |
| `reliability` | the share of parts that stand the endurance limit: 50, 90, 95, 99 (the default), 99.9 or 99.99 %. It fades out towards 1000 cycles: of 99 % about 95 are left at 100 000 cycles, 80 at 10 000 and 50 at 1000. It counts from a mean curve: 50 for an `sn_curve` that already has a margin |
| `notch` | the fatigue notch factor of a notch that is not modelled, 1 (none) to 10; it divides the curve |

Each of `events` has `cycles`, a `name` if wanted, and a `type`:

| `type` | The cycle | Fields |
|---|---|---|
| `reversed` | the load case one way and the other | `load_case` |
| `zero_to_full` | from no load to the load case | `load_case` |
| `ratio` | from the load case to `ratio` times it | `load_case`, `ratio` (under 1) |
| `between` | from one load case to another | `load_case`, `other` |
| `history` | factors of the load case one after another | `load_case`, `factors`, `file` (a name, for people) |

`load_case` may be left out when the static study has one load case only. A history is counted into cycles by the rainflow method; `cycles` is then the number of its passes. Between two load cases the amplitude is half the difference of the two stress tensors, so that a stress that turns its direction is not lost.

Every load of the load case is multiplied, also one that stays on in use, as weight or a prescribed movement: a steady load needs two load cases, with and without the others, and `between`.

Several `events` count as if they took turns, the careful side: where the highest stress of one and the lowest of another are further apart than either's own, they make a cycle as often as both come, in the place of the two's own largest cycles (ASME III NB-3222.4(e)(5)). A load from the left and one from the right, each `zero_to_full`, are so a fully reversed stress.

Cycles under the endurance limit do no damage where every cycle of the place is under it. Where one is over it they count by a line that goes on under the limit with the exponent `2k - 1` in the place of the curve's `k` (Haibach's rule); the `life` of such a cycle alone stays null.

In `edit_simulation_study` the whole object replaces the study's. Another kind refuses it (`only a fatigue study takes load cycles`), and a fatigue study refuses bodies, materials, supports, loads and load cases.

**The S-N curve** of a body is its material's own (`sn_curve` with `endurance_limit`, [app-and-agents.md](../topics/material-properties.md)). A steel without one (a metal with the density and Young's modulus of steels) gets one estimated from its tensile strength, `estimated` true, with a warning in the results. Any other material without a curve is refused in words by `simulation_check`, and so is a plastic. The `simulation_fatigue_curve` query gives the curves before any solve; with `fatigue` it tries values without keeping them:

```json
{"query": "simulation_fatigue_curve", "study": "Fatigue1"}
→ {"study": "Fatigue1", "source": "Static1", "load_cases": ["Service", "Braking"],
   "bodies": [{"name": "Arm", "curve": {"material": "Steel", "estimated": true,
     "specimen": [[1, 400], [1000, 360], [1000000, 200]],
     "part": [[1, 400], [1000, 360], [1000000, 121]],
     "specimen_limit": 200, "part_limit": 121,
     "factors": {"finish": 0.83, "size": 0.9, "loading": 1, "reliability": 0.81, "notch": 1}}}],
   "units": {"stress": "MPa", "life": "cycles"}}
```

Points are `[cycles, stress amplitude]`, straight between them in logarithms. A body without a curve has `curve` null and `problem`; without a usable static study `source` is null with a `problem`. The factors multiply the curve at the endurance limit and fade out towards 1000 cycles; `notch` divides all of it.

The `simulation_load_history` query reads a CSV `path` (or `text`): `columns`, and with `column` (or when there is only one) the turning points as `factors` with the number of `values` read, `lowest` and `highest`. Lines that begin with `#` are left out; a semicolon or a tab may separate the columns, and the numbers may then have a decimal comma. It reads a file, so agents over MCP cannot call it: they give the event's `factors` themselves.

`solve_simulation_study` and `simulation_results` give `analysis` `fatigue` with:

- `verdict` in words (`Lasts the 10 000 cycles 3.2 times: a crack starts after about 32 000`, `Cracks after about 84 000 cycles, before the 100 000 asked for`), and of the body that cracks first (`worst_body`, an index): `life` in cycles, in the events' proportions, and `repeats`, how many times it lasts the `cycles` asked for (both null without end), `damage` (1: used up) and its place `at`;
- `safety_factor`, what the loads can be multiplied by for those cycles (at most 100): the lowest over every body's surface, with its place `safety_factor_at` and its body `safety_factor_body` (an index). The place that cracks first and the one whose loads can grow the least are not always the same;
- `bodies`: the same for each with its `name`, `curve` as above, `largest_stress` (von Mises, MPa) with its place, `yield_strength`, `yield_safety_factor` (the yield strength over that stress: what the loads can grow to before the first of them makes the material yield; null without a yield strength; `warnings` says when it is the lower one) and `events`: each one's `damage` (with its part of the cycles it makes with another), and of its own most damaging cycle there the `amplitude` and `mean`, the fully reversed stress that does as much (`reversed`; null when the mean stress alone breaks the part) and the `life` of it alone; and `together`, the cycle two of them make when they take turns (`names`, `amplitude`, `mean`, `reversed`), null where it does no more harm than each one's own;
- `source`, `units`, `warnings` (an estimated curve, a stress over the yield strength, a life under a thousand cycles, a load that hardly matters, load cycles that do more harm in turn than alone) and `limits`, the method's own, in words.

With `at`, `probe` has `life`, `damage`, `fatigue_safety_factor` and `equivalent_alternating_stress` at the surface nearest to the point. `simulation_field` colors the bodies by the same four quantities (`life` when left out), undeformed, with `scale_type` (`logarithmic` for the life), `or_more` (the value that stands for everything over it: 1e9 cycles, a factor of 100, for the equivalent alternating stress the tensile strength where the mean stress alone breaks a place, else null) and `worst_at`, where the first crack starts. Only the surface is calculated: a section and iso-surfaces are refused, as are a load case, a VTK file and `simulation_mesh`. `simulation_studies` gives a solved study's `fatigue_results` (`verdict`, `life`, `repeats`, `damage`, `safety_factor`, `estimated`, `current`). `simulation_report` holds the settings, the load cycles, the verdict, each body's curve with its factors, what each load cycle does and the limits.

The results are kept in the session, not in the results folder: they follow from the static study's stored results in a moment, and `simulation_results` works them out again when it finds those (for a study added in this session from its first solve on). A solve's progress gives the static study's stages, then `fatigue`.

A static study with bolts or with contacts that open and slide is refused, because its stresses do not follow the loads in proportion, and so is one with beams or shells.
