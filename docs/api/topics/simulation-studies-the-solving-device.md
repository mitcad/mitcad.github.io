# Simulation studies: the solving device

Which device solved a study, on the compute backends of [Simulation studies: the GPU](../topics/simulation-studies-the-gpu.md).

- **The device in the results:** `simulation_results` and `simulation_mesh` answer `solver` with `device` beside `method`, `dofs` and `memory`: `"CPU"`, or the GPU's adapter with the graphics interface it ran through, such as `"NVIDIA GeForce RTX 3060 (Vulkan)"`, `"… (Metal)"` or `"… (DX12)"` (a software adapter: `"llvmpipe (…) (Vulkan, emulated on the CPU)"`). The direct solver, modal and buckling analyses and topology optimisation's voxel solves run on the CPU; a topology study with its shape checked names the check's device. The results file keeps it (format version 10); results of an older version are solved again.
- **Where it is shown:** Show Mesh's note ("Solved on CPU by the direct solver, 3600 unknowns") and the report's mesh paragraph ("…; the solver's unknowns: 3600, solved on CPU.").
- On Linux it finds a Vulkan driver itself; elsewhere the variable is set by hand (`hardware`: a hardware GPU, not an adapter emulated on the CPU), and without it the check is reported as skipped. It writes a record of the adapter, each comparison's largest relative difference and the verdict ("The GPU comparison on a real adapter").
