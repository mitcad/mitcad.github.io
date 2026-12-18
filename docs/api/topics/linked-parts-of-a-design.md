# Linked parts of a design

A linked insert takes the whole design (as before), or only chosen parts of it: occurrences of the design, each by its path from the design's root (the form `reparent_occurrence` uses: `O1/O4`, or names: `Arm:1/Pin:2`), and bodies of the design's root by their uids.

```json
{"cmd": "insert_component", "path": "board.mitcad", "base": "/project/designs",
 "parts": {"occurrences": ["Bracket:1", "Frame:1/Chip:1"], "bodies": ["F3.b0"]}}
```

- **What comes in.** Each chosen occurrence comes in as the design places it, in the design's coordinates, with the components in it. A component the design places twice comes in once for each chosen occurrence: one of its two occurrences chosen brings that one only. An occurrence chosen inside a parent that is not chosen comes in alone, where the parent's placement puts it. A body lies in the most particular chosen part it is in. Only visible bodies come in, as a whole-design link takes them; a chosen occurrence the design hides brings nothing while it is hidden.
- **The link records them** (in the design file as the component link's `parts`: each `occurrence` (uids from the design's root) or `body`, its `name` there and the numbers of the bodies it gave, `bodies`). A design file without `parts` links the whole design, so designs saved before do not change.
- **With `copy_into_project`**: the parts are resolved against the copy, which has the file's occurrences and body uids, so the `link_parts` query of the file asked for (before anything is copied) gives the paths and uids to send; the link records them with the copy's path. A part the file does not have is refused after the copy is made, as any refused insert is (the copy stays).
- **Reading the file again** (`update_links` on opening, `update_link`: Update Link, Update All Links and the changed-file notice) takes only the chosen parts' visible bodies; a change elsewhere in the design changes nothing in the link. Show as Envelope (`set_link_envelope`) makes the envelope of what the link holds; another component shown so is one that links the same parts of the same file.
- **A chosen part the design no longer has** keeps its saved bodies, and the read's messages say so in words, with no ids or paths: `Bracket:1 is no longer in board.mitcad; its saved shape is kept`.
- **Body ids stay.** Each part's bodies keep their numbers in the base feature (`<feature>.b<number>`) and their face names where they can, so that what uses one part keeps working when another part is taken out or added; a whole-design link switched to parts gives each part's bodies the ids they had in the whole design (while the file is unchanged).
- **Refused:** `parts` with `"link": false` (a copy takes the whole design), with `library`; no part at all (with `config` or `parameters` the parts are read in a preset or options: Chosen parts in a preset); an occurrence the design does not have; a body uid that is not a body of the design's root.

| Command | Fields | Result |
|---|---|---|
| `insert_component` | `parts` (`occurrences`: paths, `bodies`: uids) besides its other fields | as without, plus `parts` (below) |
| `set_link_parts` | `component` (a linked component: uid or name), `parts` (as `insert_component`'s; null or left out: the whole design), `base` (the folder of a relative link path; left out: the design file's) | `component`, `changed` (false: it linked those parts already, no undo step), `parts`, `messages` (a line per chosen part the design no longer has), `bodies` (the component's bodies now) |

| Query | Fields | Result |
|---|---|---|
| `link_parts` | `component` (a linked component), or `path` (a design file, against `base`), `base` | `file` (the file's name), `occurrences` (the design's tree from its root: `uid`, `name`, `path` (uids, `O1/O4`), `visible`, `children`), `bodies` (the root's bodies at its marker: `uid`, `name`, `visible`), `chosen` (the component's `parts`; null for the whole design or with `path`), `rows` (the design's configuration rows' names in its table's order; empty without a table), `default_row` (null without rows), which Insert Component offers, and `closed` (Only these rows; else the rows are presets) |

`parts` in a result: `{"occurrences": ["O1", "O3/O4"], "bodies": ["F3.b0"], "names": ["Bracket:1", "Chip:1", "Body1"]}` (names in the order of the parts: occurrences first, then bodies), or null for the whole design. The `components` query lists a linked component's `link_parts` in the same form.

**Choosing again** (`set_link_parts`, Choose Linked Parts...) reads the file from the link's path, as Show as Envelope does, and changes the choice in one undo step, `Choose Linked Parts of <component>`; nothing changes when the component links those parts already. A part chosen before keeps its bodies' ids; one the design no longer has keeps its saved bodies with the message; a new one must be in the design. A design linked with options is read in its options; a library part is refused.

**What used a part no longer chosen.** A joint whose origin is on a body of a part no longer chosen keeps the place it had there (its frame, kept with the link in the design file) and gets the warning "the geometry it joins to is in a part of the linked design that is no longer linked; it keeps the place it had there" (in words, no names, ids or paths; the place shows on hover); choosing the part again lets it follow the part again. Sketches and features that used its geometry behave as with any reference to geometry that is gone (a projection keeps its last curves).
