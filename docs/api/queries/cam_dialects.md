# `cam_dialects`

Lists the G-code dialects a CAM setup can be posted in.

A query of [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md). Asked as `{"query": "cam_dialects", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "cam_dialects"
}
```

## Result

`dialects`: `[{id, label, extension}]`: the built-in milling dialects (`probes_work_zero: true` on one that probes the work zero when the setup asks: MillenniumOS), the turning dialects with `lathe: true`, then the design's posts of your own: `{id: "my:<id>", label (its name), extension, my_post: true, version}`, a turning post with `lathe: true`, one with `probe` lines with `probes_work_zero: true`, one that cannot be read with its `problem` in words

## Also described in

- [CAM: posts, machines and tool libraries › CAM: posts of your own](../topics/cam-posts-machines-and-tool-libraries.md#cam-posts-of-your-own)
- [CAM: posts, machines and tool libraries › CAM: Haas pre-NGC and the example machine](../topics/cam-posts-machines-and-tool-libraries.md#cam-haas-pre-ngc-and-the-example-machine)
- [CAM: posts, machines and tool libraries › CAM: MASSO G3](../topics/cam-posts-machines-and-tool-libraries.md#cam-masso-g3)
- [CAM: posts, machines and tool libraries › CAM: RichAuto DSP](../topics/cam-posts-machines-and-tool-libraries.md#cam-richauto-dsp)
- [CAM: posts, machines and tool libraries › CAM: TwoTrees TTC6050](../topics/cam-posts-machines-and-tool-libraries.md#cam-twotrees-ttc6050)
- [CAM: posts, machines and tool libraries › CAM: Centroid CNC12](../topics/cam-posts-machines-and-tool-libraries.md#cam-centroid-cnc12)
- [CAM: turning on a lathe › Lathe machines](../topics/cam-turning-on-a-lathe.md#lathe-machines)
- [CAM: lathe posts › LinuxCNC (turning)](../topics/cam-lathe-posts.md#linuxcnc-turning)
- [CAM: lathe posts › LinuxCNC with a remapped T word](../topics/cam-lathe-posts.md#linuxcnc-with-a-remapped-t-word)
