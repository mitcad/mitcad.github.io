# `mount_frames`

Lists the mount frames of a component and of the components placed in it, at the timeline marker.

A query of [Mount frames](../topics/mount-frames.md). Asked as `{"query": "mount_frames", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` |  |  |  |  | (a path from the active component; empty: its own) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "occurrence": "O1",
  "query": "mount_frames"
}
```

## Result

`component`, `frames`: the mount frames at the marker of the component the path ends in and of those placed in it, each `name`, `kind`, `joint`, `pitch`, `cells`, `footprint`, `height` (when given; the number its value gives now), `system` (a grid's) or `systems` (a foot's), as the names they are now, `feature`, `occurrence` (its path name), `path`, `frame` (`{origin, x_axis, y_axis, z_axis}` in the design; inside a flexible occurrence where its joints stand now, [Frames in flexible occurrences](../topics/frames-in-flexible-occurrences.md))

## Refusals and errors

- A value that is not refuses the command (`mount: a grid's cells along x must be a whole number, got 2.5: use floor(…) or round(…) for a whole number`, `mount: the height is a length above 0`) and, when a parameter change brings it in, fails the joint origin with that message.
- Everything that reads a frame takes the numbers its values give now: `mount_frames`, `mount_preview` and a placement on a grid (a grid that a parameter grows takes parts on its new cells, the parts on it keep theirs; a grid's `height` that a parameter lowers refuses the next part too tall for it, the parts on it stay), an inserted part's frames (the source's values with its row or options, written into its joint origins as numbers when they are made or read again) and the library's `mounts` and `library_check` (the design's parameters as saved).
- `mount_frames` is class `model`, `mount_preview` `file IO` (it reads the part as `insert_component` does); with `library` (and no `path`, `base`, `copy_into_project` or `parts`) both are `model`, as `insert_component`'s: a library not installed is refused.

## In the reference

A number stays a number (in the file too, `[3, 2]`); an expression becomes a parameter of the joint origin (`cells_x`, `cells_y`, `pitch_x`, `height`, ...; unitless for the counts, mm for the pitch and the height) as its `offset` does, and the feature query and the file give its name. The values are read with the parameters at each recompute: cells and a footprint are whole numbers of 1 to 10000, a pitch and a height lengths above 0. A value that is not refuses the command (`mount: a grid's cells along x must be a whole number, got 2.5: use floor(…) or round(…) for a whole number`, `mount: the height is a length above 0`) and, when a parameter change brings it in, fails the joint origin with that message. Everything that reads a frame takes the numbers its values give now: `mount_frames`, `mount_preview` and a placement on a grid (a grid that a parameter grows takes parts on its new cells, the parts on it keep theirs; a grid's `height` that a parameter lowers refuses the next part too tall for it, the parts on it stay), an inserted part's frames (the source's values with its row or options, written into its joint origins as numbers when they are made or read again) and the library's `mounts` and `library_check` (the design's parameters as saved).

`analysis_shape` with `{"shape": "mount_preview", ...}` and the same fields gives the part's bodies where the placement puts them, in the design's coordinates; without `mount` where `insert_component` without `mount` and `transform` drops the part in, at the active component's origin (Place Component's preview before a pick). `mount_frames` is class `model`, `mount_preview` `file IO` (it reads the part as `insert_component` does); with `library` (and no `path`, `base`, `copy_into_project` or `parts`) both are `model`, as `insert_component`'s: a library not installed is refused.

## Also described in

- [Component libraries › Library designs of several parts](../topics/component-libraries.md#library-designs-of-several-parts)
- [Mount frames](../topics/mount-frames.md)
- [Mount frames › Systems](../topics/mount-frames.md#systems)
- [Placing on a hole frame](../topics/placing-on-a-hole-frame.md)
- [Threaded ends](../topics/threaded-ends.md)
- [Pipe ends](../topics/pipe-ends.md)
- [Frames in flexible occurrences](../topics/frames-in-flexible-occurrences.md)
