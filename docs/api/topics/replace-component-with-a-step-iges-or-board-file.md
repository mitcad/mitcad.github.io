# Replace Component with a STEP, IGES or board file

`replace_component`'s `path` takes, beside a design file, a STEP or IGES file (`.step`, `.stp`, `.iges`, `.igs`, any case) and a circuit board's `.kicad_pcb`:

```json
{"cmd": "replace_component", "occurrence": "O3", "path": "parts/HD-45.step"}
{"cmd": "replace_component", "occurrence": "O3", "path": "boards/switchover.kicad_pcb"}
```

- **STEP or IGES:** the file comes in as `import_file` with `wrap` brings it in (Import's New Component): a copy in a new component named after the file, placed in the active component, then put in the old one's places as a design is. `structure` (`components`, the default, or `base`, as `import_file`'s) says how a STEP assembly comes in; it is refused with any other file. A STEP or IGES file is never linked: `link` left out or false; `link: true` is refused ("a STEP or IGES file comes in as a copy; it cannot be linked"). A changed file is not followed: replace the component again.
- **Board:** the file is linked as `insert_board` links it, read with the replaced component's board options (`board_options`) when it was a board, else with `insert_board`'s defaults; the link records the new path (relative to `base` as `insert_board` records it), so a board whose file moved is linked to it again. `link` left out or true; `link: false` is refused ("a circuit board stays linked to its file; it cannot come in as a copy").
- `parameters` is refused with either ("options are for a design file or a library part, not for a STEP, IGES or circuit board file").
- What used the old component's geometry is re-pointed as for a design file: by name (the old base feature read as the new one's, its faces by their names), else by place, else marked; the answer is the same (`references`, `unmatched`, `inserted_name`). A replacement of the old component's kind keeps its name in all occurrences: a STEP or IGES copy replacing a component of the design's own (an earlier import), a board replacing a linked board or design.
- `link` of a design file or library part still defaults to true.
