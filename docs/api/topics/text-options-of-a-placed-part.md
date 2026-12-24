# Text options of a placed part

A library part can have text options (Size `HEB 200`, Material `Steel S355J2`; parameters.md). `build_place` takes them in `part.parameters`, `build_edit` in `parameters`; everything that depends on them follows, as in a component inserted with options ([Options of inserted components](../topics/options-of-inserted-components.md)).

```json
{"cmd": "build_place", "part": {"library": "beams", "url": "https://example.org/beams.git", "rev": "v1.0.0",
  "component": "heb", "parameters": {"Size": "'HEB 200'", "Material": "'Steel S355J2'"}},
 "at": {"point": [0, 0, 0]}, "length": 500}
{"cmd": "build_edit", "component": "C2", "parameters": {"Material": "'Steel S235JR'"}}
```

- **Materials and appearances.** When the library's design binds a body's material or appearance, or a face's appearance, to its parameters (`material_expr`, `appearance_expr`), each body of the part has what its source's body has in the part's options. Else the part's material is its bodies' in the library's design, or that of the `build` block for the row the options choose. They follow every change of the row and options, in its undo step: `build_edit`, `set_component_parameters`, another version of the source, and an edit of the design's parameter that an option is bound to. A material or an appearance set on a body by hand, or bound in this design, stays.
- **The row the options choose.** A part whose options have the values of one of the table's rows is in that row, whatever `config` it was made in: its `build` block's `rows` entry (section, mass per metre, material) and its part number are that row's. Options that are no row's leave the row of `config`, else the default row.
- **Lists.** The designation writes an option's text for `{Size}` (`HEB 200 EN 10365, Steel S355J2, L=500`), in `build_parts`, `build_cut_list`, `parts_list` and the part's automatic name. A cut list row of such a part has `size` (`Size HEB 200, Material Steel S355J2`), and parts of other texts are other rows with stock of their own (`Beam (Size HEB 200, Material Steel S355J2)`). A timber member that its row names has `size` only with a text of its own. In `parts_list` each option's `value` in `options` is its text. The Build workspace's lists and their exports show these answers.
