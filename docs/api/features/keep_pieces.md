# `keep_pieces`

Each entry of `faces` is a face of the body, and keeps the whole piece that face is on:

A feature definition of type `keep_pieces` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Separate pieces of a body, Split Body's Separate Pieces: keep_pieces](../topics/separate-pieces-of-a-body-split-bodys-separate-pieces-keep_pieces.md).

## Fields

The section below describes its fields.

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

Each entry of `faces` is a face of the body, and keeps the whole piece that face is on:

```json
{"type": "keep_pieces", "body": "F1.b0", "faces": ["F1:import(2)", "F1:import(9)"]}
```

- **Pieces** are the kernel's `connected_pieces` (`Kernel`): each solid (also each solid of a compound solid), and each group of shells and faces outside solids that are joined through shared edges (a sheet), in a geometric order. Edges, wires and vertices outside faces are no piece and are not kept.
- **Result.** The body keeps its id, name, appearance and face appearances; its shape from this feature on is the kept pieces where they were (one piece as it is, several in one compound, all of them the body unchanged), their faces with their names, so later references to them still resolve and those to the pieces taken away do not. The import before it keeps all its geometry. One command, one undo step.
- **Picks found again.** Each face is found again at every evaluation (renamed faces by the usual rules). A pick whose face is gone warns `a piece to keep is no longer found (pick 2: a face no longer exists after Combine1): the other pieces are kept; pick that piece again` and the others are kept; when no pick is found the feature fails: `none of the pieces to keep is found any more (pick 1: …): pick the pieces to keep again`. A body of one piece is kept as it is with the warning `the body is a single piece: there is nothing to take away`.
- **Refused:** no `faces` (`no pieces to keep selected`), a face listed twice, a body that does not exist; a mesh body as every surface operation refuses it.
- **Preview.** A preview lists every piece as `piece_choices`, as a split's ("Keeping only some pieces"), each also with `face` (the piece's first named face, which the panel's dot adds to `faces`) and `picks` (the indices of the entries of `faces` on it; left out when none): `[{"body": "F1.b0", "point": [x, y, z], "keep": {"point": [x, y, z]}, "kept": true, "face": "F1:import(0)", "picks": [0]}]`. `point` lies inside a solid piece, at the centre of a sheet. The Split Body panel writes this feature for its Type **Separate Pieces** (app/COMMANDS.md, "Split Body's Separate Pieces") and edits it.
