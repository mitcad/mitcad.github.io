# Simulation studies: what the numbers leave out

`method_notes` (an array of texts, empty for none) in the answers of `solve_simulation_study` and `simulation_results` says what a study's supports, bolts and thermal conditions leave out of its numbers, where the numbers are read: the Results panel and the report show it with `material_notes`, and a fatigue study has its static study's among its `warnings`.

- A `pin` that holds radially also pulls on its faces, where a real pin only presses: beside it the largest stress of a lug was 70 % too low (static, thermal stress and nonlinear studies).
- A `connector` on a whole face much larger than its head, and the thread's higher stress of a library fastener: as Check's `notes`.
- The modes that move across a `frictionless` support (modal, buckling and vibration studies): as Check's `notes`.
- `radiation`: each face sees only the surroundings, so fins, channels and cavities get warmer than shown, their rise up to about twice as large (thermal and thermal stress studies).
- A `temperature` held at edges or vertices only: the heat through it has no area, and the bodies get the hotter the finer the mesh is. Also a note of Check.
