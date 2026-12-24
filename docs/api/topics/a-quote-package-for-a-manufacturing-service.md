# A quote package for a manufacturing service

`export_quote_package` writes one Zip of what a manufacturing service's online quote needs of the bodies: `{"cmd": "export_quote_package", "path": "vise.zip", "bodies": ["Jaw"], "process": "machining", "formats": ["step", "pdf"], "max_bytes": 100000000}`. It is not an undo step and changes nothing in the design.

| Field | Meaning |
|---|---|
| `path` | the `.zip` file, written over; whole or not at all |
| `bodies` | the bodies to send, by uid or name, each once |
| `process` | `machining` (the default): solids; `sheet_metal`: sheet-metal bodies, with their Flat Patterns |
| `formats` | the formats the service takes, of `step`, `pdf` and `dxf`; all three when left out. `step` is required |
| `max_bytes` | the Zip must be smaller than this; no limit when left out |
| `title` | the title of a drawing that has none, as `export_drawing`'s |

**The files**, in this order in the Zip:

- a STEP file of each body, in millimeters, in its own component's coordinates: a body placed many times is one part. It is named after the body; characters that file systems refuse become dashes, and a second body of the same name gets `Jaw (2).step`;
- with `sheet_metal` and `dxf`, each body's Flat Pattern as DXF (`export_flat_pattern_dxf`) in millimeters, named as its STEP file;
- with `pdf`, the drawings of the bodies. A sheet goes along when its views show at least one of the bodies and no other body, and none is a view of another design. When every sheet of a drawing does, the drawing is one PDF, else each such sheet is one. The only PDF of one body is named as its STEP file (`Jaw.pdf`); one of several is `<body> <drawing>` and a drawing of several bodies `<drawing>`, with the sheet's name after it for a sheet written alone. Cut sheets are not sent.

**Refused in words**, and then no file is written: no body, an open surface, a mesh, an empty body, with `sheet_metal` a body that is not sheet metal (each with the body's box as the place), and a Zip that would not be smaller than `max_bytes`.

**The answer:** `path`, `size` (bytes) and `files`, each with its `name` in the Zip and its `kind`: `step` and `flat_pattern` with `body`, `drawing` with `drawing` (uid) and, for a sheet written alone, `sheet` (index).

Which service it is the model does not know: the application's table of services gives the process, the formats and the limit (Send to a manufacturing service).
