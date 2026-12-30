# `edit_print_profile`

Changes the given fields of the design's profile (or, with library, that library's item).

A command of [Print profiles](../topics/print-profiles.md). Run as `{"cmd": "edit_print_profile", …}`.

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

- id is needed; based_on and choose are create_print_profile's.

## Example

```json
{
  "cmd": "edit_print_profile",
  "id": "process1",
  "values": {
    "layer_height": 0.16
  }
}
```

## Result

{} (with library: version, path).

undo step `Edit Printer Bench printer` (`Edit Process ...`) unless nothing changes; the kind and id cannot change. With `library`: `version` (the library's new one; the old one when nothing changed), `path`; one undo step for the file and the design's copies

## Also described in

- [Print profiles › Import from a slicer](../topics/print-profiles.md#import-from-a-slicer)
- [Bed surface and nozzle variants](../topics/bed-surface-and-nozzle-variants.md)
- [100 % infill and its patterns](../topics/100--infill-and-its-patterns.md)
