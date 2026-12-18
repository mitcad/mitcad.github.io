# `sheet_process`

Gives the sheet-metal process profile of a component and the commands that profile offers.

A query of [Sheet process profiles](../topics/sheet-process-profiles.md). Asked as `{"query": "sheet_process", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "sheet_process"
}
```

## Refusals and errors

- A board box of a standard style from its options: board rules (`process` `board`, a measured `bend_deduction`), the blank's outline as a sketch, its creases as another, a Face of the blank and a Fold at every crease, and the Flat Pattern item; one undo step "Standard Box" (refused, it leaves nothing).

## In the reference

`process` is `metal`, `board` or `laser_sheet`; left out, the rules' component's material gives it: the material's own `sheet_process` (`create_material` and `edit_material` take it, null takes it away), else its class's (metal for Metal, laser sheet for Wood and General Plastic), else metal. Board is never guessed from a class: a board material says so by its `sheet_process`. `kerf` (mm, at least 0, default 0) is the width the cutting beam takes away: Cut sheets compensate for it, and a kerf bend's slits take it as their width. `flute` names the board's flute for the crease table.

### Sheet process profiles > Standard boxes

A board box of a standard style from its options: board rules (`process` `board`, a measured `bend_deduction`), the blank's outline as a sketch, its creases as another, a Face of the blank and a Fold at every crease, and the Flat Pattern item; one undo step "Standard Box" (refused, it leaves nothing). The answer names the `rules`, `outline`, `creases`, `face`, `body` and `folds`. `length`, `width` and `height` are inside sizes, mm. The board is `board`, one of `sheet_process`'s `boards` (folding carton 0.5 mm, E, B, C flute and BC double wall corrugated board, corrugated polypropylene 3, 4 and 5 mm), whose thickness, flute and crease deduction are taken unless `thickness`, `flute` or `deduction` are given (the deductions are starting values: calibrate them from a folded sample); without a board, `thickness` is needed and the deduction defaults to the thickness. `radius` (the creases' inside radius) defaults to an eighth of the thickness, `glue_flap` to 30 mm, `tuck` to a third of the height, at most 20 mm (a folder's: below), `tabs` (a folder's locking tabs on each turned over wall) to the style's. `"folded": false` leaves the blank flat with its creases.

### Sheet process profiles > Marks, profile layers and Flat Pack editing

A cut sheet's part takes `marks` (`add_cut_sheet_parts` with the parts, `edit_cut_sheet_part` in place of the part's): `[{"sketch":"F9","kind":"engrave"}]`, `kind` `engrave` or `score`. Each sketch's curves and text outlines (construction curves left out) are laid on the part along the face it is seen along (on a Flat Pattern part, in its fixed panel's plane, mirrored for a back view) and placed with it; `export_cut_sheet` writes them on the part's profile's engrave and score layers (`ENGRAVE`, `SCORE` for laser sheet and metal; `PRINT`, `SCORE` for board) and as SVG layers. A Flat Pattern part's bend lines take its profile's bend layers (`BEND_UP` and `BEND_DOWN` for metal, `CREASE` and `CREASE_REVERSE` for board, `SCORE` for laser sheet), and a kerf bend's slits are cut on `CUT_INNER` in place of its line. A part's profile is its body's sheet rules', else its component's material's, else metal. The Materials window's **Sheet Process** (By Class, naming the class's, or Metal, Board, Laser Sheet) sets a material's `sheet_process` (`edit_material`). `export_die_line` takes `marks` too, laid on the Flat Pattern's fixed panel.
