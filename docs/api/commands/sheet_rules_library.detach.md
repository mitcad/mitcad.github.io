# `sheet_rules_library.detach`

Detach from Library: sheet rules of the design that came from a library forget where they came from and are never offered its changes. Their values stay. One undo step.

A command of [Insert Sheet Parts › The Sheet Rules Library](../topics/insert-sheet-parts.md#the-sheet-rules-library). Run as `{"cmd": "sheet_rules_library.detach", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `feature` | string |  |  | yes | The sheet_rules feature, by uid (F2) |

## Example

```json
{
  "cmd": "sheet_rules_library.detach",
  "feature": "F2"
}
```

## Result

features.

## Refusals and errors

- `library_rules` gives every value, so other fields beside it are refused; `project` is needed only for `project`.
- **Commands** (namespace `sheet_rules_library.`, class file IO; each that writes a file or the design is one undo step that takes the file back too; the values in `rules` may be expressions and are stored evaluated; `stamp` as the query gave it: refused when the file changed since):
- Built-in rules are refused.
- A standard box's rules are refused.
- `import` (`library`, `path`, `clashes`: `keep_existing`, `replace` or `keep_both`): the file is checked whole first; items the place has with other values follow the one choice and are refused without it.

## In the reference

Sheet rules made once and used in every design: in **This project** (`project`), **My library** (`user`) and **Built-in** (`built_in`: common thicknesses of steel, stainless steel and aluminum, read only).

**Files.** One JSON file per item in `sheet-rules/` of the user's library folder (`MITCAD_PRINT_LIBRARY_DIR` or the one the application sets) and in `print-library/sheet-rules/` of the project:

```json
{"format": "mitcad-sheet-rules", "schema": 1, "rules": [
  {"id": "t0123456789ab", "version": 1, "name": "Shop 1.5",
   "category": "Brake", "material": {"id": "steel", "name": "Steel"},
   "rules": {"thickness": 1.5, "bend_radius": 2,
             "allowance": {"type": "bend_deduction", "deduction": 2.9},
             "reference_side": "front",
             "bend_relief": {"type": "round", "width": 1.5, "depth": 3.5},
             "corner_relief": {"type": "round", "width": 1.5, "depth": 3.5},
             "process": "metal"}}]}
```

- `rules` has every field of a `sheet_rules` definition as fixed numbers in mm. A bend table is its rows, a shipped table's too, never a path.
- `id` is unique in its place and has nothing to do with the file's name. `name` is unique in its place, one line of at most 100 characters. `category` (free text) and `material` may be left out; the material is a label that never sets a body's.
- `version` is 1 when made and rises with each change of a value; another name, category or material does not raise it.
- A file that cannot be read, is of a newer `schema`, or holds an id or a name another file of the place has is reported (`problems`) and left out; the others load. The folders are read on every call. An exported file has the same form with any number of items.

**Choosing library rules.** The `rules` a sheet feature is added with (those that take new rules inline: `sheet_face`, a sheet of its own from `sheet_contour_flange`, `sheet_contour_roll`, `sheet_lofted_flange`, `sheet_bump_bend` and `sheet_convert`) and a `sheet_rules` definition itself may name them:

```json
{"cmd": "add_feature", "def": {"type": "sheet_face",
 "profiles": [{"sketch": "F1", "region": "r{…}"}],
 "rules": {"library_rules": {"library": "user", "id": "t0123456789ab",
                             "project": "<project folder>"}}}}
```

Such a command is of the file IO class. The model adds a `sheet_rules` feature with a full copy before the feature, in its undo step, named as the library's rules (`Shop 1.5 (2)` when the design has that name); for a `sheet_rules` definition the query `default_feature_name` says that name beforehand ([The name a feature takes by default](../topics/the-name-a-feature-takes-by-default.md)). `library_rules` gives every value, so other fields beside it are refused; `project` is needed only for `project`. The copy keeps where it came from:

```json
"origin": {"library": "user", "id": "t0123456789ab", "name": "Shop 1.5",
           "version": 1}
```

A design never reads a library to rebuild. `declined` in an origin is the newer version the design kept its own values over. An `edit_feature` that changes a value takes the origin away; one that changes none, whether it names the origin or not, keeps it.

**Queries** (class file IO; `project` is the project's folder):

- `sheet_rules_library` (`project`, `body`): `places` in the order This project, My library, Built-in, each with `library`, `title`, `folder` and `rules` (`id`, `version`, `name`, `category`, `material`, `rules`, `library`, `read_only`, `for_material`, and `file` and `stamp` but for built-in ones), by category and name; `problems` (`library`, `file`, `message`, `text`); `design`: the design's rules but a standard box's (`feature`, `name`, `origin`, `rules` evaluated, and `update`, the newer item offered); `material`: the material of `body`, or without it of new bodies of the active component, which `for_material` compares with.
- `sheet_rules_library_import` (`library`, `path`, `clashes`, `project`): what Import… would do, nothing written.

**Commands** (namespace `sheet_rules_library.`, class file IO; each that writes a file or the design is one undo step that takes the file back too; the values in `rules` may be expressions and are stored evaluated; `stamp` as the query gave it: refused when the file changed since):

- `new` (`library`, `rules`: `name`, `category`, `material`, `rules`), `edit` (`library`, `id`, `rules` with the fields that change, `stamp`; `"material": null` takes the material away), `delete` (`library`, `id`, `stamp`; designs keep their copies). Built-in rules are refused.
- `duplicate` (`library`, `id`, `to`): a copy with an id of its own, version 1 and a free name in `to` (the same place when left out); built-in rules too. **Duplicate** and a library item's **Copy to** in the interface.
- `save` (`feature`, `library`, `rules`): the design's rules `feature` with their values now as a new item, named as the feature or as `rules` says; parameters they follow stay the design's. The design's rules then come from that item. A standard box's rules are refused.
- `export` (`library`, `ids`, `path`): all of the place without `ids`. Answers `path` and `count`.
- `import` (`library`, `path`, `clashes`: `keep_existing`, `replace` or `keep_both`): the file is checked whole first; items the place has with other values follow the one choice and are refused without it. Answers `added`, `replaced`, `matched`, `kept`, `clashes`, `files`.
- `update` (`features`, all offered when left out): the design's rules take the newer values, all or none; their sheets recompute. `keep` (`features`): they keep theirs, and that version is not offered again.
- `sheet_rules_library.detach` (`feature`), of the class Model, as it reads no file: the design's rules forget their origin and are offered no update.

```json
{"cmd": "sheet_rules_library.detach", "feature": "F2"}
```

The design changes only by `save`, `update`, `keep` and `detach`: an edit in the library changes none.
