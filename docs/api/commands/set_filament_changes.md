# `set_filament_changes`

Sets the whole schedule of filament changes and pauses of the design or of a print plate.

A command of [Filament changes at print heights](../topics/filament-changes-at-print-heights.md). Run as `{"cmd": "set_filament_changes", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `changes` | array of object |  |  | yes | The whole schedule; [] takes it away |
| `plate` | string |  |  | no | A print plate by id or name; the design's own schedule when left out |

## Example

```json
{
  "changes": [
    {
      "height": 4,
      "kind": "pause",
      "message": "Insert the magnets"
    }
  ],
  "cmd": "set_filament_changes"
}
```

```json
{
  "changes": [],
  "cmd": "set_filament_changes",
  "plate": "Vase"
}
```

## Result

changes (the schedule as kept, sorted upwards).

`{"changes"}`, the schedule as kept (events at heights first, upwards, then those at planes and faces in their order); undo step `Set Filament Changes`, `Set Filament Changes of Short`, or `Clear Filament Changes…`, which recomputes nothing; none when nothing changes. Refused: an unknown plate, material or appearance, a height out of range, two events at one height, a change without a material, a pause with one, a message on a change, and the refusals of events at planes and faces (below)

## Refusals and errors

- Refused: an unknown plate, material or appearance, a height out of range, two events at one height, a change without a material, a pause with one, a message on a change, and the refusals of events at planes and faces (below)

## In the reference

```json
{"cmd": "set_filament_changes", "changes": [
  {"height": 10, "material": "pla_two", "appearance": "blue_pla"},
  {"height": 4, "kind": "pause", "message": "Insert the magnets"}]}
{"query": "filament_changes"}
→ {"plate": null, "inherited": false, "layer_height": 0.2, "first_layer_height": 0.2,
   "changes": [{"height": 4.0, "kind": "pause", "message": "Insert the magnets",
                "boundary": 4.0, "print_z": 4.2, "layer": 21, ...},
               {"height": 10.0, "kind": "change", "material": "pla_two",
                "appearance": "blue_pla", "material_name": "PLA Two", "color": "#0000FF",
                "boundary": 10.0, "print_z": 10.2, "layer": 51, ...}], ...}
```

## Also described in

- [Filament changes at print heights](../topics/filament-changes-at-print-heights.md)
- [Filament changes at print heights › Filament changes at planes and faces](../topics/filament-changes-at-print-heights.md#filament-changes-at-planes-and-faces)
