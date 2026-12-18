# Copy and Paste of bodies between designs

MitCad Cloud report: bodies of a library design of standard hardware (a screw and its nut placed against each other) copied and pasted into another open design as independent bodies, at the same relative placement, to cut recesses with them; and a copy of only some parts of a design with their history.

| Command or query | Fields | Result |
|---|---|---|
| query `copy_bodies` | `bodies` (each `{"body": "F2.b0", "occurrence": "O1/O4"}`: a body where it is shown; `occurrence` empty or left out for a body of the root), `occurrences` (occurrence paths, uids or names: their visible bodies) | `source` (the design's name), `count`, `names` (the bodies' names), `bodies` (each `name`, `brep` (its shape placed in the design's coordinates, the B-rep data as a base feature writes it), `mesh`, `material` and `material_appearance` (the material the design gives it and its default appearance there, as definitions), `appearance` (its own appearance or its component's, as a definition), `face_appearances` (painted faces by their place among the body's faces)) |
| `paste_bodies` | `bodies` (as `copy_bodies` gave them), `source` (a label) | `feature` (the new base feature), `feature_name`, `bodies` (one per copied body, in their order), `names`, `component` (the active one); undo step `Paste Screw` or `Paste 2 Bodies` |

```json
{"query": "copy_bodies", "bodies": [{"body": "F1.b0"}], "occurrences": ["O1"]}
{"cmd": "paste_bodies", "source": "Hardware", "bodies": [{"name": "Screw", "brep": {"format": "occt", "compression": "zlib", "size": 4211, "data": "eJ…"}}]}
```

- **What Copy takes.** Each chosen body where it is shown (a hidden one too), and the visible bodies of each chosen occurrence (with those of the occurrences inside it), each once, as they are placed now (the evaluated placements at the timeline marker), in the order chosen. The design does not change. Refused in words: nothing chosen (`choose the bodies or components to copy`), a body or an occurrence the design does not have at the marker, and a choice that shows no body (`what is chosen shows no bodies to copy: show the bodies to copy first`).
- **Kept anywhere.** The answer holds the shapes' data and the definitions of their materials and appearances, so it can be kept (the application puts it on the system clipboard) and pasted into this design or another, also after the design copied from changed or closed; nothing refers back to it.
- **What Paste makes.** One base feature at the timeline marker in the active component, with a body of each copied body (no link, no history; its `source` is the copied design's name, a label only). The copied design's coordinates are the active component's, so the bodies keep their placement relative to one another. Each body takes its name (`Screw (2)` when a body of the design has that name already, so no body there changes its name); its material and appearances come into the design as a linked design's do (Materials of inserted components): a built-in or library one, and one the design already has equal to it, are used as they are; another one comes in with a free id and name. One undo step. The bodies are ordinary bodies: Move, Combine and the other features take them.
- **Refused** in words, nothing changed: nothing to paste (`nothing was copied to paste: copy bodies or components first`), an active component that cannot change (a linked one, the assembly around a design edited in place: their own refusals), a body without its shape data (one kept in a project's store only: `a copied body has no shape data: copy the bodies again`) and data that is no body (`a copied body could not be read: copy the bodies again`).

**Insert as a Copy of chosen parts.** `insert_component` with `link: false` takes `parts` too (it was refused before): the design is copied with its history as a whole copy is, then only the chosen parts stay, in the insert's undo step. Every occurrence of the copy that is neither chosen, nor inside a chosen one, nor holds one is deleted as Delete on its row does (its joints go with it, what they placed stays where it is); the root's bodies not chosen are taken out by a `remove_body` feature at the end of the copy's timeline. The chosen parts keep the features that make them. A copy has a component's contents once for all its placements, so a component placed more than once whose placements are ticked differently is refused before anything changes: `a component placed more than once in the design is ticked differently in its places; a copy has what is in it once for all of them: tick it alike in each place`. A chosen root body the design does not have at the end of its timeline is refused and the insert taken back. `config` and `parameters` stay refused for a copy.

```json
{"cmd": "insert_component", "path": "hardware.mitcad", "link": false,
 "parts": {"bodies": ["F1.b0"], "occurrences": ["O2"]}}
```

In the application: Copy on body and component rows of the Browser and on bodies and components selected in the view, Paste on the active component's row or over empty space in the view, in any design window; Insert Component's Whole design / Choose parts… for a copy too (app/COMMANDS.md, "Copy and Paste of bodies between designs").
