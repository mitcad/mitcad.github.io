# Modal and buckling studies

A study's `kind` is `static` (the default), `modal` or `buckling` (or `thermal` and `thermal_stress`: [Thermal simulation studies](../topics/thermal-simulation-studies.md)), given by `add_simulation_study` and changed by `edit_simulation_study` (`"kind"`); its `eigen` settings (left out when they are the defaults) say what it computes:

```json
{"cmd": "add_simulation_study", "name": "Vibration", "kind": "modal", "bodies": ["Body1"],
 "eigen": {"modes": 8}}
{"cmd": "edit_simulation_study", "name": "Vibration",
 "eigen": {"min_frequency": 100, "max_frequency": 2000, "load_case": "Preload"}}
{"cmd": "add_simulation_study", "name": "Column", "kind": "buckling", "bodies": ["Body1"],
 "supports": [{"name": "Foot", "faces": ["F1:side3"], "type": "fixed"}],
 "loads": [{"name": "Push", "faces": ["F1:side1"], "type": "force", "force": [-1000, 0, 0]}],
 "eigen": {"modes": 4}}
```

- `modes`: how many modes (modal; default 8) or load multipliers (buckling; default 4), 1 to 200.
- `min_frequency`, `max_frequency` (Hz, modal only): every mode in the range instead of a number of modes (`min_frequency` defaults to 0 and needs `max_frequency`); a range holding more than 200 modes is refused in words ("narrow the range").
- `load_case`: a modal study's prestress (the static state of that load case stiffens or softens the model: `K + K_G`; none: no prestress); a buckling study's load (none: its first load case, or every load when it has no cases). It must name one of the study's `load_cases`.

**Modal:** the generalised eigenproblem `K φ = ω² M φ` with the consistent mass matrix, solved by shift-invert block Lanczos with the Sturm sequence check (no mode below the last one found is missed). A modal study needs no supports and no loads: a free body's rigid motions come out as modes of about 0 Hz, marked `rigid` (only as many as the supports leave free: a part that bounces on an elastic support without bending is not). Every body's material needs a density. A prestressed study needs supports and loads; a prestress at or past the model's buckling load, or a rotation at or past its critical speed, is refused in words. A `rotation` in the prestress stiffens the model by its stress and softens it across the axis (`− ω² M`); the frequencies are those in the turning part's own frame, without the Coriolis force. **Buckling:** `(K + λ K_G) φ = 0` with the geometric stiffness of the load case's static state, in which its pressures (a liquid's too) stay square to the walls as these move, so do a prestress' pressures; a pressed area that ends at a free edge leaves out that edge's part, which is not symmetric. The answer: the load multipliers smallest in size and their shapes; a negative multiplier means the model buckles under the load reversed (`reversed`). When all the ones asked for are reversed, the lowest one in the direction of the loads up to 100 is added as one more mode; when there is none either, the answer has `"no_multiplier_up_to": 100`. A body that yields before the lowest multiplier in the direction of the loads is named in `yields_first` (`{"body", "multiplier"}`, its yield strength over its largest von Mises stress under the load case). It needs supports and loads like a static study. In both, bonded contacts tie their bodies as in a static study (the bodies bonded together have six rigid motions as one, and one held only by its contact is held); contacts that open and slide are refused. Both use the direct solver (a study forced onto the iterative one is refused) and refuse a model whose factor, or whose modes' strains and stresses, do not fit in memory (a frequency range's once its modes are counted).

`simulation_check` of a modal study does not ask for supports or loads unless it is prestressed (`a prestressed study needs supports`); a buckling study's names them as a static study's does. Its `notes` say of a modal or buckling study with a frictionless support that the modes that move across it are not found (half a frame on its symmetry plane does not sway). The results key covers `kind` and `eigen`.

The results: each mode is one of the results' cases, named `Mode 1`, `Mode 2`, ... in ascending frequency (or size of the multiplier), so `simulation_field` (`load_case: "Mode 2"`), probes and the VTK file show a mode shape like a load case: its displacement scaled to a largest value of 1 mm (its largest component positive), its strains and stresses those of that shape (relative values; no safety factor, no reactions). The answers of `solve_simulation_study` and `simulation_results` add:

```json
{"analysis": "modal", "load_case": null,
 "total_mass": [3.14e-4, 3.14e-4, 3.14e-4, 5.2e-3, 4.19, 4.19],
 "centre_of_mass": [200, 5, 5],
 "units": {"length": "mm", "force": "N", "stress": "MPa", "frequency": "Hz", "mass": "t"},
 "modes": [{"name": "Mode 1", "frequency": 52.2, "eigenvalue": 107573.0, "rigid": false,
            "participation": [0.0, 0.0139, 0.0, 0.0, 0.0, 0.0],
            "effective_mass": [0.0, 1.93e-4, 0.0, 0.0, 0.0, 0.0],
            "mass_fraction": [0.0, 0.613, 0.0, 0.0, 0.0, 0.0]}]}
{"analysis": "buckling", "load_case": "Load case 1",
 "modes": [{"name": "Mode 1", "multiplier": 2.6987, "reversed": false}]}
```

`analysis` is `static` for a static, thermal or thermal stress study's results. The participation factors `Γ = φᵀ M r` are of the mass-normalised mode for the unit translations along X, Y, Z and the unit rotations about X, Y, Z through the centre of mass; the effective masses are `Γ²` (tonnes, and t·mm² for the rotations), `mass_fraction` their shares of `total_mass` (the model's mass and moments of inertia). The results file's format is version 3 (the eigen section after the mesh's information).
