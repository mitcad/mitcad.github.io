# `keep_pieces`

Keeps some of the pieces a body already holds apart, without a splitting tool (`KeepPieces<n>`): an imported STEP component whose unnamed reference sheet came in with its solid as one body, a body of several solids.

A feature definition of type `keep_pieces` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › keep_pieces](../topics/feature-definitions.md#keep_pieces).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` |  |  |  |  | the body. |
| `faces` |  |  |  |  | faces of the body; each keeps the whole piece it is on. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F1.b0",
    "faces": [
      "F1:import(2)",
      "F1:import(9)"
    ],
    "type": "keep_pieces"
  }
}
```

## In the reference

Keeps some of the pieces a body already holds apart, without a splitting tool (`KeepPieces<n>`): an imported STEP component whose unnamed reference sheet came in with its solid as one body, a body of several solids. The Split Body panel writes it for its Type **Separate Pieces** (app/COMMANDS.md, "Split Body's Separate Pieces") and edits it.

```json
{"type": "keep_pieces", "body": "F1.b0", "faces": ["F1:import(2)", "F1:import(9)"]}
```

- `body`: the body.
- `faces`: faces of the body; each keeps the whole piece it is on.
- **Pieces** are each solid (also each solid of a compound solid), and each group of shells and faces outside solids that are joined through shared edges (a sheet), in a geometric order. Edges, wires and vertices outside faces are no piece and are not kept.
- **Result.** The body keeps its id, name, appearance and face appearances; its shape from this feature on is the kept pieces where they are (one piece as it is, several in one compound, all of them the body unchanged), their faces with their names, so later references to them resolve and those to the pieces taken away do not. The import before it keeps all its geometry. One command, one undo step.
- **Picks found again.** Each face is found again at every evaluation (renamed faces by the usual rules). A pick whose face is gone, or lies on no piece, warns `a piece to keep is no longer found (pick 2: a face no longer exists after Combine1): the other pieces are kept; pick that piece again` (`pick 2: its face lies on no solid or sheet of the body`) and the others are kept; when no pick is found the feature fails: `none of the pieces to keep is found any more (pick 1: …): pick the pieces to keep again`. A body of one piece is kept as it is with the warning `the body is a single piece: there is nothing to take away`.
- **Refused:** no `faces` (`no pieces to keep selected`), a face listed twice, a body that does not exist, a body with no solid or sheet (`the body has no solid or sheet to keep`); a mesh body as every surface operation refuses it.
- **Preview.** A preview lists every piece as `piece_choices`, as a split's ("Keeping only some pieces"), each also with `face` (the piece's first named face, which the panel's dot adds to `faces`) and `picks` (the indices of the entries of `faces` on it; left out when none): `[{"body": "F1.b0", "point": [x, y, z], "keep": {"point": [x, y, z]}, "kept": true, "face": "F1:import(0)", "picks": [0]}]`. `point` lies inside a solid piece, at the centre of a sheet.
