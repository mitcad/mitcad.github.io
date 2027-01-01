# `cam_my_post_template`

Gives a post of your own to start from: a built-in dialect copied as it writes today, with an id the design does not use, the plain post `generic` that is no controller's own, or one of the design's posts of your own.

A query of [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md). Asked as `{"query": "cam_my_post_template", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dialect` |  |  |  |  | (a built-in dialect's id, or `my:<id>`) |
| `name` |  |  |  |  | (the copy's name; `My <label>` when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "dialect": "linuxcnc",
  "name": "My LinuxCNC",
  "query": "cam_my_post_template"
}
```

## Result

`{id, controller, lathe, post}`: a built-in dialect copied as it writes, with an id made of its name that the design does not use; `generic` the plain post *Generic G-code* that is no controller's own; a post of your own as the design keeps it, one of revision 1 with the lines it writes its cycles by (put again unchanged, it stays as it was). Every milling dialect is copied but `haas_pre_ngc` ("MitCad cannot yet copy the post for Haas pre-NGC into a post of your own: it writes more of its program than a post of your own holds."). Refused: an unknown dialect ("MitCad does not write G-code for that controller.")

## Refusals and errors

- Refused: an unknown dialect ("MitCad does not write G-code for that controller.")

## Also described in

- [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md)
- [CAM: posts, machines and tool libraries › CAM: posts of your own](../topics/cam-posts-machines-and-tool-libraries.md#cam-posts-of-your-own)
- [CAM: posts, machines and tool libraries › CAM: Haas pre-NGC and the example machine](../topics/cam-posts-machines-and-tool-libraries.md#cam-haas-pre-ngc-and-the-example-machine)
- [CAM: posts, machines and tool libraries › CAM: MASSO G3](../topics/cam-posts-machines-and-tool-libraries.md#cam-masso-g3)
- [CAM: posts, machines and tool libraries › CAM: RichAuto DSP](../topics/cam-posts-machines-and-tool-libraries.md#cam-richauto-dsp)
- [CAM: posts, machines and tool libraries › CAM: TwoTrees TTC6050](../topics/cam-posts-machines-and-tool-libraries.md#cam-twotrees-ttc6050)
- [CAM: posts, machines and tool libraries › CAM: Centroid CNC12](../topics/cam-posts-machines-and-tool-libraries.md#cam-centroid-cnc12)
