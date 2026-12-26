# `switch_board`

Switches a board that a Bend Board bent to flat or bent at the timeline marker, in one undo step: it adds a Flatten Board or a Bend Again, or takes the last one back when nothing has used the board since.

A command of [Flatten Board and Bend Again: `flatten_board`, `bend_again`, `switch_board`](../topics/flatten-board-and-bend-again-flatten_board-bend_again-switch_board.md). Run as `{"cmd": "switch_board", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` | string |  |  | yes | The board's body uid (F1.b0; a name is refused), as board_states lists it |
| `to` | one of `flat`, `bent` |  |  | yes | The shape to give it |

## Example

```json
{
  "body": "F1.b0",
  "cmd": "switch_board",
  "to": "flat"
}
```

```json
{
  "body": "F1.b0",
  "cmd": "switch_board",
  "to": "bent"
}
```

## Result

added (the feature's uid), status and its warnings, or removed (the uid of the switch taken back). A switch that would fail is refused and changes nothing.

## Refusals and errors

- A Kerf Cuts made while the board is flat can be bent by a Bend Board after Bend Again; before it a Bend Board is refused (`Body1 is flattened by FlattenBoard1: bend it again first`).
- Kerfs cut on the **bent** board that a later Bend Board must follow through another bend or a switch must be parallel to the face the first bend's kerfs were cut into: edge kerfs after a face bend are refused, and so are face kerfs after an edgewise bend, and kerfs cut into a raised block or a thicker leg (`KerfCuts3's kerfs are not found on the board as it was before BendBoard1 bent it`).
- Also refused: `KerfCuts3's kerfs cross a bend BendBoard1 made`, and `KerfCuts3's kerfs cannot be followed through BendBoard2: the leg it bends is not found on the flat board`.
- **Refused.** The feature fails:
- A switch that would fail adds nothing: the command is refused with the feature's message (`Box2 joins wood across the bend of KerfCuts1: join it to one side of the bend`), and the design and its undo and redo steps stay as they were.
- Only the switch's own failure refuses it, not that of another feature. (`add_feature` of either type keeps a feature that fails, as of any type.)
- Refused, nothing added: `Body1 is already flat`, `Body1 is already bent`, `Body1 is not bent by a Bend Board`, `Body2 was split off a bent board and cannot be switched: copy the board with Move/Copy and cut each copy instead`, `body F9.b0 does not exist`.
- A switch that would fail is refused and changes nothing.

## In the reference

```json
{"type": "flatten_board", "body": "F1.b0"}
{"type": "bend_again", "body": "F1.b0", "flatten": "F4"}
```

A board that Bend Boards bent is one body with two shapes, switched in the timeline: a Flatten Board lays it flat, a Bend Again bends it back. The body keeps its id, and wood cut or joined in either shape is cut or joined in both. `switch_board`, below, adds the right one of the two.

| Feature | Field | Meaning |
|---|---|---|
| `flatten_board` | `body` | the bent board: the body the Bend Boards bent, or a copy of it Move/Copy made |
| `bend_again` | `body` | the flattened board, or a copy of it Move/Copy made |
| `bend_again` | `flatten` | the Flatten Board it undoes: the board's last switch between flat and bent (`Box2 (F5) is not a Flatten Board feature`) |

**What they do.** All bends in effect open together, and close together to their Bend Boards' own Amounts, where the board is then: Move/Copy and Align between the switches are followed, and a copy switches on its own. A board nothing changed is the very board it was on the other side: flattened, the one before its first bend; bent again, the one that was flattened.

Whatever feature changed the board, the wood gone or added goes with the leg it lies in: a hole drilled through a bend is on the flat board what bending turns into that hole. Bend Again turns a change's section in a hinge's plane round the bend with the wood the bend stretches. Only the changes are bent, so what was cut from that wood while the board was bent stays cut, except where wood put back beside the hinge while the board was flat brings its whole section round the bend again. Wood on one side of a bend goes with that leg also where it meets the other one's wood in the hinge's plane. A change of faces alone, with no wood gone or added (Split Face), is not on the other shape; it is there again in the shape it was made in.

**How exact.** A kerf's outside stretches as the board bends. A hole of diameter D drilled along a bend's bisector, centred on one hinge turning α, is on the flat board, r below the pivot, `(D − 2·r·sin(α/2)) / cos(α/2)` wide along the board, its walls leaning α/2:

| Hole of 10 mm | Flat width at the pivot | Flat width at the outside | Lean |
|---|---|---|---|
| 10° hinge, 3 mm of wood | 10.04 | 9.51 | 5° |
| 90° fold, 2 mm of wood | 14.14 | 10.14 | 45° |

That is the shape to machine. The leaning walls are exact in the model; a three-axis router cuts them square. Real wood also squeezes on the inside of a bend, which the model, pivoting where Bend Board does, leaves out.

Limits at the hinges:

- A cut wholly in the wood a bend stretches has no width on the flat board: Flatten Board warns, and Bend Again brings the cut back.
- The same pocket at a hinge leaves slightly different stretched wood when it is cut before the Bend Board and when it is cut flat after it.
- A flat board cut off exactly at a hinge keeps that hinge's stretched wood, a lip, once it is bent.
- With the pivot on the board's outside face (`kerfs_close` `glue_gap` without `glue_gap`), wood beyond that face under a hinge gets a turned section from Bend Again and none from Bend Board.

**Kerf Cuts and Bend Boards among the switches.** Kerf Cuts measures a flattened board as a flat one. A Kerf Cuts made while the board is flat can be bent by a Bend Board after Bend Again; before it a Bend Board is refused (`Body1 is flattened by FlattenBoard1: bend it again first`). Kerfs cut on the **bent** board that a later Bend Board must follow through another bend or a switch must be parallel to the face the first bend's kerfs were cut into: edge kerfs after a face bend are refused, and so are face kerfs after an edgewise bend, and kerfs cut into a raised block or a thicker leg (`KerfCuts3's kerfs are not found on the board as it was before BendBoard1 bent it`). Also refused: `KerfCuts3's kerfs cross a bend BendBoard1 made`, and `KerfCuts3's kerfs cannot be followed through BendBoard2: the leg it bends is not found on the flat board`.

**Refused.** The feature fails:

- Flatten Board: a board no Bend Board in effect bent, also when its Bend Board failed or is suppressed (`Body1 is not bent by a Bend Board`); a flat one (`Body1 is already flat`); a piece split off a bent board (`Body2 was split off a bent board and cannot be switched: copy the board with Move/Copy and cut each copy instead`); a board cut through at a hinge that held together only where a kerf closed (`the board is cut through under a kerf of KerfCuts1: flat, it would fall apart`).
- Bend Again: a board that is not flat by this Flatten Board (`Body1 is not flattened by FlattenBoard1`); a Flatten Board that is suppressed, failed or without a result (`Bend Again needs FlattenBoard1, which is suppressed`, `which failed`, `which has no result`); a board that only holds together flat (`Body1 would fall apart once it is bent: the wood of Box2 is joined to nothing there`).
- Both: a board scaled, mirrored or otherwise changed as a whole, and a mirrored or patterned image of it (`Body1 is no longer the board BendBoard1 bent`; a Body Transfer of the board ends its switching with the same words: use Move to Component, which takes its features along); a body that has none of the board's wood left, such as a block that was joined to it, cut off again and kept the body's id (`Body1 has none of the wood of the board BendBoard1 bent`); wood joined across a bend (`Box2 joins wood across the bend of KerfCuts1: join it to one side of the bend`; for Bend Again, wood with a part on neither leg, or that the bend would tear off wood that goes with the other leg); changes that cannot be carried exactly (`the changes made to Body1 since BendBoard1 cannot be told apart`, `the wood two parts of the board have in common cannot be told apart`, or the geometry kernel's own words; Bend Again also `the wood under KerfCuts1's kerfs cannot be turned: …`).

**Warnings**, the result standing: `Box2 cuts only the wood stretched by the bend of KerfCuts1: there is nothing of it on the flat board`; `the wood Box2 added overlaps the board once it is flat` (`once it is bent`), the two united. Wood joined to one leg that only touches another part of the board on the other side, without overlapping it, unites with it without a warning.

**The switch.** `{"cmd": "switch_board", "body": "F1.b0", "to": "flat"}` switches the board at the timeline marker; `to` is `flat` or `bent`. It is one undo step, `Flatten Board` or `Bend Again`.

- It adds a Flatten Board or a Bend Again to the body's component and answers `{"added": "F5", "status": "ok"}`, with `warnings` as `add_feature` gives them.
- A switch that would fail adds nothing: the command is refused with the feature's message (`Box2 joins wood across the bend of KerfCuts1: join it to one side of the bend`), and the design and its undo and redo steps stay as they were. Only the switch's own failure refuses it, not that of another feature. (`add_feature` of either type keeps a feature that fails, as of any type.)
- It removes the board's last switch instead, answering `{"removed": "F5"}`, when nothing has happened to the board since: no feature between that switch and the marker names the board, has looked at it (a cut that misses it, an Envelope of its component) or changes it (a Move/Copy of it counts), and no feature in the timeline depends on the switch. A suppressed or failed feature between them always counts, whatever it is: what it will do is not known. A feature behind the marker counts when it names the board, or when it looked at the board or changed it as it was last built: it was made on the shape this switch gives. A copy's switch that goes on from its original is not removed for the copy. Nor is a switch removed while a CAM operation is `up_to_date` whose toolpath depends on the board itself and not only on the stock's box: for example one with a face or an edge of the board as its input, or one that machines its setup's bodies in 3 axes.
- So such a toolpath, out of date on the other shape, is `up_to_date` again without computing it once the board is switched back and nothing else changed it. (One that depends only on the stock's box is out of date only where the box is another.) A toolpath computed before the first Bend Board has to be computed once more on the flattened board. With toolpaths on both shapes only the one computed last comes back; where each is computed again after every switch, every switch stays and the timeline gets a new one each time.
- Refused, nothing added: `Body1 is already flat`, `Body1 is already bent`, `Body1 is not bent by a Bend Board`, `Body2 was split off a bent board and cannot be switched: copy the board with Move/Copy and cut each copy instead`, `body F9.b0 does not exist`.

**The boards as a query.** `{"query": "board_states"}` lists the bodies at the timeline marker that a Bend Board bent, copies included: `[{"body": "F1.b0", "shape": "flat", "last_switch": "F5"}]`. `shape` is `flat` or `bent`; `last_switch` is the board's last Flatten Board or Bend Again, a copy's maybe its original's, and null when it was never switched.
