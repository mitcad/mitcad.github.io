# `mount_preview`

Shows a component before it is inserted: its name and mount frames and, with a mount, where the placement would put it and the joint it would make, or why it is refused. Nothing changes.

A query of [Mount frames](../topics/mount-frames.md). Asked as `{"query": "mount_preview", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `insert_component` |  |  |  |  | 's fields (`link`, `name`, `transform` taken, not used; `parameters` and `config` configure the part as the insert does, so that its frames, their cells and its shape follow the options) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

the part's `name` and `frames` (each `frame` in the part's coordinates, in those options); with `mount` what the placement would do: `frame`, `kind`, `joint`, `target` (`occurrence`, `path`, `geometry`, `frame_override` and `name`: side `b`), `at` (where the frame goes, in the design), `placement` (rows, in the active component), `world` (4x4, in the design), `grid` (a foot's: `feature`, `occurrence`, `path`, `pitch`, `cells`, `cell`, `footprint`, `turns`, `covers`: its cells, `height`: the grid's free height (the number its value gives now) or null, `part_height`: how high the part reaches above its foot, its foot's `height` or measured, or null), or `problems` with the refusal (a part too tall for the grid's `height` too); nothing changes

## Refusals and errors

- A value that is not refuses the command (`mount: a grid's cells along x must be a whole number, got 2.5: use floor(…) or round(…) for a whole number`, `mount: the height is a length above 0`) and, when a parameter change brings it in, fails the joint origin with that message.
- Everything that reads a frame takes the numbers its values give now: `mount_frames`, `mount_preview` and a placement on a grid (a grid that a parameter grows takes parts on its new cells, the parts on it keep theirs; a grid's `height` that a parameter lowers refuses the next part too tall for it, the parts on it stay), an inserted part's frames (the source's values with its row or options, written into its joint origins as numbers when they are made or read again) and the library's `mounts` and `library_check` (the design's parameters as saved).
- the part's `name` and `frames` (each `frame` in the part's coordinates, in those options); with `mount` what the placement would do: `frame`, `kind`, `joint`, `target` (`occurrence`, `path`, `geometry`, `frame_override` and `name`: side `b`), `at` (where the frame goes, in the design), `placement` (rows, in the active component), `world` (4x4, in the design), `grid` (a foot's: `feature`, `occurrence`, `path`, `pitch`, `cells`, `cell`, `footprint`, `turns`, `covers`: its cells, `height`: the grid's free height (the number its value gives now) or null, `part_height`: how high the part reaches above its foot, its foot's `height` or measured, or null), or `problems` with the refusal (a part too tall for the grid's `height` too); nothing changes
- Shows a component before it is inserted: its name and mount frames and, with a mount, where the placement would put it and the joint it would make, or why it is refused.

## In the reference

A number stays a number (in the file too, `[3, 2]`, as before); an expression becomes a parameter of the joint origin (`cells_x`, `cells_y`, `pitch_x`, `height`, ...; unitless for the counts, mm for the pitch and the height) as its `offset` does, and the feature query and the file give its name. The values are read with the parameters at each recompute: cells and a footprint are whole numbers of 1 to 10000, a pitch and a height lengths above 0. A value that is not refuses the command (`mount: a grid's cells along x must be a whole number, got 2.5: use floor(…) or round(…) for a whole number`, `mount: the height is a length above 0`) and, when a parameter change brings it in, fails the joint origin with that message. Everything that reads a frame takes the numbers its values give now: `mount_frames`, `mount_preview` and a placement on a grid (a grid that a parameter grows takes parts on its new cells, the parts on it keep theirs; a grid's `height` that a parameter lowers refuses the next part too tall for it, the parts on it stay), an inserted part's frames (the source's values with its row or options, written into its joint origins as numbers when they are made or read again) and the library's `mounts` and `library_check` (the design's parameters as saved).

`analysis_shape` with `{"shape": "mount_preview", ...}` and the same fields gives the part's bodies where the placement puts them, in the design's coordinates; without `mount` where `insert_component` without `mount` and `transform` drops the part in, at the active component's origin (Place Component's preview before a pick). `mount_frames` is class `model`, `mount_preview` `file IO` (it reads the part as `insert_component` does); with `library` both are `model`, as `insert_component`'s.

## Also described in

- [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries)
- [Systems on mount frames and grid boards edge to edge](../topics/systems-on-mount-frames-and-grid-boards-edge-to-edge.md)
- [Mount frames](../topics/mount-frames.md)
