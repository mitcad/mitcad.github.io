# Flow data of components

What a component tells about the flow of a liquid or a gas through it: its ends (its mount frames), the laws of the paths between them, junctions and stores. The format of a block, with an example of each kind of part, is in docs/libraries.md. The design keeps a block as it is written. Its values are worked out when they are read, so they follow every change of a parameter, a row or a component's options. MitCad does not calculate flows with them yet.

| Command | Fields | Effect |
|---|---|---|
| `set_flow_data` | `component` (uid or name; the design's root when left out), `data` (the block), `sources` (an object by ids, merged into the design's sources; a null takes one out) | sets the component's block in the place of what it had; undo step `Set Flow Data of Pump`, nothing recomputes; expressions are kept trimmed, with decimal points; refused in words: a value that cannot be worked out (`the path main: a value cannot be worked out: …`), an end without a mount frame (`the end end_c: there is no mount frame of its name`), a list that is not one, a path without an id or with one that is there already, a linked component, and a component made from a design with options that has flow data (`the flow data of … are those of the design it is made from; they change only there`); an unknown key or kind is kept; result the component's entry as the query gives it |
| `edit_flow_data` | `component`, `changes` (keys of the block with their new values, a null takes a key out), `sources` | changes these keys whole, what is left out stays; undo step `Edit Flow Data of Pump` (none when nothing changes); refused as `set_flow_data` is, and for a component without flow data (`… has no flow data`); result the entry |
| `remove_flow_data` | `component` | removes the block with the sources that no other block names; undo step `Remove Flow Data of Pump`; result `component` |

| Query | Fields | Result |
|---|---|---|
| `flow_data` | `component` (uid or name) or `occurrence` (its component's), or neither | the component's entry (refused without flow data: `… has no flow data`); without fields `components`, the entries of all that the design uses, each component once |

An entry has:

- `component`, `name`;
- `origin`: `own` (its own block, which the commands change), `design` (the design it is linked from gave it), `options` (its source design's, in its row and options) or `mirrored`;
- `row` (its configuration row, or null) and `options` (its options as written);
- `written`: the block as written, or null; `sources`: the sources that it names;
- `evaluated`: the block with numbers only, points inline and its `sources` in it, without the paths, junctions and stores whose `when` does not hold and without suppressed ends and the paths to them. A part that gives no value has `not_calculated` with why;
- `problems`: the parts whose values are not worked out, each `part` (`end`, `position`, `path`, `junction`, `store`, `block`), `id` and `text`;
- `not_calculated`: every part that a calculation gives no number for, in the same form: the problems, a path whose loss is not known, an unknown key or kind;
- `replaced_by`: the component around it whose flow data take the place of its own (`component`, `name`), or null.
- **Renames and deletes:** renaming a mount frame, a parameter, a table or a column rewrites the blocks. A parameter, a table, a column or a mount frame that a block uses cannot be deleted (`… is used by the flow data of Pump`), and a feature's parameter that a block uses stays as a user parameter when the feature goes. The `tables` query lists no problem for a table whose rows a block picks by a key, because each point of a curve repeats it.
- **Inserts:** the data go with a component as [purchased items](../topics/purchased-items-of-a-design.md) do. A design inserted with options gives them from its kept source in the component's row and options. A linked design, and a copy without its features, has the evaluated block, which is read again with the design's file, a new version of the library or another row. A copy with its features (Insert as a copy, Paste, Make Unique, Convert to Features, Save Component as Design) keeps the block as written, and the parameters and tables it reads come along under the names they get.
- **A design taken as one body** (linked without its components, or a part with options) gives its own block, or that of its only component with one. When several components inside it have flow data and it has none itself, they are not calculated, because it is not known how they are connected.
- **A mirrored component** has no mount frames, so its entry says that it is not calculated.
- **Libraries:** `library_check` looks at the data in every row; its answer has `drops`, each path's drop at 1 m/s in words. A component in the answers of `library_show` has `flow`: `laws` (the kinds of its laws) and `all_known` (whether every path is known in every row), or null without flow data and while the design is not read.
