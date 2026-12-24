# The index of a library

A library may have a file `mitcad-library-index.json` beside its manifest with what the lists read from its designs (the format: docs/libraries.md). The library command `library_index` (Library commands) writes it:

```json
{"cmd": "library_index", "dir": "/home/me/my-parts"}
```

```json
{"dir": "/home/me/my-parts", "id": "my-parts", "file": "mitcad-library-index.json",
 "ok": true, "designs": 12, "bytes": 9120, "errors": []}
```

- `designs`: how many designs it has, `bytes`: its size. When a design cannot be indexed, `ok` is false, `errors` says which and why, and no file is written.
- `library_show`, `library_search` (`part_number`), `library_configure`, `library_build_candidates`, the `installed_libraries` query and the Build parts a feature chooses by itself (Mount Component's slot nut) read a component's table, options, form fields, part numbers and parts' frames from the index of the version they read. Their answers are the same as without it. An entry is used only while the version's design is the one it was made from (by the id git gives the file); else, and in a version without an index or with one of a newer format, the design is read. `insert_component`, `update_library_parts` and `library_diff` read the designs.
- `library_check` has an error when the index does not match the designs or cannot be read. `library_add` writes the index again with the design it adds, in a library that has one (`written` lists it).
- `library_submit` sends the index with the library's other files.
