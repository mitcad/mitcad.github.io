# Simulation studies: the load steps kept so far

While a nonlinear study is solved, `simulation_results` and `simulation_field` answer with the load steps it has kept so far when they are asked for them with `so_far`:

```json
{"query": "simulation_results", "study": "Pull", "so_far": true}
{"query": "simulation_field", "study": "Pull", "quantity": "von_mises", "so_far": true}
```

- **`so_far`** (default false) changes the answer only while a nonlinear study is being solved and has kept a load step. Otherwise, and without it, the queries answer as ever: from the study's last results, or `solved` false.
- The answer is as a solved study's, with the steps so far as its `cases` and `nonlinear.steps`, and has `so_far` itself: `steps`, how many were kept, and `load`, the load factor of the last one. `nonlinear.completed` is false and `nonlinear.stopped` null.
- `simulation_field` shows the last kept step unless `load_case` names another one, and its `so_far` has `shown` too, the load factor of the shown step.
- When the solve ends its results take the steps' place, without `so_far`; a solve that is canceled or fails leaves none.

```json
{"solved": true, "so_far": {"steps": 3, "load": 0.3},
 "nonlinear": {"completed": false, "stopped": null, "steps": [{"name": "Step 1", "factor": 0.1}]}}
```
