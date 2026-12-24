# Optimize Design: unused resources

What a design keeps that nothing in it uses, with what each item adds to the design file, and their removal in one undo step. The application's Optimize Design… window shows them (app/COMMANDS.md, "Optimize Design…").

| Query | Fields | Result |
|---|---|---|
| `unused_resources` |  | `{"kinds": [{"kind", "items": [{"id", "name", "bytes", "freed_by"}], "bytes"}], "bytes"}`, the kinds in the order below, a kind without unused items left out |

| Command | Fields | Result |
|---|---|---|
| `remove_unused_resources` | `items`: `{"kind", "id"}` as the query lists them | `removed` (`{"kind", "id"}` in the kinds' order) and `bytes`, what they added to the file as the query counts it for these items; one undo step `Optimize Design` that recomputes nothing |

```json
{"query": "unused_resources"}
```

| `kind` | Item | `id` |
|---|---|---|
| `library_texture` | a texture set fetched for a library appearance (`embed_library_texture`) | the library appearance's id |
| `appearance` | a design's own appearance | its id |
| `material` | a design's own material | its id |
| `print_profile` | a printer or process profile | its id |
| `sketch_block` | a sketch block | its number |
| `property_type` | an own property type (not those the print settings keep for their profiles and keys) | its name |
| `cam_machine` | a CAM machine | its id |
| `cam_post` | a CAM post of the user's own the design keeps | its id |
| `cam_holder` | a tool holder of the user's own the design keeps | its id |
| `table` | a table | its name |
| `parameter` | a user parameter | its name |

- `name`: as the design shows it. `bytes`: what the item adds to the file as the design's file form writes it: its entry, pretty-printed, plus the images that only it uses, as base64; an image shared with an item that stays is not counted, one shared by several listed items counts with the first. A material's hand-set purge volumes count with it. A library look's set that the save leaves out because nothing uses its look is not listed: the file does not hold it, so removing it would free nothing (it stays in the open design for undo and is gone once the design is opened again). A set that only unused items use is in the file and is listed with them (`freed_by`). Each kind's `bytes` is its items' sum, the answer's `bytes` all of them.
- **Used** is anything in the design that names the item, read from the design's file form (so every place counts, also one added later: a body's or a face's appearance, a component's, a material's list, an occurrence's look, a linked body's record, a Flex item, a filament change, a plastic rule's material, a property's value, a CAM setup's machine, a machine's post, a tool's holder, …) and from the model's own checks where the use is no name in the file (a sketch block's instances, a property type's properties, a user parameter's users as `delete_parameter` counts them, a table's readers). An appearance, a material and a library look are named by their id or their name, also as a quoted literal in an expression (`'Oak'`: a binding, a parameter, a table cell or a configuration value can evaluate to it); a table and a user parameter by their name as a word of an expression; a CAM post as its controller `my:<id>`; a holder by its name, case and spaces free. When unsure, an item counts as used: a text that only happens to match keeps it. A copy's `based_on` is no use. The design's own copy of the default material (`steel`) is always used.
- **A material's look**: a material uses no library look's set by being named. The set of its look (its `appearance`) is used while a body shows that look on at least one face: a body made of the material (its own, one from a component up its path, or the default material for a body with none) without an appearance of its own or its component's covering it (a body whose every face has an appearance of its own shows none of it). A face that keeps the look of the body it came from (Keep Appearances) shows it too. This applies to the built-in materials and the design's own alike, and is read from the evaluated design. The other looks a material offers (its `appearances`) are used only where something else names them. Two names of a material count: an own material that nothing names is an unused item, which uses the looks it lists; and while a body's material follows an expression, a text it can take a material from (`'brass'`, a table's cell) uses that material's look.
- **What the bodies show** follows the timeline: a suppressed feature makes no body and a failed one leaves the bodies it was given, so neither keeps a look. A feature after the timeline marker counts when it may make bodies (a new body, pieces, copies, a new component): what it would make is not known. A sketch, a construction feature or a feature that cannot make bodies (a fillet, a move without copies) does not. While it is not known what the bodies show (also while the design is not evaluated or is edited in place), the default material and every material the design names use their looks.
- `freed_by` (only when not empty): the listed items that alone use this one (an appearance that only an unused material lists, a parameter only an unused parameter's formula refers to); it can be removed only with them. The listing repeats until nothing more is freed; items that only use each other in a cycle stay.

```json
{"cmd": "remove_unused_resources", "items": [{"kind": "material", "id": "oak_copy"},
                                              {"kind": "library_texture", "id": "wood_walnut"}]}
```

- Undo brings every item back as it was (images, purge volumes, a set's texture) and redo removes them again.
- Each item is checked again: one that something uses other than the items removed with it (`The material Oak copy is in use: nothing was removed.`), an unknown one (`The design has no material oak_copy.`), an unknown kind (`There is no kind of unused item called …: the kinds are …`) or no item at all (`Choose at least one unused item to remove.`) is refused, and nothing is removed.
- A material takes its hand-set purge volumes with it, as `delete_material` does (a copy of a built-in material leaves the built-in one in its place). A library look's set goes as `embed_library_texture` with null takes it away, but as this undo step. Parameters go after those that refer to them, tables after the parameters that read them.
- The single-item deletes (`delete_appearance`, `delete_material`, `delete_print_profile`, `remove_sketch_block`, `remove_property_type`, `cam_machine_delete`, `cam_my_post_delete`, `delete_parameter`, `delete_table`) keep their own refusals.
