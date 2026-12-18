# Selectable of a whole occurrence

Undo step `Make Part:1 Unselectable` / `Make Part:1 Selectable` (the occurrence's name) unless nothing changes; nothing recomputed; an empty path or one that is not placed is refused.

- The application's view picks nothing that occurrence places: its component's bodies and sketches and those of the occurrences inside it, whatever their own entries say. The other occurrences of the component keep theirs.
- Turned selectable again, the occurrence's own entry and every entry inside it go in the same undo step: a body's or a sketch's entry in that occurrence and any entry of an occurrence inside it, so that the view picks all it places again. Nothing changes, and no undo step is made, while none of them is there. Turned off, only its own entry is added; those inside it stay.
- Kept as the other entries are: `"display": {"unselectable": [{"occurrence": "O1"}]}` in the design file, the `document` query's `display.unselectable` while the path is placed. The sketch tools' body geometry (`plane_geometry`) leaves the occurrence's bodies out (`body_unselectable`).
