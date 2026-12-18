# `import_materials`

Imports materials from a JSON or CSV file's text as one undo step.

A command of [Material properties](../topics/material-properties.md). Run as `{"cmd": "import_materials", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `format` | one of `json`, `csv` |  |  | yes | The file's format |
| `text` | string |  |  | yes | The file's text (the application reads the file) |
| `conflict` | one of `keep`, `replace`, `keep_both`, `ask` |  |  | no | On a name that is there already: keep (the default), replace, keep_both, or ask (nothing imported, conflicts named) |
| `library` | one of `user`, `project` |  |  | no | user or project: into that library; the design when left out |
| `project` | string |  |  | no | The project's folder, when the design is in one (the project library's place) |

## Example

```json
{
  "cmd": "import_materials",
  "format": "csv",
  "text": "name,density [g/cm3]\nWalnut,0.65\n"
}
```

## Result

added, replaced, kept, conflicts, errors.

`added` and `replaced` (ids), `kept` (names), `conflicts` (with `ask`: the names that are there already, and nothing imported; none: imported as with `keep`), `errors` (`{row, name, message}`: a material of the file that is not valid, its line in a CSV, its place from 1 in a JSON file, imported without it); one undo step `Import Materials`; a file that cannot be read at all is refused

## Refusals and errors

- `added` and `replaced` (ids), `kept` (names), `conflicts` (with `ask`: the names that are there already, and nothing imported; none: imported as with `keep`), `errors` (`{row, name, message}`: a material of the file that is not valid, its line in a CSV, its place from 1 in a JSON file, imported without it); one undo step `Import Materials`; a file that cannot be read at all is refused
