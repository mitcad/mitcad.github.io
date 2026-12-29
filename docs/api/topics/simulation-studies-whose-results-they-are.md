# Simulation studies: whose results they are

The session keeps results by the study they were solved for, not by its name: the results of every kind of study, the load steps of a nonlinear study while it is solved, the mesh of `mesh_simulation_study` and the range of `solve_simulation_range`. `simulation_studies` gives each study's `identity`, a whole number:

- It is given when the study is added, copied or read from a file, stays through `edit_simulation_study` (`new_name` too), `undo` and `redo`, and is given to no other study of the session. No file has it: a design opened again has other numbers.
- A study added under a deleted study's name has another `identity` and none of the deleted one's results; `undo` brings those back with their study. A solve that ends after its study was deleted leaves its results to that one.
- A study added or copied in this session is `solved: false` before its first solve, also with `cache` and results of the same inputs in the folder: `solve_simulation_study` with `cache` takes those (`from_cache: true`). The studies of an opened design read theirs with `cache` as above.
