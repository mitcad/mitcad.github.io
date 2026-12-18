# `add_glue_flap`

Adds a glue flap: a flange whose wall is a trapezoid, its ends slanting in by the taper, made from the flange's profile sketch, in one undo step.

A command of [Sheet process profiles › Standard boxes](../topics/sheet-process-profiles.md#standard-boxes). Run as `{"cmd": "add_glue_flap", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `def` | feature definition |  |  | yes | A feature definition: its `type` and that type's fields; see the [feature types](../index.md#feature-types). |
| `inset` | number | mm |  | no | How far the flap keeps in from each end of the edge, mm; 0 when left out |
| `taper` | number | ° |  | no | How far each end slants in, degrees; 15 when left out |

- def is a sheet_flange definition (model_reference {"feature": "sheet_flange"}).

## Example

```json
{
  "cmd": "add_glue_flap",
  "def": {
    "angle": 1.5,
    "body": "F3.b0",
    "boundary": {
      "curve": {
        "segment": "c6[c5,c7]",
        "sketch": "F2",
        "type": "sketch"
      },
      "panel": {
        "feature": "F3",
        "slot": 0
      }
    },
    "length": {
      "mode": "tangent",
      "value": 30
    },
    "position": "inside",
    "type": "sheet_flange"
  },
  "taper": 15
}
```

## Result

uid, profile.

## Refusals and errors

- A board box of a standard style from its options: board rules (`process` `board`, a measured `bend_deduction`), the blank's outline as a sketch, its creases as another, a Face of the blank and a Fold at every crease, and the Flat Pattern item; one undo step "Standard Box" (refused, it leaves nothing).
- The folds run: the short panels' flaps, then the long panels' (a stack outermost first, tucks before their closing panels; of a full overlap box the first long panel's before the second's), the glue flap, then the walls from the far end, so that each crease lies on the flat remainder of the blank's panel when it folds and no earlier bend's seam lies past a crease's near tangent along its line (a fold refuses that).
- Readings chosen where the code's drawings leave room: `length`, `width` and `height` are the usable inside, inside a double wall's inner layer; a turned over wall is two square creases with the wall's top between them (the drawings' double crease), its layers a thickness and two seam gaps apart for the flaps between them, the inner layer's free edge a seam gap above the base (or the floor flap) with its tabs reaching half the thickness into their slots, each slot the tab with a seam gap round it; a wall's `tabs` (default 2; 3 for 0426, 1 for 0470 and 0471; at most what leaves each tab twice the thickness wide) split it into `2 tabs + 1` equal parts, the tabs on every second from the first; `tuck` is the lid's tuck or front flap depth below the lid (default a third of the height, at most 20 mm, for 0421 and 0470; the height less the thickness for the front flaps), refused where it would reach the base; the lid spans the inside from the back wall to the front flap (inside the front wall), its ears a thickness and a gap inside the end walls, a front flap's ears another thickness and gap in; the drawings' rounded ear and flap corners are cut as chamfers; corner flaps and floor flaps are the height deep, at most half the length (a floor flap at most the width); the 0471 front flap's ears keep, in the blank, clear of the inner end walls, so on a box taller than it is wide they cover the flap's lower part.
- Sizes whose blank would run onto itself or leave a panel no room are refused in words.
- Options that give the blank other lines within the style (another number of a folder's `tabs`) are taken too: the outline and creases sketches are made again with the new lines, the Face is edited to name the new outline's region, keeping its panel slot 0 and body `.b0` through its `panel_slots` (its key changes with the number of lines), a Fold whose crease the new blank no longer has is deleted (refused in words when a later feature uses it), a new crease gets a Fold after the box's last, and the box's later features stay where their references survive.
- Another `style` is refused: "another style changes the shape of the box's blank: make the box again"; a refused edit changes nothing and leaves no Redo step, the undo and redo steps as they were.
- A taper and inset that leave no flap are refused in words; a refused glue flap leaves nothing, not its profile's plane and sketch either.

## In the reference

```json
{"cmd":"add_standard_box","style":"fefco_0201","length":300,"width":200,"height":150,
 "board":"c_flute"}
```

A board box of a standard style from its options: board rules (`process` `board`, a measured `bend_deduction`), the blank's outline as a sketch, its creases as another, a Face of the blank and a Fold at every crease, and the Flat Pattern item; one undo step "Standard Box" (refused, it leaves nothing). The answer names the `rules`, `outline`, `creases`, `face`, `body` and `folds`. `length`, `width` and `height` are inside sizes, mm. The board is `board`, one of `sheet_process`'s `boards` (folding carton 0.5 mm, E, B, C flute and BC double wall corrugated board, corrugated polypropylene 3, 4 and 5 mm), whose thickness, flute and crease deduction are taken unless `thickness`, `flute` or `deduction` are given (the deductions are starting values: calibrate them from a folded sample); without a board, `thickness` is needed and the deduction defaults to the thickness. `radius` (the creases' inside radius) defaults to an eighth of the thickness, `glue_flap` to 30 mm, `tuck` to a third of the height, at most 20 mm (a folder's: below), `tabs` (a folder's locking tabs on each turned over wall) to the style's. `"folded": false` leaves the blank flat with its creases.

Styles: `fefco_0201`, the regular slotted box (four flaps at each end, each half the width deep less the thickness); `ecma_a20`, the reverse tuck end carton (a closing panel with its tuck at the top of one long side and at the bottom of the other, dust flaps on the short sides: its tuck and lock flaps); `fefco_0203`, the full overlap slotted box (every flap the width deep, so that each long panel's flap covers the whole end; built the width less the thickness deep, as meeting flaps stop a thickness short of the middle; the short panels' flaps, which the drawing also gives the width deep, are kept to half the length less the thickness where the width is more than half the length, so that they do not overlap each other); `fefco_0206`, the slotted box whose short panels' flaps meet at the middle (half the length deep less the thickness) under long panels' flaps that overlap fully (the width deep less the thickness). In a full overlap box (0203, 0206) the long panels' flaps lie one over the other: the second long panel's (the last, beside the glue flap) creases lie a thickness and a seam gap further out than the first's, its flap outermost. The blank (`blank`): the four side panels along x (short, long, short, long) and the glue flap after the last; creases fold at their middle, so two creases are a wall's straight plus one allowance apart; the long panels' end creases lie a thickness further out than the short panels', so their flaps fold over the short panels'; the glue flap folds under the first panel's free edge and touches it inside; slots between the flaps are a thickness wider than the creases' strips. The folds run: the short panels' flaps, then the long panels' (a stack outermost first, tucks before their closing panels; of a full overlap box the first long panel's before the second's), the glue flap, then the walls from the far end, so that each crease lies on the flat remainder of the blank's panel when it folds and no earlier bend's seam lies past a crease's near tangent along its line (a fold refuses that). The slots reach half a crease strip into the band, and the walls' creases run past the blank at both ends, through the slots, so the whole side past a wall's crease folds with it. Sheets that lie against each other in the folded box keep a seam gap (a tenth of the thickness, at least 0.05 mm), since a sheet body holds no two walls touching over a face: the long panels' flaps over the short panels', the glue flap inside the first panel, a tuck inside its wall. The first panel's flaps keep half a slot off its free edge, the glue flap and its crease a thickness clear of the flaps' creases, and a tuck end's dust flaps clear of the tucks.

The folders (FEFCO 04) have a base W by L with walls on its sides and a lid hinged on the back wall; no glue flap. `fefco_0421`: the end walls turned over into the box and locked by tabs into slots in the base, the front and back walls' dust flaps (half the width deep less the thickness) folded between the end walls' layers, the lid with a tuck inside the front wall. `fefco_0427`: the 0421 with ears on the lid, folded down inside the end walls, and a front flap as deep as the box with ears inside the lid's. `fefco_0426`: the front wall turned over and locked by tabs into slots along the front of the base, the end walls single with corner flaps that fold between the front wall's layers and inside the back wall, the lid with ears and a front flap as deep as the box. `fefco_0470`: the end walls hung on the back wall's ends, each with a floor flap lying on the base and turned over with a tab into a slot in the floor flap, the front wall's end flaps (the width deep) between the end walls' layers, the lid with a tuck. `fefco_0471`: the 0470 with a front flap as deep as the box with ears. Readings chosen where the code's drawings leave room: `length`, `width` and `height` are the usable inside, inside a double wall's inner layer; a turned over wall is two square creases with the wall's top between them (the drawings' double crease), its layers a thickness and two seam gaps apart for the flaps between them, the inner layer's free edge a seam gap above the base (or the floor flap) with its tabs reaching half the thickness into their slots, each slot the tab with a seam gap round it; a wall's `tabs` (default 2; 3 for 0426, 1 for 0470 and 0471; at most what leaves each tab twice the thickness wide) split it into `2 tabs + 1` equal parts, the tabs on every second from the first; `tuck` is the lid's tuck or front flap depth below the lid (default a third of the height, at most 20 mm, for 0421 and 0470; the height less the thickness for the front flaps), refused where it would reach the base; the lid spans the inside from the back wall to the front flap (inside the front wall), its ears a thickness and a gap inside the end walls, a front flap's ears another thickness and gap in; the drawings' rounded ear and flap corners are cut as chamfers; corner flaps and floor flaps are the height deep, at most half the length (a floor flap at most the width); the 0471 front flap's ears keep, in the blank, clear of the inner end walls, so on a box taller than it is wide they cover the flap's lower part. Every panel keeps a radius and a seam gap clear of the bends and walls it lies beside.

A folder's blank is a tree of panels on the base: each panel's crease lies half a crease strip out from its parent's edge, on a tongue as wide as the crease, and the panel is as wide as its crease, so that past a crease's ends no material lies in its strip. A crease spans exactly its panel's root and its parent's tongue, so that along the fold's stationary tangent line the parent's material is the tongue's cut alone (a parent edge on that line within the crease would come in more stretches than the strip's one: "the material along its stationary tangent line comes in 3 stretches"). A panel with side flaps is half a seam gap wider at its root on each such side, out to just past its strip, so that those flaps' seams, which lie on its body's sides, fall inside the band that folds with it and not on the band's edge, where the fold's cut would meet them edge on and lose them ("sheet port boundary is missing"). The folds run leaves first (each crease on the flat remainder when it folds), in an order worked out from the blank: a fold comes after the folds whose seams would otherwise lie past its near tangent along its line's extent, and after those whose flat panels lie in its strip, on its moving side or on the lines through its ends. Sizes whose blank would run onto itself or leave a panel no room are refused in words. Its options are kept in its rules (`standard_box`: style, sizes, board and the rest but `folded` and `component`), so the box is a part with options:

```json
{"cmd":"edit_standard_box","rules":"F1","height":200}
```

`edit_standard_box` makes the box's rules, blank outline and creases again from its options with those given changed (null takes an option away), one undo step "Edit Standard Box"; its Face and Folds name the same curves and follow. The rules, the sketches, the Face and the Folds it keeps are edited together and the box is built again once, not once for each of them. Options that give the blank other lines within the style (another number of a folder's `tabs`) are taken too: the outline and creases sketches are made again with the new lines, the Face is edited to name the new outline's region, keeping its panel slot 0 and body `.b0` through its `panel_slots` (its key changes with the number of lines), a Fold whose crease the new blank no longer has is deleted (refused in words when a later feature uses it), a new crease gets a Fold after the box's last, and the box's later features stay where their references survive. A flat box (made with `"folded": false`, no Folds) is edited the same way: its creases sketch, the one `add_standard_box` made after the outline, is made again with the new creases, so the flat blank and its drawing show the new box's crease lines, and it stays flat (no Folds are added). Another `style` is refused: "another style changes the shape of the box's blank: make the box again"; a refused edit changes nothing and leaves no Redo step, the undo and redo steps as they were. The answer has the box's `rules`, `outline`, `creases`, `face` and `folds`. With `"component": true`, `add_standard_box` makes the box in a new component of its own, activated (`FEFCO 0201 Box`, `ECMA A20 Carton`, `FEFCO 0203 Box`, `FEFCO 0206 Box`, `FEFCO 0421 Box`, `FEFCO 0426 Box`, `FEFCO 0427 Box`, `FEFCO 0470 Box`, `FEFCO 0471 Box`): a part to save into a library; the answer names it as `component`.

A **Glue Flap** is a Flange whose wall is tapered, as glue flaps are:

```json
{"cmd":"add_glue_flap","taper":15,"inset":2,"def":{"type":"sheet_flange","body":"F3.b0",
 "boundary":{"panel":{"feature":"F3","slot":0},"curve":{"type":"sketch","sketch":"F2","segment":"c6[c5,c7]"}},
 "angle":1.5707963267948966,"length":{"mode":"tangent","value":30},"position":"inside"}}
```

`add_glue_flap` makes the flange's profile sketch on its wall (`sheet_flange_profile`), turns its rectangle into a trapezoid (its root along the edge `inset`, default 0, in from each end, its sides slanting in by `taper` degrees, default 15, 0 to 60) and adds the flange with that `profile`, one undo step "Glue Flap"; the answer has the flange's `uid` and its `profile`. A taper and inset that leave no flap are refused in words; a refused glue flap leaves nothing, not its profile's plane and sketch either.
