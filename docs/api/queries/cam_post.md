# `cam_post`

Gives the G-code of a CAM setup in a machine's dialect and units.

A query of [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md). Asked as `{"query": "cam_post", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  |  |
| `dialect` |  |  |  |  | (another than the setup's) |
| `units` | value | mm |  |  | (`millimetres`, `inches`) |
| `operations` |  |  |  |  | (ids of the setup's operations; all when left out: [CAM: Post Process of chosen operations](../topics/cam-posts-machines-and-tool-libraries.md#cam-post-process-of-chosen-operations)) |
| `after` |  |  |  |  | (ids: the operations that run before them, when they are not the setup's earlier ones: [CAM: Split output by tool](../topics/cam-posts-machines-and-tool-libraries.md#cam-split-output-by-tool)) |
| `copies` |  |  |  |  | (only these copies of the setup's toolpath patterns, numbered as Skipped Copies counts them; the others skipped for this post alone, the program named "<setup> - copy 3 only"; refused without a… |
| `check` |  |  |  |  |  |
| `write_anyway` |  |  |  |  |  |
| `resolution` |  |  |  |  |  |
| `max_nodes` |  |  |  |  | ([CAM: the post gate](../topics/cam-posts-machines-and-tool-libraries.md#cam-the-post-gate)) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "after": [
    2
  ],
  "operations": [
    3,
    4
  ],
  "query": "cam_post",
  "setup": 1
}
```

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

```json
{
  "dialect": "centroid",
  "query": "cam_post",
  "setup": 1,
  "units": "inches"
}
```

## Result

`{text, extension, dialect, label, units}`: the setup's G-code, starting (after a tape mark) with four comment lines saying that MitCad CAM is highly experimental and the code is to be checked in a simulator and run with care before cutting, written even when comments are off; with a post of your own also `my_post: {name, version, base}`; `warnings` where a drill is larger than its holes (written anyway); `compare` and `record` ([CAM: a repeat post's changed lines](../topics/cam-posts-machines-and-tool-libraries.md#cam-a-repeat-posts-changed-lines)); `selection` for some operations. Refused while an operation fails or the setup has no machine, or when MitCad does not write for the dialect (the setup's, else its machine's controller): "MitCad does not write G-code for that controller." ("lathe G-code" on a lathe); the refusals of a post of your own: [CAM: posts of your own](../topics/cam-posts-machines-and-tool-libraries.md#cam-posts-of-your-own)

## Refusals and errors

- `setup`, `dialect` (another than the setup's), `units` (`millimetres`, `inches`), `operations` (ids of the setup's operations; all when left out: [CAM: Post Process of chosen operations](../topics/cam-posts-machines-and-tool-libraries.md#cam-post-process-of-chosen-operations)), `after` (ids: the operations that run before them, when they are not the setup's earlier ones: [CAM: Split output by tool](../topics/cam-posts-machines-and-tool-libraries.md#cam-split-output-by-tool)), `copies` (only these copies of the setup's toolpath patterns, numbered as Skipped Copies counts them; the others skipped for this post alone, the program named "<setup> - copy 3 only"; refused without a pattern, with none named or a number no pattern has), `check`, `write_anyway`, `resolution`, `max_nodes` ([CAM: the post gate](../topics/cam-posts-machines-and-tool-libraries.md#cam-the-post-gate))
- Refused while an operation fails or the setup has no machine, or when MitCad does not write for the dialect (the setup's, else its machine's controller): "MitCad does not write G-code for that controller." ("lathe G-code" on a lathe); the refusals of a post of your own: [CAM: posts of your own](../topics/cam-posts-machines-and-tool-libraries.md#cam-posts-of-your-own)

## Also described in

- [Files and version history › Comparison of versions](../topics/files-and-version-history.md#comparison-of-versions)
- [CAM: setups, operations and machines › Out of date and failed operations](../topics/cam-setups-operations-and-machines.md#out-of-date-and-failed-operations)
- [CAM: setups, operations and machines › CAM setup and operation commands](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-commands)
- [CAM: 2D Chamfer](../topics/cam-2d-chamfer.md)
- [CAM: Deburr](../topics/cam-deburr.md)
- [CAM: toolpath patterns and Sort by Tool › Toolpath patterns](../topics/cam-toolpath-patterns-and-sort-by-tool.md#toolpath-patterns)
- [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md)
- [CAM: posts, machines and tool libraries › CAM: Post Process of chosen operations](../topics/cam-posts-machines-and-tool-libraries.md#cam-post-process-of-chosen-operations)
- [CAM: posts, machines and tool libraries › CAM: Split output by tool](../topics/cam-posts-machines-and-tool-libraries.md#cam-split-output-by-tool)
- [CAM: posts, machines and tool libraries › CAM: the post gate](../topics/cam-posts-machines-and-tool-libraries.md#cam-the-post-gate)
- [CAM: posts, machines and tool libraries › CAM: a repeat post's changed lines](../topics/cam-posts-machines-and-tool-libraries.md#cam-a-repeat-posts-changed-lines)
- [CAM: posts, machines and tool libraries › CAM: posts of your own](../topics/cam-posts-machines-and-tool-libraries.md#cam-posts-of-your-own)
- [CAM: posts, machines and tool libraries › CAM: Haas pre-NGC and the example machine](../topics/cam-posts-machines-and-tool-libraries.md#cam-haas-pre-ngc-and-the-example-machine)
- [CAM: posts, machines and tool libraries › CAM: MASSO G3](../topics/cam-posts-machines-and-tool-libraries.md#cam-masso-g3)
- [CAM: posts, machines and tool libraries › CAM: RichAuto DSP](../topics/cam-posts-machines-and-tool-libraries.md#cam-richauto-dsp)
- [CAM: posts, machines and tool libraries › CAM: TwoTrees TTC6050](../topics/cam-posts-machines-and-tool-libraries.md#cam-twotrees-ttc6050)
- [CAM: posts, machines and tool libraries › CAM: Centroid CNC12](../topics/cam-posts-machines-and-tool-libraries.md#cam-centroid-cnc12)
- [CAM: turning on a lathe › Turning operations](../topics/cam-turning-on-a-lathe.md#turning-operations)
- [CAM: turning on a lathe › Lathe toolpaths, programs and simulation](../topics/cam-turning-on-a-lathe.md#lathe-toolpaths-programs-and-simulation)
- [CAM: turning into undercuts › Turn Finishing into undercuts](../topics/cam-turning-into-undercuts.md#turn-finishing-into-undercuts)
