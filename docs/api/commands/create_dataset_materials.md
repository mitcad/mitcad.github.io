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

- `dataset` and `based_on` together are refused; `edit_material` refuses `dataset`.
- `added` (the ids of the materials made, in the entries' order: each as `create_material` with that `dataset` makes it, its values, class, look and `reference`), `skipped` (the names of the entries not made because a material of that name, any case, is there already: the design's own or a built-in one it shows, or in a library its items or a built-in one; a second entry of the same name too); one undo step `Create Materials` (one made: `Create Material <name>`; none: no step), the library's files written in it; an entry the dataset lacks, or none, is refused and nothing is made

## In the reference

- **The dataset** is the bundled material dataset (Apache-2.0): typical values of 112 metals and 7 printing materials, offline; and beside it MitCad's own woods and wood-based panels (MIT): 10 woods (`wood/birch`, `wood/cedar`, `wood/cherry`, `wood/douglas_fir`, `wood/eucalyptus`, `wood/maple`, `wood/oak`, `wood/pine`, `wood/teak`, `wood/walnut`) with their density and Young's modulus at 12 % moisture, and 7 panels (`panel/chipboard`, `panel/mdf_raw`, `panel/osb3`, `panel/plywood_birch`, `panel/plywood_eucalyptus`, `panel/plywood_pine`, `panel/plywood_spruce`) with their density, all of the class `wood`, each with a look of its own from the appearance library (`wood_oak`, `plywood_birch`, `panel_osb`, …) and its `reference` naming the public source its values were checked against (material-files.md, "The woods and panels"); a value the source does not give is not given. Both are searched and listed as one, the third-party materials first. Their thermal conductivities are MitCad's own data (MIT), by entry id, each from a public source; an entry no public source gives one for has none (material-files.md, "Thermal conductivities"). `create_material` with `dataset` (an entry's id, `aluminum/6061/t6`) makes a material of the entry's values, converted from the dataset's units, its class, an appearance of its kind and the entry as its `reference` (the dataset, material, grade and the data's revision); it is named as the entry (`Aluminum 6061, T6`, numbered when the name is taken) and is the user's own: a newer dataset never changes it. With `library` it is made there. `dataset` and `based_on` together are refused; `edit_material` refuses `dataset`. `create_dataset_materials` (below) makes several at once, skipping a name that is there already. Five common woods and panels are built in with the dataset's values (`wood_oak`, ..., see [Materials](../topics/materials.md)).

## Also described in

- [Material properties](../topics/material-properties.md)
