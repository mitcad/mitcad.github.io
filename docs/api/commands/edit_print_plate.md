# `edit_print_plate`

Renames a print plate, sets or takes away its own print process values, and assigns its filaments to nozzles by hand.

A command of [Print plates](../topics/print-plates.md). Run as `{"cmd": "edit_print_plate", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | no | Its new name |
| `nozzles` | array or null |  |  | no | The whole list of the plate's nozzle assignments, for a printer of several nozzles and a Bambu Studio project; null or [] takes them away, and the project's own mode decides again |
| `plate` | string |  |  | no | A print plate by id (plate1) or name; left out only with nozzles alone, for the build of a design that has no print plates |
| `values` | object |  |  | no | Print Process values by their keys in the key map's JSON form (spiral_vase, layer_height, perimeter_generator; model_reference {"query": "print_keys"}); a key's null takes its value away |

## Example

```json
{
  "cmd": "edit_print_plate",
  "name": "Vases",
  "plate": "Vase",
  "values": {
    "layer_height": null,
    "spiral_vase": true
  }
}
```

```json
{
  "cmd": "edit_print_plate",
  "nozzles": [
    {
      "material": "pla",
      "nozzle": 1
    }
  ],
  "plate": "Vase"
}
```

## Refusals and errors

- A body or occurrence that is no plate's item refuses the whole call (also when it names items too), changing nothing and making no undo step, a line for each such target:
- Cura has one build plate: refused.

## In the reference

- **A plate** has an `id` (`plate1`, the first free number; never another plate's while the design has it), a `name` (`Plate 1`; unique ignoring case), its `items` and its own `values`. A design has at most 36 plates. The file keeps them as `print_plates` (`[{"id", "name", "items": [{"body": "F1.b0", "count": 4}, {"occurrence": ["O1", "O4"]}], "values": {"spiral_vase": true}}]`, a count of 1 left out); an item whose body or occurrence is gone stays on its plate.
- **What goes on a plate:** a body (the body itself, printed `count` times, each copy a piece of its own at its first shown placement) or an occurrence by its path (its printed bodies as assembled, `count` copies, each a piece). An item is on one plate at most: putting it on another moves it. What no item names goes on the **first** plate: each shown placement of a printed body without a body item that no occurrence item takes, each a piece of its own (a body that no occurrence places when its light bulb and its component's Bodies folder show it). A body with no shown placement (hidden, or placed only in hidden occurrences) goes on **no** plate and is not exported: hiding a helper or reference body keeps it out of the plates' 3MF, as hiding does for the other exports. A body item keeps its rule (its first shown placement, else its first), so a hidden body put on a plate on purpose prints; an occurrence item prints its shown placements, all of them when none is shown. A wing that a wing structure stands in the place of prints only by a body item of its own. The `print_plates` query, `plate_layout`, the export and Send to Slicer's plates follow.
- **Layout:** automatic within each plate by the export's arranger ([Print bed faces](../topics/print-bed-faces.md)): each piece on its print bed face (or by its [print orientation](../topics/a-bodys-print-orientation.md)), else the automatic orientation's, dropped onto the bed, the pieces side by side along X, the row centred on the plate. With `center: false` the pieces keep their places in X and Y, but the copies of an item with a count are set apart all the same: each further copy beside the one before it along X, from the first copy's place. Neighbours lie apart by [the spacing beyond their brims](../topics/spacing-beyond-the-brims.md), by the settings on their plate.
- **Plate settings:** process values of the key map (the `Print Process` set, not the keys kept per slicer), in its JSON form, as a profile keeps them. The plate is a level of the settings order: profile < plate < component < occurrence < body. Its values come after the design's own (the root's values and its profiles) and before every component's, occurrence's and body's, so a body's own value wins. A body prints on the plate of its own item, else of the outermost occurrence item of its placement, else the first plate (none without plates); `print_settings` gives a value from the plate as `{"from": "plate", "plate": "plate2", "level": "plate", "owner_name": "Vase"}` and names the plate (`"plate": {"id", "name"}`, null without one).

Commands, each one undo step that recomputes nothing (a plate by its id or name):

```json
{"cmd": "add_print_plate", "name": "Vase"}          → {"id": "plate2", "name": "Vase"}   "Add Vase"
{"cmd": "edit_print_plate", "plate": "Vase", "name": "Vases",
 "values": {"spiral_vase": true, "layer_height": null}}        "Edit Vase"
{"cmd": "move_print_plate", "plate": "Vase", "index": 0}       "Move Vase"
{"cmd": "delete_print_plate", "plate": "Vase"}                 "Delete Vase"
{"cmd": "place_on_plate", "plate": "Vase",
 "items": [{"body": "Body1", "count": 4}, {"occurrence": "Arm:1"}]}   "Put 2 items on Vase"
{"cmd": "remove_from_plates", "items": [{"occurrence": "O1"}]} "Take Arm:1 off Vase"
```

`name` left out is `Plate <n>`. `edit_print_plate` renames (`Rename …`), sets values and takes them away (a key's `null`); one value alone is `Set Layer height of Vase` or `Clear Layer height of Vase`. A body is given by uid or name (a printed body at the marker: a solid or a mesh body), an occurrence by its path of uids or names; `count` is 1 to 999, left out the count the item has (here or on the plate it leaves), else 1. What is on a deleted plate goes on no plate (the first one's). Nothing changing is no undo step. `nozzles` assigns the plate's filaments to nozzles ([Nozzle assignments of print plates](../topics/nozzle-assignments-of-print-plates.md)).

`remove_from_plates` takes items off: what it takes off goes back to the first plate in its shown placements. A body or occurrence that is no plate's item refuses the whole call (also when it names items too), changing nothing and making no undo step, a line for each such target:

```text
Body2 is not placed on a plate by itself: what no plate names prints on the first plate; hide it to leave it out.
```

**Moves.** An item is on one plate at most, so putting it on a plate takes it off another plate it is on. Its result lists each such item, in the order of `items`, with the plate it left and the count it had there, and says so in `warnings` (one line each):

```json
{"cmd": "place_on_plate", "plate": "two", "items": [{"body": "Body1"}]}
→ {"moved": [{"body": "F1.b0", "name": "Body1", "count": 2,
              "from": {"id": "plate1", "name": "one", "count": 2},
              "to": {"id": "plate2", "name": "two"}}],
   "warnings": ["Body1 moved from one to two (count 2)"]}      "Move Body1 from one to two"
