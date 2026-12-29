# `cam_post`

Gives the G-code of a CAM setup in a machine's dialect and units.

A query of [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md). Asked as `{"query": "cam_post", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  |  |
| `dialect` |  |  |  |  | (another than the setup's) |
| `units` | value | mm |  |  | (`millimetres`, `inches`) |
| `operations` |  |  |  |  | (ids of the setup's operations; all when left out: [CAM: Post Process of some of a setup's operations](../topics/cam-posts-machines-and-tool-libraries.md#cam-post-process-of-some-of-a-setups-operations)) |
| `copies` |  |  |  |  | (only these copies of the setup's toolpath patterns, numbered as Skipped Copies counts them; the others skipped for this post alone, the program named "<setup> - copy 3 only"; refused without a… |
| `check` |  |  |  |  |  |
| `write_anyway` |  |  |  |  |  |
| `resolution` |  |  |  |  |  |
| `max_nodes` |  |  |  |  | ([CAM: the post gate](../topics/cam-posts-machines-and-tool-libraries.md#cam-the-post-gate)) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "dialect": "richauto_dsp",
  "operations": [
    2
  ],
  "query": "cam_post",
  "setup": 1
}
```

## Result

`{text, extension, dialect, label, units}`: the setup's G-code, starting (after a tape mark) with four comment lines saying that MitCad CAM is highly experimental and the code is to be checked in a simulator and run with care before cutting, written even when comments are off; with a post of your own also `my_post: {name, version, base}`; `warnings` where a drill is larger than its holes (written anyway); `compare` and `record` ([CAM: a repeat post's changed lines](../topics/cam-posts-machines-and-tool-libraries.md#cam-a-repeat-posts-changed-lines)); `selection` for some operations. Refused while an operation fails or the setup has no machine, or when MitCad does not write for the dialect (the setup's, else its machine's controller): "MitCad does not write G-code for that controller." ("lathe G-code" on a lathe); the refusals of a post of your own: [CAM: posts of your own](../topics/cam-posts-machines-and-tool-libraries.md#cam-posts-of-your-own)

## Refusals and errors

- `setup`, `dialect` (another than the setup's), `units` (`millimetres`, `inches`), `operations` (ids of the setup's operations; all when left out: [CAM: Post Process of some of a setup's operations](../topics/cam-posts-machines-and-tool-libraries.md#cam-post-process-of-some-of-a-setups-operations)), `copies` (only these copies of the setup's toolpath patterns, numbered as Skipped Copies counts them; the others skipped for this post alone, the program named "<setup> - copy 3 only"; refused without a pattern, with none named or a number no pattern has), `check`, `write_anyway`, `resolution`, `max_nodes` ([CAM: the post gate](../topics/cam-posts-machines-and-tool-libraries.md#cam-the-post-gate))
- Refused while an operation fails or the setup has no machine, or when MitCad does not write for the dialect (the setup's, else its machine's controller): "MitCad does not write G-code for that controller." ("lathe G-code" on a lathe); the refusals of a post of your own: [CAM: posts of your own](../topics/cam-posts-machines-and-tool-libraries.md#cam-posts-of-your-own)

## Also described in

- [Files and version history › Comparison of versions](../topics/files-and-version-history.md#comparison-of-versions)
- [CAM: setups, operations and machines › Out of date, failed operations and a setup's error](../topics/cam-setups-operations-and-machines.md#out-of-date-failed-operations-and-a-setups-error)
- [CAM: setups, operations and machines › CAM setup and operation commands](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-commands)
- [CAM: 2D Chamfer](../topics/cam-2d-chamfer.md)
- [CAM: Deburr](../topics/cam-deburr.md)
- [CAM: toolpath patterns and Sort by Tool › Toolpath patterns](../topics/cam-toolpath-patterns-and-sort-by-tool.md#toolpath-patterns)
- [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md)
- [CAM: posts, machines and tool libraries › CAM: Post Process of some of a setup's operations](../topics/cam-posts-machines-and-tool-libraries.md#cam-post-process-of-some-of-a-setups-operations)
- [CAM: posts, machines and tool libraries › CAM: the post gate](../topics/cam-posts-machines-and-tool-libraries.md#cam-the-post-gate)
- [CAM: posts, machines and tool libraries › CAM: a repeat post's changed lines](../topics/cam-posts-machines-and-tool-libraries.md#cam-a-repeat-posts-changed-lines)
- [CAM: posts, machines and tool libraries › CAM: posts of your own](../topics/cam-posts-machines-and-tool-libraries.md#cam-posts-of-your-own)
- [CAM: posts, machines and tool libraries › CAM: Haas pre-NGC and the example machine](../topics/cam-posts-machines-and-tool-libraries.md#cam-haas-pre-ngc-and-the-example-machine)
- [CAM: posts, machines and tool libraries › CAM: MASSO G3](../topics/cam-posts-machines-and-tool-libraries.md#cam-masso-g3)
- [CAM: posts, machines and tool libraries › CAM: RichAuto DSP](../topics/cam-posts-machines-and-tool-libraries.md#cam-richauto-dsp)
- [CAM: turning on a lathe › Turning operations](../topics/cam-turning-on-a-lathe.md#turning-operations)
- [CAM: turning on a lathe › Lathe toolpaths, programs and simulation](../topics/cam-turning-on-a-lathe.md#lathe-toolpaths-programs-and-simulation)
- [CAM: turning into undercuts › Turn Finishing into undercuts](../topics/cam-turning-into-undercuts.md#turn-finishing-into-undercuts)
- [CAM: turning into undercuts › Turn Roughing into undercuts](../topics/cam-turning-into-undercuts.md#turn-roughing-into-undercuts)
- [CAM: points profiles for turning › A lathe setup without bodies](../topics/cam-points-profiles-for-turning.md#a-lathe-setup-without-bodies)
- [CAM: a lathe tool's own offset number](../topics/cam-a-lathe-tools-own-offset-number.md)
