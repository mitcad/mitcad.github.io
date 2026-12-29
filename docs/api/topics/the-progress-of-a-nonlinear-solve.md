# The progress of a nonlinear solve

A solve that runs the linear solver inside a loop of its own says where that loop is, beside the `stage` and the `fraction` of the prepared solve's progress (`progress`; the app's status line and session log read it). The linear solver's runs inside the loop report no stages of their own.

- **A nonlinear study** has `nonlinear` from its first increment on: the load step being solved (`step` of `steps`), the load factor `reached` (0 to 1), the increment tried (`from`, `to`), the `iteration` within it (of `max_iterations`), how many times it is halved from a whole load step (`halvings` of `max_halvings`), how many `increments` have ended, and how many load steps can be looked at (`kept`) up to which load factor (`kept_load`, null before the first; "Simulation studies: the load steps kept so far"). The stage is `solve`, its `fraction` the load factor reached (`recovery` while a step's stresses are computed).

```json
{"stage": "solve", "fraction": 0.015,
 "nonlinear": {"step": 2, "steps": 100, "reached": 0.015, "from": 0.015, "to": 0.01625,
               "iteration": 7, "max_iterations": 50, "halvings": 3, "max_halvings": 10,
               "increments": 12, "kept": 1, "kept_load": 0.01}}
```

The prepared solve's `nonlinear_increments(from)` lists the increments that have ended, without the first `from`: `[{"step", "from", "to", "iterations", "residuals", "converged", "reason", "halved"}]`, `residuals` the relative residual of each iteration, the first before any correction, as in the results' `nonlinear.history` (null for one that grew without bound), `reason` in words when it did not converge, `halved` when it is tried again at half its size.

- **Contacts that open, close or slide, and preloaded bolts** (a static or a thermal stress study) have `contact` while their steps are solved: `{"load_case", "step", "steps", "iteration"}`, `load_case` null for the bolts' preload.
- **A heat conduction with radiation** has `radiation` while it iterates: `{"iteration", "max_iterations"}`.

A solve without such a loop has none of them, and its stages are as before.
