# Files and version history

## Design files

A design is one `.mitcad` file. The file format (version 2, a single-file design; version 3, a design in a project; the B-rep store, the per-user display state) is in docs/architecture.md. What callers see:

- In a project (a folder with `.mitcad/project.json`, the nearest one above the file) a base feature body's `brep` refers to its data in the project's store: `{"format": "occt", "compression": "zlib", "size": 6146, "sha256": "3fa9…e1"}`, the data in `.mitcad/brep/3f/3fa9…e1.brep.zlib`. A `brep` with `sha256` in a command is such a reference too.
- A reference whose data is missing or damaged stays a reference: its base feature fails (`body 0: its B-rep data … is missing from the project store (.mitcad/brep)`) and the `document` query's `warnings` say so. Saving a document with an unresolved reference keeps it, so even a single-file design is then version 3.
- Sizes are checked before data is inflated: a `brep` whose `size` is above 512 MiB, or more than 64 times its zlib data plus 1 MiB, does not load (`B-rep size … is too large …`), nor does a file whose B-rep data adds up to more than 2 GiB; a store file of such a size is damaged (`the file … is damaged: its declared size is …`). A library source's design in the store that decodes to more than its limit leaves the source a reference with the warning `library_sources[0] (S1): the file … is damaged: it decodes to more than … bytes`.
- The display state is written to `.mitcad/local/display/<path in the project>.json` in a project, inside the file otherwise.

No JSON commands; Rust and the bridge (names in brackets):

