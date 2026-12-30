# Modeled Threads of a library component

A library's designs have their threads as data: cosmetic thread features and tapped holes. The view draws them as rings, and a design with many screws stays light. **Modeled Threads** is the choice of the component in the design, off by default, to have their grooves in its bodies. It is no option of the library and no row of its table.

| Where | Field |
|---|---|
| `insert_component`, `replace_component` with `library` | `modeled_threads` (default false) |
| `set_component_parameters` | `modeled_threads` (true or false; left out: as it is), alone or with `parameters` and `config`, for every occurrence or for `occurrence` alone. One undo step |
| The answers of `set_component_parameters`, `library_parts`, the `configure` and `form` queries of a component or a library's component, `library_show`, `library_search`, `library_configure` | `threads`: whether the component has a thread, modeled or not (null: not known, a library whose index was written before it kept the threads). `modeled_threads`: the choice, false or true, or null where there is nothing to choose: no cosmetic thread in the row, or no library component |
| `mount_preview` and its `analysis_shape` with `library` | `modeled_threads` (default false): the bodies with their threads modeled, as the insert makes them |
| The answers of `insert_component`, `replace_component` and `mount_preview` with `modeled_threads`, and of `set_component_parameters`, `set_occurrence_parameters` and the `configure` and `form` queries of a component whose choice is on (the two queries without values to try) | `cosmetic_threads`: how many of its threads stay cosmetic all the same (0: all are modeled); with any, `cosmetic_threads_message`: that in words. Neither is there while the choice is off |

```json
{"cmd": "insert_component", "library": {"id": "mitcad-parts", "component": "iso4762", "config": "M6x20"},
 "modeled_threads": true}
{"cmd": "set_component_parameters", "component": "ISO 4762 M6x20", "modeled_threads": false}
```

- **What is modeled**: each cosmetic thread feature and each tapped hole of the library's design, as if its `modeled` were on, with the size, class, length, offset and chamfers that it has. So are those of a component of another library in that design. A thread feature of a taper pipe thread (`npt`, `iso_taper`) is modeled with `taper`, from the end that its `location` names; cosmetic, its face stays as the library drew it.
- **A thread that cannot be modeled** (its size has no profile, it is of another size than its face in this row, a feature after it fails on its grooves) stays cosmetic, the others are modeled, and a warning says so: `A thread of this component cannot be modeled in this size, so it stays cosmetic` (`2 threads of this component …, so they stay cosmetic`). A derived part's is its feature's warning; a copy's and that of a component linked with its components are in the command's `link_messages`. The answers count them in `cosmetic_threads`, with the same words in `cosmetic_threads_message`. The choice stays: another size may be modeled.
- **Before it is inserted**, `mount_preview` with `modeled_threads` says the same of the size asked for, and with `properties` the `volume` of its bodies, grooves cut:

```json
{"query": "mount_preview", "library": {"id": "mitcad-parts", "component": "iso4762", "config": "M6x20"},
 "modeled_threads": true, "properties": true}
```

A library whose rows change a shank and not its thread's size has one that stays cosmetic in every other row: `"cosmetic_threads": 1`.

- **The choice stays** over another size, new values, `update_library_parts` and a saved file. Two components of one size, one with the choice and one without, can be in the design; a component of the same part, version, values and choice is reused.
- **A component linked as its bodies in its row** has no design in the document to model the threads in. Turned on, the same component is inserted with its options in its place, as Replace Component does it: the answer's `component` is the new one, and its occurrences keep their uids.
- **A copy** (`link` false) gets the choice in its own features: their `modeled` is on, and they are changed there afterwards.
- **Refused in words**: `<name> has no cosmetic thread to model`; `<name> is not a library component: its threads are changed in its own design`; `modeled_threads` with a `path`.
- **The parts list** and the drawings' parts lists count both ways as one part.
- **The file** has the choice at its top level, `modeled_threads`: the uids of the features that make the components with it (their derived part, or the base feature of one linked with its components). An older MitCad opens the design with the warning that a newer one wrote the field and it was not read. It then makes a derived part from its kept library design with the threads cosmetic; a component linked with its components shows the bodies saved in the file until its options are changed. Saved there, the design has lost the choice.

## The threads of linked bodies

`{"query": "threads", "linked": true}` gives the cosmetic threads of the bodies made in other designs (linked designs, library components, also inside other components), which the query's own list does not have. `"bodies": ["F3.b0"]` asks for these bodies only; it is refused without `linked`. The answer is a list of the query's fields: `feature` (the one that made the body here), `name` (the thread's in its own design), `body`, `linked` (true), `standard`, `designation`, `class`, `right_handed`, `modeled` (false), `major_diameter`, `minor_diameter`, `pitch`, `internal`, `start`, `end`, `radius`, `face` where the thread's face is known here, a multi-start thread's `starts` and `lead`, and a tapering one's `taper`, `start_major_diameter`, `start_minor_diameter` and `taper_from_end` (false: `start` is the end it starts at).

- Each thread is listed once per body, in the body's own coordinates, whatever the number of its occurrences: who draws them places the rings of one body for each.
- A copy of a linked body that a pattern, a mirror, a Derive or a Move with Copy made here has the body's threads, listed for the body the copy is or was joined to. One a pattern scaled has the size of the thread's series that suits it, as the query lists the design's own (M10x1.5 at 90 %: M9x1.25). One whose threaded face is gone, or that no size is small enough for, has none.
- So has a linked body that was scaled here, or joined to another body: the threads are listed for the joined body, where they are now and as long as what is left of their faces, at the size a scaled body gives them (M10x1.5 scaled by 1.2: M12x1.75; within 5 % its own size). A tapering one's start diameters are those where it starts then. A scale that leaves a thread oval leaves none.
- A thread whose size is given by a row (`custom` in the library's design) has the `standard` of its basis and the name of the standard's size that it has: `M6x1`, `1/4-20 UNC`.
- The library's design is evaluated for it when its threads are not known yet: ask for the bodies that are shown.
- The `interference` query reads the same threads ([Interference of threaded joints](../topics/interference-of-threaded-joints.md)). A modeled thread is in the body and is not listed.
