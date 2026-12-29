# `cam_generate`

Computes the toolpaths of a setup (every setup when left out) and records each operation's fingerprint.

A command of [CAM: setups, operations and machines › CAM setup and operation commands](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-commands). Run as `{"cmd": "cam_generate", …}`.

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

`{"setups": [{id, name, operations: [{id, name, state (up_to_date, failed, suppressed), cut_length (mm), duration (minutes), moves, notes, resolved_bottom, bottom_source, warnings, error}], findings, spatial_checks_skipped, checks_partial, warnings, error}]}`; undo `Generate Toolpaths` when a fingerprint changed. A setup's `warnings`: its drills larger than their holes, left out without any. `findings`: the machine check's, then for each operation whose rapids cut the uncut stock when it runs on its own `{kind: alone, message, operation (index in the program), move, at}`, and those of a pattern's copies with `copy`; `spatial_checks_skipped` ([the machine check](../topics/cam-posts-machines-and-tool-libraries.md)) on a milling setup; `checks_partial` with `operations`, or when an operation failed or the program cannot be built: the checks saw that part of the program only (Simulate and Post check it whole; [the machine check](../topics/cam-posts-machines-and-tool-libraries.md#cam-machines-and-the-machine-check)); `error`: the setup's own (its work frame, or no machine). An operation's failure stays in `cam_setups` until its inputs change. Refused with `operations`: none named ("Name the operations to generate."), an operation not there ("There is no operation 7.", "The setup Setup 1 has no operation 7."), a lathe setup ("A lathe setup is generated whole: generate the setup.")

## Refusals and errors

- Refused with `operations`: none named ("Name the operations to generate."), an operation not there ("There is no operation 7.", "The setup Setup 1 has no operation 7."), a lathe setup ("A lathe setup is generated whole: generate the setup.")

## Also described in

- [CAM: setups, operations and machines › Out of date, failed operations and a setup's error](../topics/cam-setups-operations-and-machines.md#out-of-date-failed-operations-and-a-setups-error)
- [CAM: setups, operations and machines › Duplicating an operation](../topics/cam-setups-operations-and-machines.md#duplicating-an-operation)
- [CAM: an operation's fields › Automatic Bottom of a milling Contour and Drill](../topics/cam-an-operations-fields.md#automatic-bottom-of-a-milling-contour-and-drill)
- [CAM: an operation's fields › Automatic Bottom of a milling Contour and Drill › Auto Bottom of a contour on picked edges](../topics/cam-an-operations-fields.md#auto-bottom-of-a-contour-on-picked-edges)
- [CAM: 2D Chamfer](../topics/cam-2d-chamfer.md)
- [CAM: Adaptive Clearing](../topics/cam-adaptive-clearing.md)
- [CAM: Rest Machining](../topics/cam-rest-machining.md)
- [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md)
- [CAM: posts, machines and tool libraries › CAM: machines and the machine check](../topics/cam-posts-machines-and-tool-libraries.md#cam-machines-and-the-machine-check)
- [CAM: posts, machines and tool libraries › CAM: the post gate](../topics/cam-posts-machines-and-tool-libraries.md#cam-the-post-gate)
- [CAM: turning on a lathe › Turning operations](../topics/cam-turning-on-a-lathe.md#turning-operations)
- [CAM: turning on a lathe › Lathe toolpaths, programs and simulation](../topics/cam-turning-on-a-lathe.md#lathe-toolpaths-programs-and-simulation)
- [CAM: points profiles for turning › A lathe setup without bodies](../topics/cam-points-profiles-for-turning.md#a-lathe-setup-without-bodies)
- [CAM: live tools on a lathe's C axis](../topics/cam-live-tools-on-a-lathes-c-axis.md)
- [CAM: the sub-spindle › Handing the part over to the sub-spindle](../topics/cam-the-sub-spindle.md#handing-the-part-over-to-the-sub-spindle)
- [CAM: the sub-spindle › The sub-spindle's body and its moving zones](../topics/cam-the-sub-spindle.md#the-sub-spindles-body-and-its-moving-zones)
- [CAM: the sub-spindle › Operations on the main spindle after the sub-spindle's](../topics/cam-the-sub-spindle.md#operations-on-the-main-spindle-after-the-sub-spindles)
- [CAM: the turret's body and the zones in the lathe check](../topics/cam-the-turrets-body-and-the-zones-in-the-lathe-check.md)
- [CAM: tool shapes, holders, machine tables and fixtures](../topics/cam-tool-shapes-holders-machine-tables-and-fixtures.md)
- [CAM: Trace](../topics/cam-trace.md)
