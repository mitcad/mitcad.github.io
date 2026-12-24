# The Symbol Library

A symbol is a block kept in a library: 2D geometry with a name, a group, search words, a base point and a size. Placed in a drawing it is a reference of a drafting block, placed in a sketch an instance of a sketch block, and every block command works on it from then on. There are three libraries:

| Key | Library | Kept in |
|---|---|---|
| `design` | This Design | the design's file; changes are undo steps |
| `my` | My Library | this computer's user library folder, for every design; outside a design's undo |
| `mitcad` | MitCad | the program; read-only: electrical symbols after IEC 60617 and pneumatic ones after ISO 1219 |

A symbol is named `library:name` or `library:id` (`mitcad:Lamp`, `my:s1f0…`), or by its name alone, looked up in This Design, My Library and MitCad in that order. Its **size** is `true` (True Size: its real size, so a view shows it at the view's scale) or `paper` (Paper Size: an annotative block, the same size on paper at every scale). Each symbol has a `version`, one more each time it is replaced.

**Placed symbols never change by themselves.** A library's symbol replaced, renamed or deleted leaves every drawing and sketch as it is; `symbol.update` brings the placed ones up to the library's present form on request.

A sketch block holds points and curves only: the texts, hatches and attributes of a symbol are left out in a sketch, and `left_out` says how many.

| Command | Fields | Does |
|---|---|---|
| `symbol.add` | `name`, `library` (`design`, the default, or `my`), `group` (`/` makes a subgroup), `words`, `size` (`true`, the default, or `paper`), `base` ([x, y] in the selection's coordinates; its middle when left out), `replace` (default false), and `sketch` with `items` (`c4`, `t5`), or `drawing`, `sheet` and `handles` | Export as Symbol: saves the selection; what was drawn stays. A name the library has is refused unless `replace` is true; the replaced symbol keeps its `group`, `words` and `size` where they are left out. One block reference or instance alone gives its block |
| `symbol.place` | `symbol`, `at` ([x, y]), `angle` (radians, default 0), and `sketch`, or `drawing` and `sheet` with `values` (attribute values by tag) | Places it by its base point |
| `symbol.update` | `sketch` and `instance`, or `drawing`, `sheet` and `handle` | Update from Library: every reference of the block in the drawing, or every instance in the design's sketches |
| `symbol.edit` | `library`, `ids`, and `name` (of one symbol), `group`, `words` | Changes what is given, for every symbol listed |
| `symbol.delete` | `library`, `ids` | Deletes them; the placed ones stay |
| `symbol.copy` | `from`, `ids`, `to`, `clash` | Copies them into This Design or My Library |
| `symbol.import` | `library`, `path`, `clash` | Adds a library file's symbols |
| `symbol.export` | `library`, `path`, `ids` (all when left out) | Writes symbols as one library file (`.mitcad-symbols`) |

`clash` says what becomes of a symbol whose name the library has: `refuse` (the default), `replace`, `keep_both` (the new one gets a free name) or `skip`. What changes This Design, a sketch or a drawing is one undo step. The commands that name a file (`symbol.import`, `symbol.export`) and the query `symbol_import` are not among those an external client may send.

```json
{"cmd": "symbol.add", "name": "Pump", "group": "Hydraulic", "size": "paper",
 "drawing": "D1", "handles": ["2A", "2B"], "base": [0, 0]}
{"cmd": "symbol.place", "symbol": "mitcad:Lamp", "drawing": "D1",
 "at": [50, 40], "values": {"TAG": "H1"}}
{"cmd": "symbol.place", "symbol": "Pump", "sketch": "F1", "at": [20, 0]}
{"cmd": "symbol.update", "drawing": "D1", "handle": "2C"}
```

Results: `symbol.add` gives `library`, `id`, `version`, `name`, `group`, `words`, `size`, `base`, `replaced` and `left_out`; `symbol.place` in a drawing `drawing`, `handle`, `block`, `view_scale` (the scale of the view beside it on a sheet, at which a True Size symbol is drawn) and `symbol`, in a sketch the sketch edit's with `block`, `instance`, `left_out` and `symbol`; `symbol.update` `updated` (false when it was up to date) and `symbol`, in a sketch also `lost` (constraints and dimensions on geometry the new form no longer has) and `left_out`; `symbol.edit` `symbols`; `symbol.delete` `deleted`; `symbol.copy` and `symbol.import` `added`, `replaced` and `skipped`; `symbol.export` `exported` and `path`.

On the drafting command line Add Symbol is the command `symbol`, alias `SY`: the symbol's name, then one insertion point after another, each placing it. An angle typed at the point prompt, or the option Turn 90°, turns the next ones; the attributes are asked after each point; Enter ends.

## `symbols` query

Lists and searches the libraries.

```json
{"query": "symbols", "text": "relay coil", "libraries": ["my", "mitcad"],
 "limit": 10}
```

- `text`: every word must be found in the name, the group or the search words (any case); the best match first. Left out, every symbol, those of `used` first. `libraries`: all three when left out. `used`: the symbols used last (`library:id`), the last first. `shown`: other texts the MitCad library's names and groups are shown as, by the English text, found too. `limit`: the most symbols listed.
- Answer: `libraries` (`library`, `title`, `count`, `groups`, `read_only`, `problems`: what could not be read, in words), `found` (how many the search found) and `symbols` (`library`, `id`, `version`, `name`, `group`, `words`, `size`, `recent`: its place in `used`, null for none, and `attributes`: `tag`, `prompt`, `default`).

## `symbol_picture` query

A symbol drawn about its base point.

```json
{"query": "symbol_picture", "symbol": "mitcad:Lamp", "pixels": 64,
 "sketch": true}
```

- `pixels`: how large it is painted (the fineness of its curves; 200 when left out). `sketch`: also `outline`, the lines a sketch takes of it in millimeters, and `left_out`.
- Answer: `rect` (its extents), `draw` (`lines`, `fills`, `dots`, `texts`, as the drafting view's groups) and `mm_per_unit`.

## `symbol_selection` query

What a selection would be as a symbol, as Export as Symbol starts with.

```json
{"query": "symbol_selection", "drawing": "D1", "handles": ["2A", "2B"]}
```

- `sketch` and `items`, or `drawing`, `sheet` and `handles`; `base`: the base point (when left out the selection's middle, or its block's own); `pixels` as above.
- Answer: `base`, `rect` and `draw` about it, `left_out` (what cannot be in a symbol) and `name` (its block's when the selection is one block, else null).

## `symbol_origin` query

Where placed blocks come from.

```json
{"query": "symbol_origin", "drawing": "D1", "handles": ["2C"]}
```

- `sketch` and `instances`, or `drawing`, `sheet` and `handles`.
- Answer: `placed`, one for each that was placed from a library: `handle` or `instance`, `library`, `id`, `version` (as placed), `name` and `latest` (its library's version now; null when the library has it no more).

## `symbol_import` query

What a library file would bring, before `symbol.import`.

```json
{"query": "symbol_import", "library": "my", "path": "marks.mitcad-symbols"}
```

- Answer: `count` (its symbols) and `clashes` (their names the library has already).
