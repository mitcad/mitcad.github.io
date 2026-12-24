# Ground first component

Preferences › Design › Ground first component (off by default) grounds the first component of a design, so that it is not dragged away from the design origin by mistake. Two places use it:

- **A new design** made with it starts with its Component1:1 grounded, as its initial state: no undo step, not modified, and still as empty as a new design (`has_content` is false, so an import into it asks nothing). The presets that start with the root alone (Assembly, Component, Drawing Only, an own preset) have nothing to ground.
- One undo step takes back both. An occurrence the edit only moved into the root, one placed beside another occurrence of the root or inside another component, and every later one stay as they are. `ground_occurrence` frees it as any other.
- **Not the Build tab's commands** (`build_place` and the other `build_…` commands, `add_casework`, `add_gear_drive`): they ground what they place by their own rule, the flag on or off. The first part placed without `at.geometry` is grounded; one on a plane, a point or a face is held by its joint and follows it; a timber frame, a casework and a gear drive are not grounded.

The flag is runtime context of the document (`ground_first_component`), never saved or undone, off by default. The application sets it for the whole process with the bridge's `set_ground_first_component(on)` (at start and when the preference changes); each document `command` then takes it, except a file's import (`import_f3d` and the others the memory guard knows as imports, and `import_file`), which replays the file's design as it is. Opened designs are not changed by it.

```json
{"cmd": "new_design", "path": "Bracket.mitcad", "units": "mm", "ground_first": true}
```

A move of the grounded occurrence is refused as for any grounded one (`Component1:1 is grounded`).
