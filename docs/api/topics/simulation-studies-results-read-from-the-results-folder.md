# Simulation studies: results read from the results folder

`simulation_results` takes `cache` (a results folder, as `solve_simulation_study` takes it): when the session has no current results of the study, current ones the folder holds are read and kept in the session, as Solve takes them, without solving; with neither the answer is `solved: false` as before, and so it is for a study added in this session [before its first solve](../topics/simulation-studies-whose-results-they-are.md). A study's eye in the Browser reads a design's results this way after the design is opened again. With `cache` the query reads files (file IO, as `simulation_cache`).

```json
{"query": "simulation_results", "study": "Bracket", "cache": "results/simulation"}
```
