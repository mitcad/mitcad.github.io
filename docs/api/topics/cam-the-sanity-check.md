# CAM: the Sanity Check

`cam_sanity_check` gives a setup's report before its program is posted, as one HTML page with its pictures in it (docs/cam.md "Sanity Check"), and after posting compares the saved file with the program an earlier check reviewed. The design is unchanged, and no toolpath is generated.

| Field | Meaning |
|---|---|
| `setup` | the setup |
| `design`, `version`, `labels` | as `cam_setup_sheet`'s; `cam_setup_sheet_labels` lists the report's words too |
| `resolution`, `max_nodes` | the stock's grid, as `cam_playback`'s |
| `leftover`, `tolerance` | Simulate's Leftover Stock and Tolerance (mm); left out, the operations' stock to leave when they all leave the same (else 0), and 0.05 |
| `reviewed` | the `reviewed` of an earlier answer: the program to compare with |
| `posted` | the file saved since: `{file, text or error, dialect, label, units, operations, copies}`, `operations` and `copies` only when some were posted; `files` (how many) for a program split by tool |

The answer is `{setup, title, html, passed, flags, compare, reviewed}`:

- `flags`: `[{level, check, message, operation, name}]`, the gravest first. `level` is `fail`, `look`, `unchecked` or `pass`; `check` is `setup`, `toolpath` (one for each active operation), `program`, `coolant`, `material`, `plunge`, `leftover` or `loose`; `operation` and `name` when it is about one operation.
- `passed`: every active operation is up to date and the program posts with nothing the post gate holds it for. Only then it has `reviewed`, `{text, setup, name, operations: [{id, name, copy}], dialect, label, units}`: the exact program. The model keeps none of it; whoever asks does, and keeps the one before when an answer has none.
- `compare`: `{state}`: `not_posted`, `not_kept` (no `reviewed` given), `files`, `unreadable`, `same` or `changed`; the last two with `changed`, `removed`, `added`, `changes` (as `cam_post`'s `compare`), `complete` and `choices` (of `dialect`, `units`, `operations`, `copies`, those that differ).

When an active operation is not up to date, or the setup has a problem of its own, what needs the whole program is `unchecked`; the coolants, the stock, the heights and the toolpaths that are up to date are still told. A turning setup has no plunges, leftover stock, loose pieces, heights or pictures: they are `unchecked`.
