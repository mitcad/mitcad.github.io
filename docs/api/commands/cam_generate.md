# `cam_generate`

Computes the toolpaths of a setup (every setup when left out) and records each operation's fingerprint.

A command of [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md). Run as `{"cmd": "cam_generate", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `operations` | array of integer |  |  | no | Only these operations of one milling setup (their ids), each with every earlier operation of it; the later ones are not computed. Refused on a lathe setup or with an unknown operation |
| `setup` | integer or string |  |  | no | The setup; every setup when left out, the one the operations are in when they are given: its id (a number) or its name |

- Toolpaths are not saved; the cam_toolpaths and cam_post queries compute them again.

## Example

```json
{
  "cmd": "cam_generate"
}
```

```json
{
  "cmd": "cam_generate",
  "setup": 1
}
```

```json
{
  "cmd": "cam_generate",
  "operations": [
    4
  ]
}
```

## Result

setups (each with its operations' state, cut_length, duration, moves and error, resolved_bottom and bottom_source for milling contours and drilling, optional warnings, and the machine check's findings).

`{"setups": [{id, name, operations: [{id, name, state (up_to_date, failed, suppressed), cut_length (mm), duration (minutes), moves, error}], findings, spatial_checks_skipped, checks_partial (with `operations`: the checks saw that part of the program only), error}]}`; undo `Generate Toolpaths` when a fingerprint changed

`{"setups": [{id, name, operations: [{id, name, state (up_to_date, failed, suppressed), cut_length (mm), duration (minutes), moves, error}], findings (the machine check's; then per operation whose rapids cut the uncut stock when it runs on its own, LK0: `{kind: alone, message, operation (index in the program), move, at}`), error (the setup's own: its work frame, or no machine)}]}`; undo `Generate Toolpaths` when a fingerprint changed; an operation's failure stays in `cam_setups` until its inputs change

## Refusals and errors

- `setup` (every setup when left out), `operations` (idea C3: only these operations of one milling setup, each with every earlier operation of it, which it may follow; the later ones are not computed; the setup is the one they are in when left out; refused on a lathe setup, with none named or an unknown one)

## In the reference

- **Out of date:** `cam_generate` records in each operation that computes the fingerprint of its inputs (`generated`: its definition and its setup's but the setup's eye and the values as typed, its tool, the work frame and stock, its values as evaluated now, the versions of the bodies and sketches it reads and where their occurrences place them). The queries give each operation's `state`: `up_to_date`, `out_of_date` (the fingerprint differs: the model or the operation changed), `not_generated`, `suppressed`, or `failed` with its `error` while the last Generate's failure holds for its inputs (its own section). Toolpaths are not saved.
- **Milling machine check:** An assigned machine's spindle and feed limits are checked for computed programs. With the optional `placement` (`[x, y, z]`, the machine position of work zero in mm), the check also covers travel and keep-out zones. Both `cam_generate` and `cam_toolpaths` report `spatial_checks_skipped` for milling setups; it is true when an assigned milling machine has no setup placement. `wcs` places the work frame in the design.

Successful milling Contour and Drill entries in `cam_generate` and `cam_toolpaths` include `resolved_bottom` (work Z in mm) and `bottom_source` (`explicit`, `picked_floor`, `blind_hole`, `stock_cutout` or `legacy_stock_bottom`). A legacy fallback also returns `warnings` on that operation. Preview and posting use the same depth calculation.

## Also described in

- [CAM: a setup without a machine gives its error](../topics/cam-a-setup-without-a-machine-gives-its-error.md)
- [CAM: Duplicate an operation](../topics/cam-duplicate-an-operation.md)
- [Auto Bottom of a contour on picked edges](../topics/auto-bottom-of-a-contour-on-picked-edges.md)
- [2D Chamfer along a sloped edge chain](../topics/2d-chamfer-along-a-sloped-edge-chain.md)
- [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md)
- [CAM: turning on a lathe](../topics/cam-turning-on-a-lathe.md)
- [CAM: live tools on a lathe's C axis](../topics/cam-live-tools-on-a-lathes-c-axis.md)
- [CAM: live tools on the sub-spindle](../topics/cam-live-tools-on-the-sub-spindle.md)
- [CAM: the sub-spindle's body, its moving zones and a Z-only control](../topics/cam-the-sub-spindles-body-its-moving-zones-and-a-z-only-control.md)
- [CAM: a turning tool's insert and holder](../topics/cam-a-turning-tools-insert-and-holder.md)
- [CAM: Rest Machining from earlier operations](../topics/cam-rest-machining-from-earlier-operations.md)
- [CAM: A lathe job without a model end to end](../topics/cam-a-lathe-job-without-a-model-end-to-end.md)
- [CAM: Adaptive Clearing's maximum engagement, no stepover](../topics/cam-adaptive-clearings-maximum-engagement-no-stepover.md)
- [CAM: machine libraries edited in place and tool tables](../topics/cam-machine-libraries-edited-in-place-and-tool-tables.md)
- [CAM: each failed operation of a Generate marked](../topics/cam-each-failed-operation-of-a-generate-marked.md)
