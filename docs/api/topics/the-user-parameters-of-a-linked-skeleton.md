# The user parameters of a linked skeleton

A design linked as a [skeleton](../topics/bodies.md#designs-without-bodies-linked-for-their-sketches-and-construction-geometry) (linked whole for its sketches and construction geometry, with bodies or without) gives its user parameters to the design that links it: one set of values for every design made around it. They are parameters of the kind `linked`, used by name as the design's own are: in features, sketch dimensions, user parameters, options of other components (`parameters` of `insert_component`) and `{param:Width}` in properties and drawing texts.

```json
{"query": "parameters"}
```

```json
[{"name": "Width", "kind": "linked", "expression": "400 mm", "unit": "mm",
  "comment": "Frame width", "group": "Common/Frame",
  "source_parameter": "Width", "source_component": "Common", "…": "…"}]
```

- **What comes.** Every user parameter, text parameters too, with its value, unit and comment; the ones that design itself has from a skeleton it links come along. Its model parameters (`d1`) stay behind, and so do limits, allowed values, and what is published there: the value is the limited one.
- **Read only.** `set_parameter`, `rename_parameter`, `delete_parameter`, `set_parameter_group` and an import that changes one are refused (`parameter Width is a linked design's: change it in that design, then update the link`). `expression` is the value written out.
- **`group`** is the linked component's name, with the group the parameter has in its design below it. It is shown, not one of the design's own groups: `parameter_groups` does not list it.
- **`source_parameter`** is its name in the linked design, **`source_component`** the linked component's name; `source_gone` is `true` when that design no longer has it. `used_by` as for a user parameter.
- **Followed.** `update_link`, `update_links` and Edit in Place take the values, units, comments and groups in the same step as the geometry, and everything that uses them is computed again. A parameter is found by its number there, which the design's file keeps: one that was renamed is renamed here too, and the expressions and texts that use it follow, also when its old name is another parameter's there now (`Width` renamed `Outer_Width` and a new `Width` made, or two that swapped names, in one save). The renames of one read are taken together: a name that another renamed parameter leaves is free.
- **Found by its name** there when that design no longer has the number, or the number measures another kind of thing now (an angle, once a length).
- **Numbers that are new.** The name comes first in two cases, as the numbers changed without a rename: another design is in the file's place (made again: its statistics have another `created`), whose numbers are not looked at; or a MitCad that kept no numbers saved the file after a parameter was deleted (the file has none, and one followed here is missing). A file made again by a program that writes no statistics cannot be told from the same design changed: its numbers are followed.
- **Gone from the skeleton.** One that nothing here uses goes. One that is used keeps its last value, and each read of the links says `Common: its design no longer has the parameter Height, which this design uses; it keeps its last value until nothing uses it`.
- **A name that is taken** by another parameter or a table here gets the linked component's name before it (`Common_Width`), with the line `Common: its parameter Width is named Common_Width in this design, which has another Width` in `link_messages`. The name stays when the other goes.
- **A value that cannot be used here** (a division by zero, a strict limit, another kind of unit where it is used) is refused for that parameter alone: it keeps its last value, with a line, and the skeleton is read for it again the next time the links are.
- **Without the file** the last values stay: they are saved with this design, which opens and builds. The line is `Common: its design could not be read, so its parameters keep their last values`.
- **When the link goes** (its last occurrence deleted, options or chosen parts given to it, its component converted to features), each of its parameters that something uses becomes a user parameter with its last value (`Height no longer follows a linked design: it is a user parameter of this design now, with its last value`), and the others go. `replace_component` of all occurrences hands them to the replacement's parameters of the same name first.
- **Not for** designs linked for their bodies alone, linked with options or a configuration row, with chosen parts, libraries' components, boards and Drawing Only designs. A subassembly linked for its bodies gives none of the parameters it has from a skeleton. A copy (`"link": false`) has the design's parameters as this design's own.
- **A link made before** takes them from its file, changed or not, when the design is opened or its links are updated.

In the design's file such a parameter has `linked`: `component`, `source` (its number there), `created` (when that design was created, left out while not known), `name`, `group` and `gone`. A user parameter's number is saved as `id` where it is not one past the parameter's before it, and the number of the next parameter as the top-level `next_parameter` where it is not one past the last one's. A number that a saved file has had is given to no other parameter, also when an undo takes the parameter back (`Depth` added, saved and undone, then `Gap` added) or an older version without it is restored, or opened and saved over the design: the designs that link the file keep the last value of `Depth` and say that it is gone. The older version is otherwise written as it was. A parameter added and undone between two saves leaves the design unchanged and its file as it was.
