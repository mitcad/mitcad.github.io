# `edit_material`

Changes the given fields of the design's material (or, with library, that library's item).

A command of [Materials](../topics/materials.md). Run as `{"cmd": "edit_material", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `appearance` | string or null |  |  | no | Its default appearance's id (null: none) |
| `appearances` | array of string |  |  | no | Every appearance it offers, in order, in the place of its list |
| `based_on` | string or object |  |  | no | create_material only: the material whose fields it starts from: an id of the design's (or a built-in one), or a library's item {"library": "base" \| "user" \| "project", "id"} (Duplicate) |
| `class` | one of `metal`, `plastic`, `fdm_plastic`, `resin`, `wood`, `other` |  |  | no | Its class |
| `dataset` | string |  |  | no | create_material only: the bundled material dataset's entry it starts from (aluminum/6061/t6) |
| `density` | number | g/cm³ |  | no | Density, g/cm³ |
| `filament` | object |  |  | no | Print Filament values by key in the key map's JSON form (model_reference {"query": "print_keys"}); in edit_material a key's null removes it |
| `id` | string |  |  | no | create: its id (the next free custom<n> when left out); edit: the material changed (needed: the API refuses an edit without it) |
| `library` | one of `user`, `project` |  |  | no | user or project: the command works on that library's item instead of the design's material (base is read-only) |
| `machining` | object or null |  |  | no | How it is cut (null: not set): what it cuts like, and cutting values of its own, which go over the shop's and MitCad's |
| `name` | string |  |  | no | Its name (Material <n> when left out on create) |
| `origin` | object or null |  |  | no | The library item it was copied from, {library, id, version, declined} (null: none) |
| `project` | string |  |  | no | The project's folder, when the design is in one (the project library's place) |
| `properties` | object |  |  | no | Mechanical and thermal properties given (a null takes one away; model_reference {"section": "Material properties"}) |
| `reference` | object or null |  |  | no | Where its values came from (null takes it away) |
| `sheet_process` | one of `metal`, `board`, `laser_sheet`, `null` |  |  | no | The sheet process its sheet parts default to; null: its class's |
| `slicer` | object |  |  | no | A slicer's own keys by slicer id ({"<slicer>": {"<key>": value}}); a key's null removes it |
| `variant` | object |  |  | no | One variant set (made when missing; a filament key's null removed) or removed (remove: true), after variants |
| `variants` | array of object |  |  | no | Every variant (values for one printer and nozzle), in the place of those it has |
| `version` | integer or null |  |  | no | The library version it was copied at (null: none) |

- id is needed; dataset and based_on are refused.

## Example

```json
{
  "appearance": null,
  "cmd": "edit_material",
  "density": 1.24,
  "id": "custom1"
}
```

## Result

{} (with library: version, path, warnings).

undo step `Edit Material Acme PETG` unless nothing changes; a built-in one is refused (`create_material` with `based_on`, or with its id, makes one the design can change); `dataset` is refused. With `library`: `version` (the library's new one; the old one when nothing changed), `path`, one undo step for the file and the design's copies; `version` and `origin` refused

## Refusals and errors

- undo step `Edit Material Acme PETG` unless nothing changes; a built-in one is refused (`create_material` with `based_on`, or with its id, makes one the design can change); `dataset` is refused.
- With `library`: `version` (the library's new one; the old one when nothing changed), `path`, one undo step for the file and the design's copies; `version` and `origin` refused

## Also described in

- [Sheet process profiles](../topics/sheet-process-profiles.md)
- [Print profiles › The Print property sets](../topics/print-profiles.md#the-print-property-sets)
- [Print profiles › Import from a slicer](../topics/print-profiles.md#import-from-a-slicer)
- [A filament's variants per printer and nozzle](../topics/a-filaments-variants-per-printer-and-nozzle.md)
- [A filament's colour is its appearance](../topics/a-filaments-colour-is-its-appearance.md)
- [Materials › A body's appearance and its material](../topics/materials.md#a-bodys-appearance-and-its-material)
- [Material properties](../topics/material-properties.md)
- [What a material cuts like](../topics/what-a-material-cuts-like.md)
- [Rubber in nonlinear studies](../topics/rubber-in-nonlinear-studies.md)
