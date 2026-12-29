# `sheet_process`

Gives the sheet-metal process profile of a component and the commands that profile offers.

A query of [Queries › sheet_process](../topics/queries.md#sheet_process). Asked as `{"query": "sheet_process", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "component": "C0",
  "query": "sheet_process"
}
```

## In the reference

```json
{"query": "sheet_process","component":"C0"}
```

`component` is optional (the active one when left out; MCP read-only). The answer gives the profile of the component's newest sheet rules at the marker (suppressed rules left out), else of its material, and the commands the profiles filter:

```json
{"component":"C0","rules":"F1","process":"board","label":"Board","source":"rules",
 "commands":[{"command":"sheet.corner_relief","available":false,
   "reason":"Corner reliefs are for metal sheet; this part's sheet rules are for board."},
  {"command":"sheet.glue_flap","available":true}, …],
 "boards":[{"id":"c_flute","name":"Corrugated C flute 4 mm","thickness":4,"flute":"C","deduction":4}, …]}
```

- `rules` is null when the component has no sheet rules; then every command is available.
- `source` is `rules` (the rules name their `process`), `material` (the material's or its class's profile) or `default` (metal).
- `commands`: each filtered command with `available`, and when it is not available the `reason` in words, as the disabled command's tooltip shows it ("Finger joints are for laser-cut sheet (plywood, MDF, acrylic); this part's sheet rules are for board."). Filtered: Corner Relief and Hem (metal); Jog (metal and board); Glue Flap, Standard Box and Export Die Line (board); Finger Joint, T-Nut Slot, Kerf Bend and Flat Pack (laser sheet). The other sheet commands are offered for every profile.
- `boards`: the board profile's boards (`id`, `name`, `thickness`, `flute`, `deduction`), which [add_standard_box](../topics/commands.md#add_standard_box)'s `board` names.

Each sheet body's profile, allowance method and kerf: the [sheet_bodies](../topics/queries.md#sheet_bodies) query. The profiles themselves: [Sheet process profiles](../topics/sheet-process-profiles.md).

## Also described in

- [Sheet process profiles](../topics/sheet-process-profiles.md)
- [Materials](../topics/materials.md)
