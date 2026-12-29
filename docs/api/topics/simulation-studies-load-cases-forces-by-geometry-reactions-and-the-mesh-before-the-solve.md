# Simulation studies: load cases, forces by geometry, reactions and the mesh before the solve

| Command | Fields | Result |
|---|---|---|
| `mesh_simulation_study` | `name` | `study`, `nodes`, `elements`, `bodies` (each body's checks), `idealised`, `from_cache` |

| Query | Fields | Result |
|---|---|---|
| `simulation_mesh_estimate` | `study`, `mesh` (mesh settings in place of the study's) | `study`, `elements`, `at_least`, `nodes`, `bodies` (`name`, `elements`, `at_least`, `refused`), `idealised`, `memory` (`needed`, `limit`, bytes), `fits` |

- **Load cases follow the loads.** An `edit_simulation_study` that gives `loads` and not `load_cases` keeps the cases in step in the same undo step: a load that has another name is renamed in them, and one that is gone leaves them. A renamed load is the new one that applies the same in the same places, else, when no load came or went, the new one of the same type in its place in the list. An edit that gives `load_cases` is taken as it is and refused when a case names a load the study does not have. A case that has another name in its place in the list is still the one `eigen` or `nonlinear` solves, and the one a fatigue study's load cycles name.
- **A load in no case** is a `note` of `simulation_check`, and so is a case without loads: neither keeps the study from being solved.
- **A force by geometry:** a `force`, `remote` or `bearing` load takes `direction`; the length of its `force` is then its size, and the direction says where it points.
  - `{"type": "normal"}`, a `force` on flat faces only: straight into its own faces (with an `area` and no faces, those the area lies on), as a pressure pushes; `"flip": true` pulls. Faces that point in different directions are refused, and so is a curved face, which a `pressure` suits.
  - `{"type": "along", "reference": ...}`: along a straight edge, an axis, a sketch line, a round face's axis, or the normal of a flat face or a plane, in a feature's form (`{"body": "F1.b0", "face": "F1:top"}`, `"z"`, `"F5"`); `occurrence` where the reference is, when its component is placed more than once; `flip`. The direction is worked out on the design as it is, so it turns with the design and the results are then out of date. Geometry that is gone is a problem of `simulation_check`; adding or changing the load itself is refused then. A load with `direction` takes no `frame`, except a `remote` load, whose point and moment are given in it. A load without `direction` is written and read as before.
- **Reactions beside the loads:** each case of `simulation_results` (and of the solve's answer) has `reactions_sum` and `applied`, the supports' sum and the loads' sum, each a `force` (N) and its `moment` about the origin (N·mm). The two are equal and opposite. `applied` is what the mesh carries of the loads, a rotation's and a gravity's share among them; contact and bolt forces are inside the assembly and are left out. A nonlinear study's is the load at the step. A mode's shape has neither.
- **Generate Mesh:** `mesh_simulation_study` meshes the study's bodies without solving. It needs no support and no load. The mesh is the session's, and `solve_simulation_study` uses it body by body as long as the body's shape, its place and the study's mesh sizes on it stay as they are; a load, a support or a material changes no mesh, except a load's `area`, which the mesh is finer on. A study without a mesh (a propeller's, a pump's, an airflow's, an aircraft's) is refused. Beams and shells are divided by the solve and are listed in `idealised`.
- **`simulation_mesh`** answers that mesh, with `meshed` true, `solved` false and no `solver`, when the study has no current results; else its results' mesh, `meshed` and `solved` true. With `"brief": true` it answers what the mesh is without its surface, edges and worst elements.
- **The estimate** counts the elements the mesh sizes give on each body's surface and inside it, without meshing. `elements` is about how many the mesh will have, not a lower bound: the finished mesh may have fewer or more. Where the largest size alone makes the mesh it is mostly within a few percent, and was up to 28 % low on a small cube. A wall thinner than its elements has a number that follows its area, not its volume, and is counted so: about 1.5 elements for each triangle of its surface. Along a face narrower than its elements, such as a ledge, the mesher makes smaller ones, about twice as large as the face is wide, and they are counted too. The number is within about 25 % for a plate or a frame of such walls. It is less sure where a wall is between one and two elements thick, and for a body with many small curved faces or short edges, whose finished mesh can have up to about twice as many elements. `at_least`: counting stopped there, as the sizes ask for more elements than a mesh can have; `elements` is then about the fewest they ask for. `refused`: why a body's sizes could not be read. `memory.needed` is about what the study's analysis takes for so many elements, null for a topology study, which solves on a grid of its own; `fits` is false when that is more than `memory.limit`, half of the computer's free memory and at least 1 GiB. The solve decides by its own mesh.

```json
{"cmd": "edit_simulation_study", "name": "Bracket",
 "loads": [{"name": "Push", "faces": ["F1:side2"], "type": "force", "force": [250, 0, 0],
            "direction": {"type": "normal"}}],
 "load_cases": [{"name": "Working", "loads": [["Push", 1]]},
                {"name": "Limit", "loads": [["Push", 1.5]]}]}
{"query": "simulation_mesh_estimate", "study": "Bracket", "mesh": {"max_size": 2}}
{"cmd": "mesh_simulation_study", "name": "Bracket"}
```