| Function | Meaning |
|---|---|
| `from_json_in(json, store)`, `to_project_json(store)` | with any `BlobStore` |
| `load_warnings` (bridge) | what loading changed |
| `to_json` | always the single-file design (autosave, the import's process) |
| `find_project(path)` (bridge) | the folder of the project a file is in, or `""` |

`mitcad-cli project init <folder> [--author A] [--no-history]` and `mitcad-cli convert <in> <out> [--format v2|v3|auto]`; `--save` of the other commands writes as auto does.

## Comparison of versions

What differs between two designs, `from` and `to` (two design files, two versions, or a version and the open document), in the model's terms (`mitcad_model_diff`). Both are snapshots of whole documents; nothing is computed unless the geometry is asked for.

- **Parameters** by name: added, deleted, renamed (the same value slot of a feature uses the other name, or a user parameter has the same expression, unit and comment under another name), and changed expression, value (also one that follows other parameters), unit, comment, kind, owner, favourite. Expressions are compared with renamed references under their new names; a dimension name that went with a deleted feature and came again with a new one (`d6`) is two parameters.
- **Timeline** by feature uid: added, deleted, moved (the features outside a longest run that keeps its order in both), modified: the entry (name, suppressed, component, visible), the definition field by field in its file form (`extent.distance d3 -> d7`; lists of objects by their `id`, else index by index; B-rep data by SHA-256 and size) and the values of its parameter slots (`distance 10 mm -> 15 mm`). A sketch's entities, constraints and dimensions are compared by id: counts, added, deleted and changed ids, and the entities of which only the solved position or size changed (`moved`); where a dimension's value is shown is ignored.
- **Document:** `units.length`, `units.angle`, `marker` (`{"position", "after", "end"}`), `active_component`.
- **Components**, **occurrences** (placements as `moved by [x, y, z] mm and turned a deg`), **bodies** (names, visibility, material, appearance), **timeline groups**, **named views**, **analyses** and the sheet-metal **Flat Pattern** items by body uid (`Flat Pattern of Bracket`: fixed panel, orientation, viewed side and display choice).
- **CNC**: the setups, operations and toolpath patterns, the machines with their tools, the nests, and the posts and tool holders the design keeps, by their ids (a machine by its name, a tool by its number, a pattern by its operations): added, deleted, renamed, moved in the order or to another setup, and changed field by field with the names the panels give the fields and the values in the design's unit (`Feed 800 mm/min -> 1000 mm/min`); a changed expression with the value it gives, as a feature's. What Generate and posting write is no change: the kept toolpaths and their fingerprints (`generated`), `posted` and `next_id`.
- **Geometry** (optional): the volume and area of each body at the marker of the two computed documents, and their sums.
- The display state is not compared (it is per user).

| Field | Content |
|---|---|
| `identical`, `summary` | nothing differs; one line, `d3 20 mm -> 25 mm, +1 feature, 2 features modified` |
| `document` | field changes: `field`, `from`, `to` (null: not there), `text` |
| `parameters` | `kind` (`added`, `deleted`, `modified`), `name`, `renamed_from`, `owner`, `owner_name`, `from` and `to` (`expression`, `unit`, `value`, `text`, `comment`, `kind`, `owner`, `published`, `type`, `group` when the parameter is in one), `fields` (what differs; `form`: its form fields), `text` |
| `features` | in `to`'s order, deleted ones where they were: `kind` (also `moved`), `uid`, `name`, `type`, `from_index`, `to_index`, `moved`, `fields` (field changes), `values` (`slot`, `label`, `from_parameter`, `to_parameter`, `from`, `to` in mm or rad, `from_text`, `to_text`, `text`), `sketch` (`entities`, `constraints`, `dimensions`: `from`, `to` counts and `added`, `deleted`, `modified` ids; `moved`), `text` |
| `components`, `occurrences`, `bodies`, `groups`, `views`, `analyses`, `appearances`, `flat_patterns` | `kind`, `uid` (not for groups, views and analyses; the body's for Flat Patterns), `name`, `fields`, `text` |
| `cam` | left out when nothing of the CAM differs: `setups` (in `to`'s order, deleted ones where they were), `machines`, `nests`, `posts` and `holders`. Each change: the item's id (`cam_setup`, `cam_operation`, `cam_pattern` with one of its operations' ids, `cam_machine` with its name, `cam_tool` with its number, `cam_nest`, `cam_post`, `cam_holder`), `kind` (also `moved`), `name`, `moved`, `place` (`added after Pocket 1`), `fields` (`field`, `label`, `from`, `to`, `from_text`, `to_text`, `text`), `items` (a setup's operations and patterns, a machine's tools), `text` |
| `geometry` | with the geometry: `bodies` (those that differ: `kind`, `uid`, `name`, `volume` and `area` as `from`, `to`, `change`, `relative`, `text`), `volume`, `area` (sums), `errors` |

Texts use `->` and ASCII units (`mm^3`). The texts above (`text`, `to_text`) name features, bodies and the rest with their uids and list a sketch's ids: they are the agents', the CLI's and the log's. The text for a person (the Version History window) names them only by their names (`Extrude1: distance 20 mm -> 25 mm`, `Fillet1 (fillet): added after Extrude1`, `Body1: volume …`), counts a sketch's items (`Sketch1: sketch entities: 8 -> 11, sketch entities added: 3`, each count a whole message), says a field whose values name internal ids only as changed (`profiles region changed`), and gives the summary with the document's fields so (also each version's `changes` in the version history's list); no topological names, region keys or ids. Its counts are whole messages with the count after a colon (`features added: 1`, `bodies changed: 2`, `sketch entities moved: 2`), each a template of the model's messages, which the Version History window shows in the interface language part by part; the agents' summary keeps `+1 feature, 2 bodies changed`. The window shows the whole comparison so too: the summary, the section titles, `No differences`, `Total:` and the fixed words of a line (`added`, `suppressed`, `added after …`, `volume …`) in its own words, each other part of a line (parts joined by `; `, or `, `) as a model message; names, numbers, values and field names stay as they are. The section `CNC:` has a line for each setup that differs or in which something does (`Setup 1:`), with its operations' and patterns' lines indented under it, then the machines with their tools, the nests, the posts and the holders (`Mill (machine): added`); the summary counts them (`CNC operations changed: 1`). The window gives the fields' names as the panels show them in the interface language, and a click on a setup, an operation or a toolpath pattern selects its row in the Browser of the open design. Entry points:

- The version history's `diff` command: `path`, `from` (a version), `to` (a version; left out: the file as saved in the folder); the answer adds `path`, `from` and `to` (ids; `to` null for the saved file), `text` (`command_text`: `Changes in part.mitcad from abc1234 to def5678:` and the text) and `plain_text` (the text for a person). An older version is read under the path the file had there. B-rep data is compared by SHA-256, so no store is read.
- The bridge's `diff_documents(from, to, options)` for two documents (the open one and a version from `load_version`): options `text`, `plain` (the text for a person, with `text` or in the answer's `text`), `geometry` (the bodies as last computed; compute the versions first, as a job), and `from`, `to`, `path` to name them in the answer.
- `mitcad-cli diff <a.mitcad> <b.mitcad>` and `mitcad-cli diff <file> <version> [<version>]`, with `--json` and `--geometry` (both recomputed, linked components not followed).
