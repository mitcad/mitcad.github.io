# Simulation studies: contacts between bodies

Each body is meshed on its own; a contact joins the meshes of two bodies where their faces touch.

```json
{"contacts": [{"name": "Contact1", "type": "bonded",
               "sides": [["F1:side2"], ["F4:end1", "F4:end2"]], "automatic": true},
              {"name": "Glue", "sides": [["F1:top"], ["F7:bottom"]],
               "suppressed": true, "tolerance": 0.5}],
 "auto_contacts": true}
```

- **A contact** (`contacts` of a study, left out when there are none): `name`, `type` (`bonded`, the default: the sides move together; the contacts that open and slide: "Simulation studies: contacts that open and slide, bolt preload"), `sides` (the faces of each side by their topological names; each side on one body), `automatic` (found by the detection; left out: added by hand), `suppressed` (kept as a row, not used in the solve), `tolerance` (mm; left out: the study's `contact_tolerance`). Names are unique in the study and both sides name faces; a face none of the study's bodies has is reported by `simulation_check` (`contact Glue: face F7:bottom is on none of the study's bodies`).
- **Found automatically** (`auto_contacts`, true when left out): when a study of two or more bodies is added, and when an edit changes its bodies or its `contact_tolerance`, the bodies' faces are triangulated (within a quarter of the tolerance, between 0.001 and 0.05 mm) and the faces of different bodies that lie within the tolerance of each other, straight across and facing each other, are found: one row per pair of bodies that touch, its sides the faces of each. Bodies that meet only along an edge or at a point are not in contact. A fresh detection keeps the rows added by hand; a pair that shares faces with an automatic row keeps that row's name, suppression and tolerance with the faces found now; a new pair gets a new row (`Contact<n>`); an automatic row found no more is dropped. `find_simulation_contacts` finds them again after the design changed.
- **In the solve** each contact that is not suppressed ties the finer side (the slave: its boundary triangles smaller on average) to the other by a mortar tie ("Simulation studies: mesh convergence and the mortar tie" below): the slave faces within the tolerance of the master faces equal them in an integral sense. The ties are eliminated, not added as multipliers or penalties, so the system stays symmetric positive definite for both solvers and the constraints hold exactly (a uniform stress passes non-matching meshes exactly); a slave node a support holds in every direction stays the support's, one held in some directions follows its master in the others. Bodies held only through a contact with a held body pass the check against rigid motion; bonded bodies free together are named together (`body Root (bonded to Tip) can move along Y, …`). A contact whose faces do not lie within its tolerance is refused (`the faces of contact Glue do not touch within its tolerance`). A bar of two bonded bodies solves as one body (a verification case): exactly where the meshes match, within 1 % of the tip deflection where they do not (the finer half's own discretisation; the tie adds no error).

| Extends | Fields | Result |
|---|---|---|
| `add_simulation_study`, `edit_simulation_study` | also `contacts` (the rows in the form above; each given replaces the study's) and `auto_contacts` | as above |

| Command | Fields | Result |
|---|---|---|
| `find_simulation_contacts` | `name` (the study) | `contacts`: the rows after the detection; undo step `Edit Bracket` (none when nothing changes) |
