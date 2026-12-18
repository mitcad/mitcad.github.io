# `cam_post`

Gives the G-code of a CAM setup in a machine's dialect and units.

A query of [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md). Asked as `{"query": "cam_post", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  |  |
| `dialect` |  |  |  |  |  |
| `units` | value | mm |  |  | (`millimetres`, `inches`) |
| `operations` |  |  |  |  | (ids of the setup's operations; all when left out, Post Process of some of a setup's operations) |
| `copies` |  |  |  |  | (idea B3: only these copies of the setup's toolpath patterns, numbered as Skipped Copies counts them; the others skipped for this post alone, the program named "<setup> - copy 3 only"; refused… |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`{text, extension, dialect, label, units}`: the setup's G-code, starting (after a tape mark) with four comment lines saying that MitCad CAM is highly experimental and the code is to be checked in a simulator and run with care before cutting, written even when comments are off. Refused while an operation fails or the setup has no machine, or when MitCad does not write for the dialect (the setup's, else its machine's controller): "MitCad does not write G-code for that controller." ("lathe G-code" on a lathe)

## Refusals and errors

- `setup`, `dialect`, `units` (`millimetres`, `inches`), `operations` (ids of the setup's operations; all when left out, Post Process of some of a setup's operations), `copies` (idea B3: only these copies of the setup's toolpath patterns, numbered as Skipped Copies counts them; the others skipped for this post alone, the program named "<setup> - copy 3 only"; refused without a pattern, with none named or a number no pattern has)
- Refused while an operation fails or the setup has no machine, or when MitCad does not write for the dialect (the setup's, else its machine's controller): "MitCad does not write G-code for that controller." ("lathe G-code" on a lathe)

## Also described in

- [CAM: Post Process of some of a setup's operations](../topics/cam-post-process-of-some-of-a-setups-operations.md)
- [2D Chamfer along a sloped edge chain](../topics/2d-chamfer-along-a-sloped-edge-chain.md)
- [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md)
- [CAM: turning on a lathe](../topics/cam-turning-on-a-lathe.md)
- [CAM: live tools on a lathe's C axis](../topics/cam-live-tools-on-a-lathes-c-axis.md)
- [CAM: the Y axis, the B head and the sub-spindle](../topics/cam-the-y-axis-the-b-head-and-the-sub-spindle.md)
- [CAM: live tools on the sub-spindle](../topics/cam-live-tools-on-the-sub-spindle.md)
- [CAM: the sub-spindle's body, its moving zones and a Z-only control](../topics/cam-the-sub-spindles-body-its-moving-zones-and-a-z-only-control.md)
- [CAM: LinuxCNC on a lathe](../topics/cam-linuxcnc-on-a-lathe.md)
- [CAM: manual G-code in a lathe setup](../topics/cam-manual-g-code-in-a-lathe-setup.md)
- [CAM: Turn Finishing into undercuts](../topics/cam-turn-finishing-into-undercuts.md)
- [CAM: Turn Roughing into undercuts](../topics/cam-turn-roughing-into-undercuts.md)
- [CAM: LinuxCNC on a lathe with a remapped T word](../topics/cam-linuxcnc-on-a-lathe-with-a-remapped-t-word.md)
- [CAM: A lathe job without a model end to end](../topics/cam-a-lathe-job-without-a-model-end-to-end.md)
- [CAM: posts of your own and the changed lines of a repeat post](../topics/cam-posts-of-your-own-and-the-changed-lines-of-a-repeat-post.md)
- [CAM: a lathe tool's own offset number](../topics/cam-a-lathe-tools-own-offset-number.md)
- [CAM: machine libraries edited in place and tool tables](../topics/cam-machine-libraries-edited-in-place-and-tool-tables.md)
- [CAM: Haas mills on the classic control and an example machine](../topics/cam-haas-mills-on-the-classic-control-and-an-example-machine.md)
- [CAM: the post gate (H8)](../topics/cam-the-post-gate-h8.md)
