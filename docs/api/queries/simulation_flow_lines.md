# `simulation_flow_lines`

Gives streamlines of a solved external flow or cooling study for drawing: the paths the fluid takes past the bodies, with its speed and the time at each point, spread over the bodies or around a point.

A query of [Simulation studies: airflow](../topics/simulation-studies-airflow.md). Asked as `{"query": "simulation_flow_lines", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "count": 40,
  "query": "simulation_flow_lines",
  "study": "ExternalFlow1"
}
```

## Refusals and errors

- An incoming flow on another kind of study is refused, and changing the kind drops it.
- It refuses in words what the solver cannot take: a body that does not enclose a volume, cells too large or too small, a gap to the ground under two cells.

## In the reference

The kind `airflow` is **External Flow** in the app; the kind, its queries and fields say `airflow` and `air` for every fluid. It puts the study's bodies in a steady flow of air, water or another fluid and gives the drag, the lift, the side force and the flow around them. It needs no material, support, load or mesh; `mitcad-flow` solves the fluid in cells (its README). Without a name it is `ExternalFlow1`, `ExternalFlow2`, …; a design's `Airflow1` keeps its name.

`add_simulation_study` and `edit_simulation_study` take `airflow`, the incoming flow; the whole object replaces the study's, and a value left out takes its default:

| Field | Meaning | Default |
|---|---|---|
| `direction` | where the flow goes to, in the design; any length | `[1, 0, 0]` |
| `speed` | m/s; at most 0.3 times the speed of sound | 10 |
| `fluid` | `"air"`, `"water"` or `{"density", "viscosity"}` (kg/m³, Pa·s) | `"air"` |
| `temperature` | °C, at `height`; it does not follow the height (the standard atmosphere has −4.5 °C at 3000 m) | 15 |
| `height` | above the sea, m; thins the air | 0 |
| `ground` | the gap from the bodies down to a ground that moves with the flow, mm | none |
| `detail` | `quick`, `normal`, `fine`: 40, 64 or 100 cells across the bodies' middle dimension | `normal` |
| `cell_size` | the cells at the bodies, mm, in place of `detail` | none |

```json
{"cmd": "add_simulation_study", "kind": "airflow", "bodies": ["Body1"],
 "airflow": {"direction": [1, 0, 0], "speed": 15, "ground": 40}}
```

An incoming flow on another kind of study is refused, and changing the kind drops it. A fluid given by its numbers takes the speed of sound of air (under 50 kg/m³) or of water.

**What it will take.** `simulation_airflow_estimate` `{study, gpu, airflow}` lays the cells out without solving, with `airflow` for that flow in place of the study's (the study stays as it is): `cells`, `cell_size` (mm), `cells_across`, `memory` (bytes), `reynolds`, `mach`, `frontal_area` (mm²), `reference_length` (mm, the bodies' middle dimension), `device`, `seconds` (the longest solve, from the last one on the same kind of device since MitCad was started; null before one), `checked`, `warning` and `limits` (what every such study leaves out, in words). It refuses in words what the solver cannot take: a body that does not enclose a volume, cells too large or too small, a gap to the ground under two cells.

**Solving.** `solve_simulation_study` as for the other kinds, without `load_case`. `gpu` false keeps it on the CPU. The first 30 body lengths of the flow's travel are dropped, then the force is averaged over windows of 10; the solve ends when two windows agree within 1 %, at the latest after 60 lengths, or 90 when the wake swings too slowly to tell how often or still grows. Stopping it keeps what there is once the flow has travelled 5 lengths; the study is then solved again on the next Solve. While a prepared solve runs, the queries below answer with the flow so far (`ended` `running`), and its progress has `airflow`: `travel` (body lengths), `seconds_left` (at most) and `drag`. `vtk` names a `.vtm` file; every box of cells (`.vti`) and the bodies' surface (`.vtp`) are written beside it and listed in `vtk_files`. The results folder keeps `<key>.airflow` files, which `simulation_cache` and `clear_simulation_cache` count and remove with the others.

**Results.** `simulation_results` has `analysis` `airflow` and `airflow`:

- `drag`, `lift`, `side` (N; along the flow, up and to its side), `force` (N) and `moment` (N·mm, about `moment_at`) in the design's axes, `axes` (the flow's, the side's and up), all means over time;
- `largest_across` (N): the largest force across the flow at a moment of the same time. A wake that sheds vortices swings it about a mean that can be zero;
- `drag_coefficient`, `lift_coefficient`, `side_coefficient` on `frontal_area`, `reynolds` on `reference_length`, `mach`, `speed`, `density`, `viscosity`;
- `checked`: whether the drag lies where the solver is held to published values, within about 10 % (a Reynolds number from 20 to 100 and at most the square of `cells_across`) and the cells resolve every body (at least 8 across each, and no more than a twentieth of its surface on walls under 5); else `warning`: "Not checked at this speed and size. The real drag can be very different.", or that the named body is only a few cells thick;
- `spread` (the difference between the drag of the windows that agree, or of the last two, over the mean), `settled`, `ended` (`settled`, `longest`, `stopped`, `running`), `travel`;
- `shedding_frequency` (Hz) and `strouhal` when the wake sheds vortices; `swings` when the force across the flow swings and the solve could not tell how often (then a warning says so);
- `history` (`time` in s, `drag`, `side`, `lift`), `cells`, `cell_size`, `device`, `seconds`, and `limits`, what every such study leaves out, in words.

Beside `airflow`, `warnings` (the `warning`, when there is one, and that the wake swings too slowly to tell how often) and `limits` as the other flow studies give them.

With `at`, `probe` has the flow's `velocity` (m/s), `air_speed`, `pressure` (Pa over the still fluid's) and `pressure_coefficient`, or `outside` in a body.

**Pictures.** `simulation_field` takes the quantities `pressure` (Pa, the default), `pressure_coefficient` and `air_speed` (m/s): the bodies' surface, each point valued by the flow one cell off it (`unresolved` counts the points in gaps the cells do not see, valued by those around them). `section` adds a plane through the flow after the surface, from the triangle `section.from_triangle` on. `probes` lie in the fluid. `moment` is `mean` (the default) or `last`, the solve's last moment.

`simulation_flow_lines` `{study, count, from, moment}` gives `lines`, each with `points` (three numbers each), `speeds` (m/s) and `times` (s, from its first point). They start spread ahead of the bodies, or with `from` around that point, up and down the flow; `count` is 60 unless given, at most 2000.

`simulation_vortices` `{study, strength, moment}` gives the surfaces around the vortices (`points`, `triangles`, `values`: the flow's speed), where the Q criterion times the reference length squared over the speed squared is at least `strength` (1 unless given; `moment` `last` unless given).

```json
{"query": "simulation_flow_lines", "study": "ExternalFlow1", "count": 40}
```

**Limits**, also in the results and the report: the fluid has one density; the bodies stand still and stiff in a steady flow; the forces are means over time, about which they can swing; the surfaces are smooth and the oncoming flow has no turbulence; walls and gaps thinner than two or three cells are not seen as they are; the drag is compared with published values only for a ball and round bars at Reynolds numbers from 20 to 100; a wing's lift and stall at flying speeds belong to an aircraft study; the flow inside a pipe, a valve or a manifold (there is no inlet or outlet) and a water surface with its waves (a boat's hull) are not solved.

## Also described in

- [Simulation studies: cooling](../topics/simulation-studies-cooling.md)
