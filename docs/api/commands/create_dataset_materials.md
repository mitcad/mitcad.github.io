# `create_dataset_materials`

Adds a material of each of several entries of the bundled material dataset, one undo step; a name there already is skipped.

A command of [Material properties](../topics/material-properties.md). Run as `{"cmd": "create_dataset_materials", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `entries` | array of string |  |  | yes | The entries' ids (wood/walnut, panel/plywood_pine) |
| `library` | one of `user`, `project` |  |  | no | user or project: into that library; the design when left out |
| `project` | string |  |  | no | The project's folder, when the design is in one (the project library's place) |

## Example

```json
{
  "cmd": "create_dataset_materials",
  "entries": [
    "wood/walnut"
  ]
}
```

## Result

added, skipped.

`added` (the ids of the materials made, in the entries' order: each as `create_material` with that `dataset` makes it, its values, class, look and `reference`), `skipped` (the names of the entries not made because a material of that name, any case, is there already: the design's own or a built-in one it shows, or in a library its items or a built-in one; a second entry of the same name too); one undo step `Create Materials` (one made: `Create Material <name>`; none: no step), the library's files written in it; an entry the dataset lacks, or none, is refused and nothing is made

## Refusals and errors

- `added` (the ids of the materials made, in the entries' order: each as `create_material` with that `dataset` makes it, its values, class, look and `reference`), `skipped` (the names of the entries not made because a material of that name, any case, is there already: the design's own or a built-in one it shows, or in a library its items or a built-in one; a second entry of the same name too); one undo step `Create Materials` (one made: `Create Material <name>`; none: no step), the library's files written in it; an entry the dataset lacks, or none, is refused and nothing is made

## In the reference

- **A material from the dataset:** `create_material` with `dataset` (an entry's id, `aluminum/6061/t6`) makes a material of the entry's values, converted from the dataset's units, its class, an appearance of its kind and the entry as its `reference` (the dataset, material, grade and the data's revision); it is named as the entry (`Aluminum 6061, T6`, numbered when the name is taken) and is the user's own: a newer dataset never changes it. With `library` it is made there. `create_dataset_materials` makes several at once, skipping a name that is there already. Five common woods and panels are built in with the dataset's values ([Built-in materials](../topics/materials.md#built-in-materials)).

## Also described in

- [Material properties](../topics/material-properties.md)
