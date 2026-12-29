# Export on Save

A design can write its STEP, STL and 3MF on each save, so that the files are never older than the design. The design keeps which formats, their options and the folder; in a new design nothing is ticked.

| Command | Fields | Result |
|---|---|---|
| `set_export_on_save` | optional `formats` (all the formats written, each with its options or null: `{"step": {"schema": "ap242"}, "stl": {}}`; `{}` turns it off; left out keeps them), optional `folder` (left out keeps it; null is beside the design) | `on`, `written`, `formats`, `folder` as the query's, `changed`. One undo step, `Export on Save`; no step when nothing changed. Nothing is written |
| `write_export_on_save` | `design` (the design file's absolute path: the files are named after it), optional `project` (its project's folder), `folder` (the folder this computer's user chose), `formats` (only these of the design's), `colors` (3MF, as `export`'s), `written` (what the caller knows of the files, below), `replace` (true, or a list of formats: a file that is there may be replaced, whoever wrote it; default false), `plan` (true: only which files, where) | `files`, `rolled_back`. No undo step |

| Query | Fields | Result |
|---|---|---|
| `export_on_save` |  | `on`, `written` (the formats a save writes), `formats` (each with its options), `folder` |

**The options** are those of `export`, without a path or bodies: STEP `schema`, `unit`, `coordinates`; STL `refinement`, `ascii`, `coordinates`; 3MF `refinement`, `coordinates`, `dialect`, `on_bed`, `center`, `drop`, `plates` (`one_file`) and `plate`. The bodies are the ones the design shows (`export` with `visible`), or the plates' with `plates` or `plate`. A format or an option of a newer MitCad stays in the design and is not written.

**The folder** (`in`): `beside` the design file; `design` with the `path` of a folder inside the design's own folder; `project` with the `path` of a folder of its project (empty: the project's own); `computer`, a folder each computer's user chooses, which the design never names. The paths are relative, with `/` between names. A path that leads out of the design's folder or its project is refused by `set_export_on_save`, and by the write too when a design file has one, also through a link. A folder kept in the design is made when it is not there; one of this computer is not.

**Each file** of `write_export_on_save`: `format`, `path`, `signature` and `status`:

- `written`: also `sha256`, `bodies` (their number) and `warnings`.
- `unchanged`: `written` has the same `signature` for the path, and the file is there. The signature covers the shown bodies, their names and looks and the options; of a 3MF for a slicer, on the print bed or of print plates also the print settings, the plates, the features and the hidden bodies, which a plate may hold.
- `foreign`: a file is there that is not the one in `written`, and `replace` does not allow it. It stays.
- `failed`: the older file stays. `why` is `folder_not_chosen`, `no_project`, `folder_outside`, `folder_missing`, `folder_not_made`, `not_allowed`, `disk_full`, `in_use`, `is_folder`, `read_only`, `unfinished`, `export` (the bodies cannot be written) or `other`; `detail` is the system's or the export's text.
- `stopped`: the application's run was given up. `planned`: with `plan`.

`written` is an object by format: `path`, `sha256`, `signature`, and `replace` (the user let this file be replaced). A file is written in a temporary folder beside its place and put there when it is whole. `rolled_back` tells that the marker is not at the end: the files have what is shown there.

```json
{"cmd": "set_export_on_save", "formats": {"step": {"schema": "ap242"}, "3mf": {}},
 "folder": {"in": "design", "path": "to print"}}
{"cmd": "write_export_on_save", "design": "/designs/Bracket.mitcad"}
```

A save by a command, `mitcad-cli` or MCP writes the design alone. The files follow when the caller asks: `write_export_on_save` after the save, `mitcad-cli run … --save <file> --export-on-save` or `document_save`'s `export_on_save` (docs/mcp.md).

The application writes after a save the user made, on a thread of its own, from a copy taken right after the design file was written (`prepare_export_on_save`).
