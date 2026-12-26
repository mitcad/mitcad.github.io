# `bend_board`

Bends a board that earlier Kerf Cuts features cut (see [Kerf Cuts](../topics/kerf-cuts-kerf_cuts.md)), treating each kerf as a hinge in the wood left under it.

A feature definition of type `bend_board` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Bend Board: `bend_board`](../topics/bend-board-bend_board.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `kerf_cuts` |  |  |  |  | an earlier Kerf Cuts feature (`Box1 (F1) is not a Kerf Cuts feature`), listed once (`KerfCuts1 is listed more than once`), all of one board (`KerfCuts2 cuts another body than KerfCuts1: a Bend Board`… |
| `amount` |  |  |  |  | how far that Kerf Cuts' bend is made, in per cent from 0 (flat) to 100 (its target angle), a plain number without a unit (also in a design in inches), and a value slot: a parameter or a Configuration… |
| `bends` |  |  |  |  | , one per Kerf Cuts in the order given: `kerf_cuts` (its uid), `amount` (per cent), `turned_deg` (the angle bent, `amount` of `target_deg`), `target_deg` (the Kerf Cuts' angle), `hinges` (its kerfs),… |
| `hinges` |  |  |  |  | , in order along the row: `at` (the pivot's distance from the first bend's From end, where the board is now, measured along its `x′`, square to its kerfs: for square kerfs along the board, for… |
| `axis` |  |  |  |  | the direction the hinges turn about (along the first Kerf Cuts' kerfs, right-handed). |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "bend_board", "bends": [{"kerf_cuts": "F2", "amount": 100}]}
{"type": "bend_board", "fixed": "other_end",
 "bends": [{"kerf_cuts": "F7", "amount": "bend"}, {"kerf_cuts": "F9", "amount": 50}]}
```

## In the reference

```json
{"type": "bend_board", "bends": [{"kerf_cuts": "F2", "amount": 100}]}
{"type": "bend_board", "fixed": "other_end",
 "bends": [{"kerf_cuts": "F7", "amount": "bend"}, {"kerf_cuts": "F9", "amount": 50}]}
```

Bends a board that earlier Kerf Cuts features cut (see [Kerf Cuts](../topics/kerf-cuts-kerf_cuts.md)), treating each kerf as a hinge in the wood left under it. The result is real geometry: one solid under the board's body id, later features and other components can use it, and the faces keep their names (the pieces of a face the bend splits get `#k`), so a face named on the bent board names the same face at every Amount. The Kerf Cuts stay as they are: rolling the marker back before the Bend Board, or suppressing it, gives the flat board.

**The bends.** `bends`, at least one (`Bend Board needs at least one Kerf Cuts to bend`), each `{"kerf_cuts": <uid>, "amount": <value>}`:

- `kerf_cuts`: an earlier Kerf Cuts feature (`Box1 (F1) is not a Kerf Cuts feature`), listed once (`KerfCuts1 is listed more than once`), all of one board (`KerfCuts2 cuts another body than KerfCuts1: a Bend Board bends one board`), and not one an earlier Bend Board bends (`KerfCuts1 is already bent by BendBoard1: change its Amount there`). Of two Bend Boards of one Kerf Cuts, however they came about, the later one in the timeline fails with these words.
- `amount`: how far that Kerf Cuts' bend is made, in per cent from 0 (flat) to 100 (its target angle), a plain number without a unit (also in a design in inches), and a value slot: a parameter or a Configuration row moves the board between flat and bent. Out of range it is refused when typed, and a parameter later set out of range fails the feature (`the bend board's amount must be from 0 to 100, got 120`).

`fixed` (`from_end`, default, or `other_end`): which end of the row of hinges stays where it is. The From end is the first bend's From (the end its Kerf Cuts measured from).

**The hinges.** Each kerf of a Kerf Cuts bent by `amount` turns by `α = amount / 100 · θ / n` (θ the Kerf Cuts' angle, n its kerfs) about its pivot line, closing the kerf: the face cut into ends up inside the bend. The pivot line runs along the kerf, where it crosses the board's centre line, at a depth that follows the Kerf Cuts' `kerfs_close`, so that the kerfs close as the layout counted them:

| `kerfs_close` | Pivot depth |
|---|---|
| `touching` | the kerf's depth `d` (the bottom of the kerf) |
| `glue_gap` with `glue_gap` > 0 | `d` |
| `glue_gap` without `glue_gap`, or 0 | `T`, the board's outside face |

The board is split at each hinge by a rectangle in the plane of the pivot line, just larger than the board there: along the kerf over the board's whole width as its Kerf Cuts measured it (its bounding box across the board, so that long edges chamfered, rounded or rabbeted are split too), across from the face cut into to the far face (never an endless plane, which would also cut a leg an earlier bend turned past it), each segment between two hinges is moved rigidly (the fixed end's segment stays, each further one turns with every hinge between it and that end; a segment that a window or a slot parts into strips is all of them), the wood under a kerf whose pivot lies inside the board is filled by the board's own section there turned about the pivot line by α (an exact sector, its edges' chamfers and rounds too), and all is united. Wood across the kerf or in it is not stretched: its halves close on each other. With the pivot on the outside face there is no fill: the segments overlap a little on the inside and the union takes the overlap in.

**Several bends.** One Bend Board bends several Kerf Cuts of a board, each by its own Amount, when their kerfs are parallel (`KerfCuts2's kerfs are not parallel to KerfCuts1's: bend them with a Bend Board each`); their hinges form one row along the board, and the kerfs of one may not lie between two of another (`KerfCuts2's kerfs lie between KerfCuts1's`) nor overlap a kerf of another, closer to it than half their widths at the face together (`KerfCuts2 has a kerf where KerfCuts1 has one`). A Kerf Cuts on the opposite face turns the other way, closing its own kerfs: one Bend Board makes a Z, up and down. Kerf Cuts left out can be bent by a later Bend Board on the already bent board: each Kerf Cuts' kerfs are taken where the Bend Boards between it and this one moved them (`KerfCuts2's kerfs cross a bend BendBoard1 already made` when an earlier bend split them). A kerf reaches as far as the wood it was cut into, not on over a notch, so that a tray whose flaps' kerfs were all cut flat bends in any order. Notches and windows cut after the Kerf Cuts count as well, as they were on the board right before the first bend or switch after it; those cut while the board is bent count as they would be on the board made flat. Where it cannot be made flat, the message goes on `: a notch where they end has to be cut before the board is bent, as it cannot be laid flat now: …` with the reason, and for a board scaled since then `: Body1 is no longer the board BendBoard1 bent`. Wood joined later never makes a kerf longer. A Kerf Cuts made after a Bend Board, on a straight leg of the bent board, is taken as it is. The Kerf Cuts of one Bend Board must lie on one straight stretch of the board, the first one's face or the face opposite (each pivot no farther from the first's face than the board is thick): two on either side of a bend an earlier Bend Board made, or one made afterwards on a leg it turned, are refused (`KerfCuts1 and KerfCuts3 lie on either side of a bend BendBoard1 made: bend them with a Bend Board each`; on a board made bent, or bent by several Bend Boards before, `KerfCuts3 is not on the board's straight stretch that KerfCuts1 is on: bend them with a Bend Board each`).

**Slanted kerfs and helices.** A Kerf Cuts with a kerf angle ψ turns about its slanted kerfs, so the bent board winds as a helix. The hinges of one Bend Board must be parallel: on the opposite face, slanted kerfs that are parallel to the first's have the other hand (the message adds `(on the opposite face, parallel kerfs need the other hand)`). A kerf that runs out through the board's end is a hinge where it is in the board.

**Moved boards.** A Move/Copy or Align of the board between its Kerf Cuts and its Bend Board is followed: the board bends where it is.

**Failures.** A Kerf Cuts that is suppressed, failed or has no result: `Bend Board needs KerfCuts1, which failed` (`which is suppressed`, `which has no result`). A board changed after its Kerf Cuts so that a kerf is no longer where the Kerf Cuts cut it (the Bend Board looks for each kerf's void, half its depth under the face, and finds wood): `KerfCuts1's kerfs are not where it cut them: the board was changed after it`. A board changed after its Kerf Cuts so that the rectangle at a kerf no longer divides it (a cut through the board across a kerf, a split), or leaves one of its strips undivided (a kerf filled up past the face): `the board was changed after KerfCuts1: the kerfs no longer divide it`. Wood joined to one leg only may reach over a kerf, in its mouth and above the face, and goes with that leg; what stands 0.5 mm or less over the face there is refused in the same words. Wood added in a kerf after its Kerf Cuts, past the pivot line: `the wood under KerfCuts1's kerfs cannot be turned: …` with the kernel's reason. A union that is not one solid: `the bent board does not come out as one solid`. A Kerf Cuts that cuts another board than the first one's when the Bend Board is evaluated says so as `check` does (`KerfCuts2 cuts another body than KerfCuts1: a Bend Board bends one board`).

**The bend as a query.**

| Query | Fields | Result |
|---|---|---|
| `bend_board` | `uid` (a Bend Board feature), or `preview: true` for the previewed `add_feature` or `edit_feature` | `uid`, `name`, `status`, `fixed` and `error` (not with `preview`), and from the last evaluation `bends`, `hinges` and `axis`, below. Refused: `preview` with no Bend Board being previewed (`no Bend Board feature is being previewed`) |

`{"query": "bend_board", "uid": "F3"}`, `{"query": "bend_board", "preview": true}`:

- `bends`, one per Kerf Cuts in the order given: `kerf_cuts` (its uid), `amount` (per cent), `turned_deg` (the angle bent, `amount` of `target_deg`), `target_deg` (the Kerf Cuts' angle), `hinges` (its kerfs), `per_hinge_deg` (α), `opening` (how open each kerf still is at the face, `w − 2·p·tan(α / 2)` for a kerf `w` wide at the face pivoting `p` under it, 0 when that is less: closed) and `radius` (the circle through its pivot lines, `spacing / (2·sin(α / 2))`; null for one kerf or a flat board) and `other_way` (`true` only when this Kerf Cuts is on the face opposite to the first bend's, so its hinges turn the other way; no key otherwise);
- `hinges`, in order along the row: `at` (the pivot's distance from the first bend's From end, where the board is now, measured along its `x′`, square to its kerfs: for square kerfs along the board, for slanted ones the Kerf Cuts' `positions`, not the `centers` on the centre line) and `kerf_cuts`; only `at`, not the pivots nor the segments' motions, which the feature keeps with its result for later Bend Boards and switches;
- `axis`: the direction the hinges turn about (along the first Kerf Cuts' kerfs, right-handed).

The bend is not kept in the result store; a design opened again bends the board again.
