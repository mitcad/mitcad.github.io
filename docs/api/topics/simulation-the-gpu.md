# Simulation: the GPU

The GPU is used for a model the iterative solver solves with at least 200 000 unknowns when the computer has a GPU that computes and the solve allows it; smaller models, the direct solver, meshing and assembly stay on the CPU, and so does a model larger than the GPU's buffers or free memory, or, on a GPU that uses the computer's own memory, one whose copy does not fit in the memory the solver may use beside what the CPU holds of it, which the answer's `solver.fallback` says ("Simulation: the solving device"). The results and their key do not depend on where they were computed.

| Extends | Fields | Result |
|---|---|---|
| `solve_simulation_study` | also `gpu` (default true; false: the iterative solver stays on the CPU; the app passes Preferences' *Use the GPU for large simulations*) | as before; a GPU that stops while solving refuses the solve in words (`the GPU stopped while solving: turn off the GPU for simulation in Preferences to solve on the CPU`); a model that fits neither in the GPU's memory nor, solved on the CPU in its place, in the computer's is refused too (`the model fits neither in the GPU's memory nor in the computer's free memory; a larger Element Size in Mesh Settings needs less`) |

On Windows an Intel GPU with the older line of Intel's driver (UHD Graphics 620, for one) computes over DX12, never over Vulkan, whose driver would end the program; the solving device then says `(DX12)`.

`mitcad-cli simulate … --cpu` sends `"gpu": false`. Why the GPU stopped, or that its memory was full, in the device's own words, is written on standard error (`GPU stopped: …`, `GPU memory full: …`) and in the app's log.

A machine with no GPU adapter at all skips those comparisons.