```

- An item is `{"body": uid}` or `{"occurrence": "O1/O4"}` (its path of uids), with `name` (the body's, or the occurrence's path of names `Arm:1/Pin:2`) as `print_plates` lists items. `count` is its count on the plate after the move: the one given, else the one it had (`from.count`). A count given that replaces another says so: `Body1 moved from two to one (count 3, was 2)`.
- A first placement, a change on the plate the item is on and a call that changes nothing move nothing: `{"moved": [], "warnings": []}`. In a batch only the items that left another plate are listed, each with its own `from`.
- One moved item names the move in the undo text (`Move Body1 from one to two`, `Move 3 of Body1 from two to one` with a count above 1); several items keep `Put 2 items on two`. Undo puts the items back on the plates they left with their counts; redo moves them again.
- Through MCP, `model_command`'s `result` is this result (the last command's in an array). `mitcad-cli run` prints a line for each moved item before its report (to stderr with `--json`): `Plates: Body1 moved from one to two (count 2)`.

Queries:

- `{"query": "print_plates"}` → `{"plates": [{"id", "name", "index", "items": [{"body" | "occurrence", "name", "count", "missing": true when gone}], "values": [{"key", "name", "value", "text"}], "pieces", "bodies": [{"body", "name", "occurrence", "occurrence_name"}]}], "unplaced": [{"body", "name", "occurrence", "occurrence_name"}]}`: `pieces` the objects the plate prints (the first plate's with the placements on no plate), `bodies` each placement it prints once, as the export makes them (a body item's first shown placement, an occurrence item's bodies by their paths, `occurrence` empty for a body not placed; `print_settings` of each gives the settings the export gives it), `unplaced` the placements on no plate. Nozzle assignments add `nozzles`, `filaments` and `printer_nozzles` ([Nozzle assignments of print plates](../topics/nozzle-assignments-of-print-plates.md)).
- `{"query": "plate_layout", "plate": "Vase"}` → `{"plate", "name", "index", "bed": [[x, y], …], "shift": [x, y], "pieces", "bodies": [{"body", "name", "transforms": [[[a, b, c, t] × 3], …]}], "warnings"}`: how the plate's pieces lie, drawn beside the design (the bed's left edge a fifth of its width right of the shown bodies, its middle level with theirs; without shown bodies centred on the origin): the bed's outline and each body's placements there from its component's coordinates, the plate's coordinates (the printer's `bed_shape`, else 256 × 256 mm) moved by `shift`. Meshed coarsely.
- `print_settings` takes `"plate"` (id or name): the settings on that plate; left out, a body's or an occurrence's own plate.

Export (`export` of a 3MF; on the print bed, `on_bed` implied; no `bodies`, `occurrence`, `occurrences`, `whole` or `bed_face` with it):

- `"plates": "one_file"`: every plate in the one file, for the slicers that keep several plates. The Bambu family (and no `dialect`) lays plates out on a grid of `ceil(sqrt(n))` columns (one more when the square root rounds down), each a plate's width and depth plus a fifth apart, rows towards −Y; each plate is a `<plate>` block of `model_settings.config` with `plater_id` (from 1), `plater_name`, `locked`, a `model_instance` per object on it (`object_id`, `instance_id` 0, `identify_id`) and the plate settings the family keeps per plate when the project does not set them for every part (`spiral_mode` `true`/`false`, `print_sequence` by its name), never as an object's override. PrusaSlicer 2.9 and later reads its beds from where the objects lie: the beds on its grid growing in rings from the first ((0, 0), (1, 0), (0, 1), (1, 1), (2, 0), …), a bed's size plus a gap of 3/10 of its diagonal (at most 100 mm) apart; it keeps `spiral_vase` and `complete_objects` for the whole project, so a part's own value of one is left out with a warning. Cura has one build plate: refused.
- `"plates": "file_per_plate"`: a file per plate beside the path, `<name> - <plate name>.3mf` (characters a file name cannot have become `_`; a name that gives the file of a plate before it, compared ignoring case, takes ` (2)`, ` (3)`, …: `A/B` and `A:B` write `<name> - A_B.3mf` and `<name> - A_B (2).3mf`), each plate a project of its own; an empty plate writes no file. For Cura and PrusaSlicer before 2.9.
- `"plate": "Vase"`: that plate alone, in the path.

Through MCP, `model_export` with `"format": "3mf"` takes these fields and the other 3MF and print bed fields of `export` (`dialect`, `on_bed`, `center`, `drop`, `auto_orient`, `bed_face`, `spacing`, `occurrence`, `occurrences`, `whole`) and answers with this result: `{"name": "model_export", "arguments": {"path": "kit.3mf", "format": "3mf", "plates": "one_file", "dialect": "bambu_studio"}}`. Each file of `file_per_plate` must be a new file in the folders the agent may write to, or an existing one there with `"overwrite": true`, checked before any is written. Without `bodies`, `plates` or `plate` (and no `occurrence`, `occurrences` or `whole`), `model_export` writes the visible bodies only ([Export of the visible bodies](../topics/import-and-export.md#export-of-the-visible-bodies)): a Print Regions body's hidden source stays out of the slicer's project; `"bodies": []` writes every body. The application's File › Export of a 3MF file sends the same fields (`plates` or `plate`, `dialect`, `on_bed`, `center`, `drop`; app/COMMANDS.md *Export and 3D Print*).

The result adds `"plates": [{"id", "name", "path" (null for an empty plate of a file per plate), "bodies", "pieces", "origin" (where its bed lies in a file of several plates), "bed" (as an export's `bed`), "warnings"}]` and `"files"` (the paths written, each once); every body on a plate takes that plate's settings. Items whose body or occurrence is gone are left out with a warning. Each placement prints on one plate, its body's: an occurrence item leaves out the bodies under it that have an item of their own, or lie under an outer occurrence item, on another plate, with a warning when that leaves it nothing; the `print_plates` query's `pieces` and `plate_layout` count alike. A plate may have [filament changes](../topics/filament-changes-at-print-heights.md) of its own, deleted with the plate.

## Also described in

- [Slicer keys in print values](../topics/slicer-keys-in-print-values.md)
- [Nozzle assignments of print plates](../topics/nozzle-assignments-of-print-plates.md)
