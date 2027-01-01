# Simulation: aircraft loads

A strength study can carry what the air does to a wing, a tailplane or a fin. The load names an `aerodynamics` study; nothing is transferred.

```json
{"cmd": "add_simulation_study", "name": "Spar", "bodies": ["Spar"],
 "supports": [{"name": "Root", "faces": ["F18:bottom"], "type": "fixed"}],
 "loads": [{"name": "Level", "type": "aircraft", "study": "Aircraft1"},
           {"name": "Pull-up", "type": "aircraft", "study": "Aircraft1", "speed": 18, "angle": 8}],
 "load_cases": [{"name": "Level", "loads": [["Level", 1]]}, {"name": "Pull-up", "loads": [["Pull-up", 1]]}]}
```

- **The flight** is the one the aircraft study was solved in. `speed` (m/s) and `angle` (the angle of attack, degrees) take the place of the solved flight's, each by itself. A flight outside the range the method holds for is refused as `simulation_air_forces` refuses it.
- **It follows the aircraft study.** That study is calculated first when it is not current, and its key is a part of this study's: a change of it puts the results out of date. A rename is followed; a study that is gone is told by `simulation_check` (`load Level: there is no aircraft study Aircraft1`).
- **The bodies** are those both studies have, in the same place, that belong to a surface of the aircraft or to a control surface on it; of a linked wing, the parts of the Wing or the Wing Structure. Each surface's strips act on its bodies in this study, whichever they are: a spar alone carries the whole load of its wing. A surface with none of its bodies here gives no load, and a load without any such body is refused by the check.
- **Which half**: with `mirror` only the modeled half's strips act. Without it both halves' strips act where the surface's bodies reach to both sides; bodies that reach less than half as far to one side as to the other carry only the side they are on.
- **Each strip's whole force and moment** act near the strip's place on the bodies, and their sums are kept on any mesh. In the strips of `simulation_results` and `simulation_air_forces` they are `force` (N, at the strip's `at`) and `turning` (N·m), both in the design's axes.
- It takes no faces, no coordinate system, and no beams or shells. A topology study does not take it.

`simulation_results` of the strength study has `air_loads`, one for each load: `load`, `speed`, `angle`, the whole aircraft's `lift` and `drag` (N), `lift_coefficient`, `drag_coefficient`, `load_factor` (null without a mass), the `surfaces` whose strips act, the `force` (N) and its `moment` about the design's origin (N·mm) that act on the study's bodies, and the aircraft study's `warnings` about this flight and these surfaces. They stand among the results' `warnings` too, with the load's name before them. The study's notes say what is left out: the fuselage's own air load, and that the lift stays the same while the wing bends. Weight is a load of its own (`gravity`).

**A static study's parameters, kept results and range** go by the commands of "Simulation: parameters and kept results". Besides the listed parameters, `solve_simulation_range` takes `<load>.angle` (degrees) and `<load>.speed` (m/s) of an Aircraft Load, which are not listed:

```json
{"cmd": "solve_simulation_range", "name": "Spar", "parameters": [
  {"parameter": "Pull-up.angle", "first": 0, "last": 10, "steps": 5},
  {"parameter": "SparDiameter", "first": "8 mm", "last": "12 mm", "steps": 3}]}
```

- The load has the row's own flight in place of the solved one; the design and the study stay as they are. `use_simulation_values` puts the step's parameters into the design and its flight into the load, in one undo step.
- The numbers: for each load case `<load case>.max_displacement` (mm), `<load case>.max_von_mises` (MPa) and `<load case>.min_safety_factor`; `mass` (kg); for each Aircraft Load `<load>.lift`, `<load>.drag` (N), `<load>.lift_coefficient`, `<load>.drag_coefficient` and `<load>.load_factor`. There are no curves.
- A step that differs from the one before only by its loads is solved on the same mesh.
- `mitcad-cli simulate wing.mitcad Spar --range "Pull-up.angle=0:10:5"`.
