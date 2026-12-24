# Simulation studies: the GPU

The GPU is used for a model the iterative solver solves with at least 200 000 unknowns when the computer has a GPU that computes and the solve allows it; smaller models, the direct solver, meshing and assembly stay on the CPU, and so does a model larger than the GPU's buffers or memory. The results and their key do not depend on where they were computed.

| Extends | Fields | Result |
|---|---|---|
| `solve_simulation_study` | also `gpu` (default true; false: the iterative solver stays on the CPU; the app passes Preferences' *Use the GPU for large simulations*) | as before; a GPU that stops while solving refuses the solve in words (`the GPU stopped while solving: turn off the GPU for simulation in Preferences to solve on the CPU`) |

`mitcad-cli simulate … --cpu` sends `"gpu": false`. Why the GPU stopped, in the device's own words, is written on standard error (`GPU stopped: …`) and in the app's log.

A machine with no GPU adapter at all skips those comparisons.
