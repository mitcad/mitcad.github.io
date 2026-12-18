# `create_print_profile`

Adds a printer or process profile to the design (or, with library, to that library).

A command of [Print profiles](../topics/print-profiles.md). Run as `{"cmd": "create_print_profile", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `based_on` | string or object |  |  | no | create_print_profile only: the profile whose fields it starts from: a design profile's id, or a library's item {"library": "base" \| "user" \| "project", "id"} (Duplicate) |
| `choose` | boolean |  |  | no | create_print_profile in the design: the design (the root) chooses it in the same undo step |
| `id` | string |  |  | no | create: its id (from its name, else printer<n> or process<n>, when left out); edit: the profile changed (needed: the API refuses an edit without it) |
| `kind` | one of `printer`, `process` |  |  | no | create_print_profile: what it sets (when not based on one); with library: which of the library's two items of the id |
| `library` | one of `user`, `project` |  |  | no | user or project: the command works on that library's item instead of the design's profile |
| `name` | string |  |  | no | Its name (Printer <n> or Process <n> when left out on create) |
| `origin` | object or null |  |  | no | The library item it was copied from, {library, id, version, declined} (null: none) |
| `project` | string |  |  | no | The project's folder, when the design is in one (the project library's place) |
| `slicer` | object |  |  | no | A slicer's own keys by slicer id ({"<slicer>": {"<key>": value}}); a key's null removes it |
| `values` | object |  |  | no | Print Printer or Print Process values by key in the key map's JSON form (layer_height; model_reference {"query": "print_keys"}); in edit_print_profile a key's null removes it |
| `version` | integer or null |  |  | no | The library version it was copied at (null: none) |

## Example

```json
{
  "cmd": "create_print_profile",
  "kind": "process",
  "name": "Fine",
  "values": {
    "layer_height": 0.12
  }
}
```

## Result

id (with library also library, version, path).

`id`; undo step `Create Profile Bench printer`. Refused: keys of another set, values not of their key, a name another profile of the kind has

`id`, `library`, `version` (1), `path`; the file's undo step

## Refusals and errors

- Refused: keys of another set, values not of their key, a name another profile of the kind has

## In the reference

- **Made in a library.** `create_material` and `create_print_profile` with `library` (`user` or `project`) write a new item file (version 1) and change nothing in the design: from `based_on` (an item of the design, a built-in material, or a library's item `{library, id}`: Duplicate) or empty (a material of 1 g/cm³; a profile needs its `kind`). The name is `<name> (copy)` (then `(copy 2)`, ...) after the item it is based on, else `Material 1`, `Printer 1`, `Process 1` (then `… 2`), free among the libraries' and the design's names; the id is the name's (`acme-petg-copy`) when not given, free among the libraries' items. A material's appearance that is not one of MitCad's goes with it into the file. The file is an undo step of its own (`Create Material Material 1`): undo removes it. The print managers make them in the library the user chooses with these commands, on the open design's model or, with no design open, on an empty design of their own, so that the empty window does not change.

## Also described in

- [Print profiles](../topics/print-profiles.md)
