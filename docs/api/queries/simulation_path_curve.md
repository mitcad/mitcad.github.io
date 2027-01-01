# `simulation_path_curve`

Gives a solved study's result over the distance along a path of connected edges or sketch curves: a stress, displacement, strain, safety factor or temperature of a load case as a probe reads it, null outside the bodies; of an external flow study the pressure or the flow speed, null inside a body.

A query of [Simulation: curves around a section and along a path](../topics/simulation-curves-around-a-section-and-along-a-path.md). Asked as `{"query": "simulation_path_curve", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "load_case": "Service",
  "path": [
    {
      "body": "F1.b0",
      "edge": "E{F1:side0|F1:top}"
    }
  ],
  "quantity": "stress_xx",
  "query": "simulation_path_curve",
  "study": "Static1"
}
```

## Refusals and errors

- Curves that branch, do not meet, or are closed beside others are refused in words.
- `quantity`, `load_case` (also a mode or a load step), `time`, `reach` and `so_far` are what `simulation_field` takes for the study; of an external flow `quantity` is `pressure` (the default) or `air_speed`, with `moment` `mean` (the default) or `last`, and a load case is refused.
- A study of another kind is refused.

## In the reference

Two curves of a solved study's results. Both answer `{"study", "solved": false}` while the study has no results.

`simulation_section_curve` `{study, section, moment}` gives the pressure coefficient around each body that a plane cuts, of an external flow study. `section` is the plane as `simulation_field` takes it (`normal` with `share` or `origin`), `moment` is `mean` (the default) or `last`.

```json
{"query": "simulation_section_curve", "study": "ExternalFlow1", "section": {"normal": [0, 1, 0], "share": 0.5}}
```

- `bodies`: one for each cut body, with its `name`, its two `sides`, and its `lowest` and `highest` value (`{pressure_coefficient, place, point}`; null where the body has no value). No bodies: the plane misses them all.
- A side has `side`, `place` (0 at the body's front, 1 at its end along the flow), `pressure_coefficient` and `points` (three numbers each, mm), all in one order. `side` is `upper` or `lower`; where the plane lies flat, so that neither is above the other, it is the way the side faces: `+x`, `-x`, `+y`, `-y`.
- A coefficient is null where the cells do not see the flow (a gap thinner than they are) and between two pieces of one body: the curve breaks there.
- Only the outer outline counts, not the inside of a hollow body.
- `along_flow` is false, and `bodies` is empty, for a plane that stands square to the flow: a body's front and end are not in it.
- `origin` and `normal` are the plane's, `current` says whether the results are of the study as it is, `checked` and `warning` what the numbers are worth, as in `simulation_results`.

`simulation_path_curve` `{study, path, quantity, load_case, time, reach, scale, so_far, moment, averaging}` gives a result over the distance along a path.

```json
{"query": "simulation_path_curve", "study": "Static1", "path": [{"body": "F1.b0", "edge": "E{F1:side0|F1:top}"}], "quantity": "stress_xx", "load_case": "Service"}
```

- `path`: edges (`{"body", "edge"}`) and sketch curves (`{"sketch", "curve"}`), each with the `occurrence` that places it, in any order. They meet end to end; the path starts with the first of them when that is at an end of it. Curves that branch, do not meet, or are closed beside others are refused in words.
- `quantity`, `load_case` (also a mode or a load step), `time`, `reach` and `so_far` are what `simulation_field` takes for the study; of an external flow `quantity` is `pressure` (the default) or `air_speed`, with `moment` `mean` (the default) or `last`, and a load case is refused.
- The answer: `distance` (mm from the path's start), `points` (three numbers each, mm) and `values` in `unit`, all in one order; `length`, `closed`, `min` and `max`, `quantity`, `load_case`, `current` and `warning`; of a study over time the `time` read and its `end` (s).
- `points` and `distance` are of the bodies at rest. `drawn` has the same places on the shape as `simulation_field` draws it at this `scale` (its own when left out); null for an external flow.

**Studies with results in their bodies** (static, nonlinear, thermal, thermal stress, modal, buckling, topology, print strength, drop): each value is the one a probe of `simulation_field` has at that place, with its sign. An edge reads the body it was picked on, also where another one touches it; a sketch curve reads whichever body it runs through. Null outside the bodies, where a body has no such value (a safety factor without a yield strength), and everywhere for `contact_pressure`, `contact_gap`, `contact_sliding` and a member's diagram, which are not values inside a body.

**External flow studies**: on an edge of the study's bodies the values are those of the body's colors there, through the open flow the flow's own, as a probe reads them. Null inside a body, outside the solved space, and on a surface that the cells do not see, though the colors are filled in from beside it there.

A study of another kind is refused. To read one, give its values at the path's places in `curve_json`.

## Also described in

- [Simulation: averaged, unaveraged and one element's nodes](../topics/simulation-averaged-unaveraged-and-one-elements-nodes.md)
