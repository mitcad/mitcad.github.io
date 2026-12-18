# `edit_standard_box`

Changes a standard box's options: its rules, blank and creases are made again and its Face and Folds follow, in one undo step; null takes an option away.

A command of [Commands › edit_standard_box](../topics/commands.md#edit_standard_box). Run as `{"cmd": "edit_standard_box", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `rules` | string |  |  | yes | The box's sheet rules |
| `board` | string or null |  |  | no | A board of the board profile (the sheet_process query's boards) |
| `deduction` | number or null | mm |  | no | The measured deduction of a 90 degree crease, mm |
| `flute` | string or null |  |  | no | The board's flute |
| `glue_flap` | number or null | mm |  | no | The glue flap's width, mm |
| `height` | number or null | mm |  | no | Inside height, mm |
| `length` | number or null | mm |  | no | Inside length, mm |
| `radius` | number or null | mm |  | no | The creases' inside radius, mm |
| `style` | one of `fefco_0201`, `ecma_a20`, `fefco_0203`, `fefco_0206`, `fefco_0421`, `fefco_0426`, `fefco_0427`, `fefco_0470`, `fefco_0471` |  |  | no | Its style; another style is refused |
| `tabs` | integer or null |  |  | no | A folder's locking tabs on each turned over wall: the blank and creases are made again with them and the Face and Folds follow |
| `thickness` | number or null | mm |  | no | The board's thickness, mm |
| `tuck` | number or null | mm |  | no | A tuck end's tuck depth, or a folder lid's tuck or front flap depth, mm |
| `width` | number or null | mm |  | no | Inside width, mm |

## Example

```json
{
  "cmd": "edit_standard_box",
  "height": 200,
  "rules": "F1"
}
```

## Result

rules, outline, creases, face, folds.

## Refusals and errors

- Options that give the blank other lines within the style (another number of a folder's `tabs`) are taken too: the outline and creases sketches are made again with the new lines; the Face is edited to name the new outline's region, keeping its panel slot 0 and body `.b0` through its `panel_slots` (its key changes with the number of lines); a Fold whose crease the new blank does not have is deleted (refused in words when a later feature uses it); a new crease gets a Fold after the box's last; the box's later features stay where their references survive.
- Another `style` is refused: "another style changes the shape of the box's blank: make the box again".
- A refused edit changes nothing and leaves no Redo step: the undo and redo steps stay as they were.

## In the reference

```json
{"cmd": "edit_standard_box","rules":"F1","height":200}
```

Makes a standard box's rules (`rules`, needed), blank outline and creases again from its options ([add_standard_box](../topics/commands.md#add_standard_box)) with those given changed (null takes an option away), one undo step "Edit Standard Box". The box's Face and Folds name the same curves and follow. The rules, the sketches, the Face and the Folds it keeps are edited together and the box is built again once.

- Options that give the blank other lines within the style (another number of a folder's `tabs`) are taken too: the outline and creases sketches are made again with the new lines; the Face is edited to name the new outline's region, keeping its panel slot 0 and body `.b0` through its `panel_slots` (its key changes with the number of lines); a Fold whose crease the new blank does not have is deleted (refused in words when a later feature uses it); a new crease gets a Fold after the box's last; the box's later features stay where their references survive.
- A flat box (made with `"folded": false`, no Folds) is edited the same way: its creases sketch, the one `add_standard_box` made after the outline, is made again with the new creases, so the flat blank and its drawing show the new box's crease lines, and it stays flat (no Folds are added).
- Another `style` is refused: "another style changes the shape of the box's blank: make the box again". A refused edit changes nothing and leaves no Redo step: the undo and redo steps stay as they were.

The answer has the box's `rules`, `outline`, `creases`, `face` and `folds`.
