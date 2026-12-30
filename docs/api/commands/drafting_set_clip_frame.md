# `drafting_set_clip_frame`

Sets a drawing's clip frame, one undo step: whether the boundaries of clipped references are drawn, on the reference's layer: hidden (not shown), plotted (shown and plotted) or shown (shown, not plotted: a new drawing's). Written to and read from DXF and DWG files.

A command of [2D drafting › References clipped, opened and edited › `drafting_set_clip_frame`](../topics/2d-drafting.md#drafting_set_clip_frame). Run as `{"cmd": "drafting_set_clip_frame", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `frame` | one of `hidden`, `plotted`, `shown` |  |  | yes | The clip frame |

## Example

```json
{
  "cmd": "drafting_set_clip_frame",
  "drawing": "D1",
  "frame": "plotted"
}
```

## Result

drawing, frame.

## Refusals and errors

- Refused in words when the file is not found (`The drawing file of site, plans/site.dxf, is not found.`) or is no drawing file.

## In the reference

```json
{"cmd": "drafting_set_clip_frame", "drawing": "D1", "frame": "plotted"}
```

The drawing's clip frame (`hidden`, `plotted` or `shown`), one undo step. The command line's Clip Frame (`XCLIPFRAME`) sets it by its number.

**Open Reference.** The command line's Open Reference (`XOPEN`, and External References › Open by name) answers `open`: the absolute path of the reference's file (a nested reference's own file, picked as Edit Reference picks one), which the app opens in a tab of its own as File › Open opens a `.dxf` or `.dwg` file (a tab opened from it already comes forward). Refused in words when the file is not found (`The drawing file of site, plans/site.dxf, is not found.`) or is no drawing file.
