# Export Drawing Pack

The deliverables of several designs of a project written into one folder in one run (File › Project › Export Drawing Pack…, `mitcad-cli pack`). Not document commands: three functions of `mitcad_model_api`, JSON in and out, which the bridge gives the application and the CLI (`pack_file_names`). The application reads each design without a window, as its saved file (`load_design`, its links followed by `update_links`) or a saved version (`load_version`), recomputes it, and keeps that reading for the whole pack.

**`pack_items`** (`{"name": "<the design file's name>"}`), on a computed design: what it offers a pack. The answer has `name`, `stem`, `part_number` (the root's `Part number` property, or null), `units` (the design's length unit, the DXF files') and `rows`: the design's first, then each component that places bodies or has drawings, then each body. A row has `row` (`design`, `component`, `body`), `name`, `stem`, `part_number`, `component` (a component row's uid; a body's component), `body` (a body row's uid) and its items:

| Field | Items |
|---|---|
| `step`, `3mf` | an item (`{"kind": "step", "bodies": [...], "stem"}`), or null: the design's has no `bodies` (all of them, as File › Export…'s All bodies), a component's the bodies it places (its own and those of the components placed in it), a body's itself |
| `drawings` | the drawings of the design (all) or of the component (its own), each `{"kind": "drawing", "drawing", "name", "stem"}`; cut sheets are not offered; a body row has none |
| `flat_patterns` | the sheet-metal bodies of the row with a Flat Pattern that is valid (or none yet, which its export makes with a new item's settings), each `{"kind": "flat_dxf", "body", "name", "stem"}` |
| `face_stem` | a body row's: the stem of its faces' DXF files (`<stem> face`) |
| `faces` | a body row's planar faces, each face the kernel names and gives a plane of (as `export_face_dxf` takes it), the largest first (equal areas by name): `{"kind": "face_dxf", "body", "face", "name" (the body's), "index" (from 1 in that order), "area" (mm²), "stem"}`, the stem `<face_stem> <index>` (`face_stem` alone for a body's only planar face). So a design read without a window offers its faces as the one open in a window does |
| `notes` | why a kind is not offered, in words: `step` (`the design has no bodies`, `the component places no bodies`), `drawings` (`the design has no drawings`, `the component has no drawings`, `drawings belong to the design or a component`), `flat_patterns` (`the design has no sheet-metal body`, `the component places no sheet-metal body`, `the body is not sheet metal`, `the Flat Pattern of Bracket is not valid`), a body's `faces` (`the body has no planar face`) |

A stem is what the item's files are named after: the design's or a component's `Part number`, else its name (the design's file name); a body or a drawing alone in its component takes the component's stem, one of several adds its own name (`BR-100 Body2`, `BR-100 Drawing2`).

**`export_pack_items`**: writes items of one design. The request: `items` (each with `kind`, `path`, the fields of its kind and `replace`), `title` (the design's file name: a drawing's title where it has none, as its single export gives it), `colors` (the 3MF parts' colours by body uid, the view's, as File › Export… gives them; filtered to the item's bodies), `schema` (STEP, `ap214` default), `unit` (STEP, `mm` default), `refinement` (3MF, `medium` default), `units` (DXF; the design's when left out), `folds` (a Flat Pattern laid flat by triangulation: its fold lines too; default false). Each item runs the command its single export runs:

| `kind` | Command |
|---|---|
| `step` | `export` with `format: step`, `schema`, `unit` and the item's `bodies` |
| `3mf` | `export` with `format: 3mf`, `refinement`, `colors` and `bodies` |
| `drawing` | `export_drawing` of the kept `drawing` as `pdf` with `title` |
| `face_dxf` | `export_face_dxf` of `body`, `face` and `occurrence`, in `units` |
| `flat_dxf` | `export_flat_pattern_dxf` of `body` with `folds`, in `units` |

A file already at the item's path is left as it is (`kept.pdf is already in the folder; it was left as it is`) unless the item has `replace`. An item that fails is that item's `error` (the refusal as the application reads it, its names in the detail) and the others are still written. The answer: `items` (each `kind`, `path`, `written`, and `result`, the command's answer, or `error`), `written`, `failed`. Nothing is added to the design and nothing is an undo step; a request that is not one is refused.

**`pack_file_names`**: `prefix`, `stamp`, `separator` (default `_`), `existing` (the names of the files in the folder) and `files` (each `stem`, `extension`, `resolution`, `include`, default true). A file's name is the prefix, the stamp and the stem, each left out when empty, joined by the separator, with its extension; `<>:"/\|?*` and control characters become `-`, spaces at the ends and dots at the end go, an empty stem is `Unnamed`, and a Windows device name (`CON`, `COM1`, …) gets `_`. A name is taken when an earlier file of the pack has it (`duplicate`) or the folder has it (`exists`), compared without regard to case; the file's `resolution` then decides: `number` (the first free `<name> (2)`), `skip`, `replace` (a file in the folder only); none, or one that does not apply, leaves it unresolved and not written. The answer: `files` (each `name`, `conflict`, `resolution`, `write`), `unresolved`, `count` (the files written).

`mitcad-cli pack <plan.json> [--json]` reads a plan: `project`, `folder`, `prefix`, `stamp`, `schema`, `refinement`, `taken` (the resolution of every taken name; left out, taken names are listed and nothing is written) and `designs` (each `path`, `version`, `picks`: `{"row": "design" | <component uid> | <body uid>, "items": ["step", "3mf", "drawings", "faces", "flat_patterns"]}`, and `faces`: `{"body", "face", "occurrence"}`). It prints a line per file (`Written`, `Failed` with the reason, `Skipped`) and per kind asked of a row that does not offer it (`Unavailable` with its note); exit status 1 when a design cannot be read or a file fails.
