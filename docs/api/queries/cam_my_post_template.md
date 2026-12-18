# `cam_my_post_template`

Gives a post of your own to start from: a built-in dialect copied as it writes today, with an id the design does not use, or one of the design's posts of your own.

A query of [CAM: posts of your own and the changed lines of a repeat post](../topics/cam-posts-of-your-own-and-the-changed-lines-of-a-repeat-post.md). Asked as `{"query": "cam_my_post_template", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `dialect` |  |  |  |  | (a built-in dialect's id, or `my:<id>`) |
| `name` |  |  |  |  | (the copy's name; `My <label>` when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`{id, controller, lathe, post}`: a built-in dialect copied as it writes today, with an id made of its name that the design does not use; a post of your own as the design keeps it. Every milling dialect is copied, MillenniumOS and Estlcam too (below). Refused: an unknown dialect ("MitCad does not write G-code for that controller.")

## Refusals and errors

- Refused: an unknown dialect ("MitCad does not write G-code for that controller.")

## Also described in

- [CAM: the next tool selected ahead of its change](../topics/cam-the-next-tool-selected-ahead-of-its-change.md)
- [CAM: a post of your own without a first move up, the first tool at its length offset's height](../topics/cam-a-post-of-your-own-without-a-first-move-up-the-first-tool-at-its-length-offsets-height.md)
- [CAM: posts of your own and the changed lines of a repeat post](../topics/cam-posts-of-your-own-and-the-changed-lines-of-a-repeat-post.md)
- [CAM: Save as My Post for MillenniumOS and Estlcam, the editor's remaining fields](../topics/cam-save-as-my-post-for-millenniumos-and-estlcam-the-editors-remaining-fields.md)
- [CAM: Haas mills on the classic control and an example machine](../topics/cam-haas-mills-on-the-classic-control-and-an-example-machine.md)
