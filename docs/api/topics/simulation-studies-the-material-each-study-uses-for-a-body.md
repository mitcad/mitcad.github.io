# Simulation studies: the material each study uses for a body

The `simulation_studies` query gives each study's `body_materials`, one per body in the order of `bodies`: `body` (and `occurrence`), `name` (as `body_names`), `material` and `material_name` (what the study uses), `override` (true when the study's `materials` names one for the body: the study's own, used by this study only), `own` and `own_name` (the body's own material through its occurrence path, which an override never changes) and `own_set` (false when nothing sets one and the body takes the built-in default). Study Material and the Browser's rows under a study read it. `edit_simulation_study`'s `materials` without a body removes its override.

```json
{"name": "Bracket", "body_materials": [{"body": "F1.b0", "name": "Body1",
  "material": "aluminum", "material_name": "Aluminum", "override": true,
  "own": "steel", "own_name": "Steel", "own_set": true}]}
```
