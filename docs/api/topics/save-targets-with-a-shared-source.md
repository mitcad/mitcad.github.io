# Save targets with a shared source

The design presets and the explicit source saves (File > New Design, `new_design_document_from_preset`, `finish_edit_in_place`'s `discard` and `keep_pending`, the holder's Save writing the holder only) on a source shared by two assemblies, as the tests below check them:

- **Holder operations.** An Assembly preset places a linked slide twice, moves one placement to another row (`set_component_parameters` with `occurrence`) and drives the other's slider (`drive_joint` with `occurrence`). Saving it leaves the slide's file byte for byte as it was; reopened, both placements, the root's policy and a second assembly that links the slide read back as they were made.
- **Machining one placement.** The Assembly preset's root refuses a sketch until `set_policy` allows sketches and features; the assembly cut then machines one placement only, the permission is saved with the assembly, and the part's file and another assembly that links it have no cut.
- **Edit in Place on a configured link** is refused for a configured flat component and for the root of a configured linked subassembly: "<name> is linked with options; change the placement options, or open the shared source design". Neither representation reaches a source save.
- **Write access revoked while editing in place.** The source's save is refused ("cannot write …") and its file stays as it was; Finish is refused while edits are pending; `keep_pending` ends the mode with the edits still in the source's document; the holder's Save writes the holder only.

The new design is empty before the copy, so the parameters keep their names and the bindings stay as they were written. The curves keep the units their formulas were written in, here as in a copy into a design with other units (`expression_units`, [Equation curves in a sketch](../topics/sketch-commands.md#equation-curves-in-a-sketch)).
