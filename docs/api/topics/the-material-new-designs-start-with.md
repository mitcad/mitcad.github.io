# The material new designs start with

The application's preference Default material (Preferences › Design; Steel by default) is the default material of a new design's root (`C0`, `set_component_material`), set as the design is made.

- **The key** is `mitcad/<id>` (a built-in material, else one of MitCad's library) or `user/<id>` (My library). A built-in material is named by its id; a library's one is copied into the design with its appearances and its `origin`, as `set_component_material` with `library` copies it. Empty and `mitcad/steel` add nothing: the design is as without the preference.
- **The initial state:** no undo step, and the design is not modified. The material's default appearance is the root's `appearance` in `component_materials`.
- **A project's new design:** the project command `new_design` takes the key as `material` (Folders and designs); refused with `text`, and when there is no such material.
- **`component_appearance`** in a row of the `bodies` query: the appearance a body shows from the component whose default material it is made of, when one was chosen with it (`set_component_material`'s `appearance_id`, or a new design's default material). Left out for a body with an appearance or a material of its own, and where none was chosen. The design's pictures, shaded drawing views and STEP, IGES, OBJ, USDZ and URDF files show the body in it too.
