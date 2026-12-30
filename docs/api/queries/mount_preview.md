# `mount_preview`

Shows a component before it is inserted: its name and mount frames and, with a mount, where the placement would put it and the joint it would make, or why it is refused. Nothing changes.

A query of [Mount frames](../topics/mount-frames.md). Asked as `{"query": "mount_preview", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `insert_component` |  |  |  |  | 's fields (`link`, `name`, `transform` taken, not used; `show_origins` taken, not used; `parameters` and `config` configure the part as the insert does, so that its frames, their cells and its shape follow the options) |
| `looks` |  |  |  |  | (true: also what its bodies show, [What a placed part shows](../topics/placing-on-a-hole-frame.md#what-a-placed-part-shows)) |
| `sizes` |  |  |  |  | (true: also `sizes`, the frames whose size a hole can choose, [Placing on a hole frame](../topics/placing-on-a-hole-frame.md)) |
| `modeled_threads` |  |  |  |  | (a library's component: as the insert has it, [Modeled Threads](../topics/modeled-threads-of-a-library-component.md)) |
| `properties` | value | mm³ |  |  | (true: also `volume`, of its bodies together, mm³) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "library": {
    "component": "iso4762",
    "config": "M5x20",
    "id": "mitcad-parts"
  },
  "query": "mount_preview",
  "sizes": true
}
```

```json
{
  "library": {
    "component": "brick",
    "id": "test-looks",
    "rev": "v1.0.0",
    "url": "..."
  },
  "looks": true,
  "parameters": {
    "Finish": "'brass'"
  },
  "query": "mount_preview"
}
```

```json
{
  "library": {
    "component": "iso4762",
    "config": "M6x20",
    "id": "mitcad-parts"
  },
  "modeled_threads": true,
  "properties": true,
  "query": "mount_preview"
}
```

## Result

the part's `name` and `frames` (each `frame` in the part's coordinates, in those options; a grid's `system` and a foot's `systems`); with `mount` what the placement would do: `frame` (with `frame_choice`, why it was taken, when that was asked for: [The frame that fits](../topics/the-frame-that-fits.md)), `kind`, `joint`, `target` (`occurrence`, `path`, `geometry`, `frame_override` and `name`: side `b`), `at` (where the frame goes, in the design), `placement` (rows, in the active component), `world` (4x4, in the design), `grid` (a foot's: `feature`, `occurrence`, `path`, `pitch`, `cells`, `cell`, `footprint`, `turns`, `covers`: its cells, `height`: the grid's free height (the number its value gives now) or null, `part_height`: how high the part reaches above its foot, its foot's `height` or measured, or null), `edge` (an edge placement, [Edge to edge](../topics/mount-frames.md#edge-to-edge); null for any other), `zones` (a foot aimed at a grid, also when refused: [A foot's cells and the grid's zones](../topics/mount-frames.md#a-foots-cells-and-the-grids-zones)), or `problems` with the refusal (a part too tall for the grid's `height` too); with `modeled_threads` `cosmetic_threads` and `cosmetic_threads_message`; nothing changes

## Refusals and errors

- A groove of another standard is refused in words, so is `flip`.
- A value that is not refuses the command (`mount: a grid's cells along x must be a whole number, got 2.5: use floor(…) or round(…) for a whole number`, `mount: the height is a length above 0`) and, when a parameter change brings it in, fails the joint origin with that message.
- Everything that reads a frame takes the numbers its values give now: `mount_frames`, `mount_preview` and a placement on a grid (a grid that a parameter grows takes parts on its new cells, the parts on it keep theirs; a grid's `height` that a parameter lowers refuses the next part too tall for it, the parts on it stay), an inserted part's frames (the source's values with its row or options, written into its joint origins as numbers when they are made or read again) and the library's `mounts` and `library_check` (the design's parameters as saved).
- `mount_frames` is class `model`, `mount_preview` `file IO` (it reads the part as `insert_component` does); with `library` (and no `path`, `base`, `copy_into_project` or `parts`) both are `model`, as `insert_component`'s: a library not installed is refused.
- the part's `name` and `frames` (each `frame` in the part's coordinates, in those options; a grid's `system` and a foot's `systems`); with `mount` what the placement would do: `frame` (with `frame_choice`, why it was taken, when that was asked for: [The frame that fits](../topics/the-frame-that-fits.md)), `kind`, `joint`, `target` (`occurrence`, `path`, `geometry`, `frame_override` and `name`: side `b`), `at` (where the frame goes, in the design), `placement` (rows, in the active component), `world` (4x4, in the design), `grid` (a foot's: `feature`, `occurrence`, `path`, `pitch`, `cells`, `cell`, `footprint`, `turns`, `covers`: its cells, `height`: the grid's free height (the number its value gives now) or null, `part_height`: how high the part reaches above its foot, its foot's `height` or measured, or null), `edge` (an edge placement, [Edge to edge](../topics/mount-frames.md#edge-to-edge); null for any other), `zones` (a foot aimed at a grid, also when refused: [A foot's cells and the grid's zones](../topics/mount-frames.md#a-foots-cells-and-the-grids-zones)), or `problems` with the refusal (a part too tall for the grid's `height` too); with `modeled_threads` `cosmetic_threads` and `cosmetic_threads_message`; nothing changes
- Shows a component before it is inserted: its name and mount frames and, with a mount, where the placement would put it and the joint it would make, or why it is refused.

## In the reference

`standard` is one of the feature's; `size` (the ring's or the key's size) and `length` (a key's only) are optional. A part placed `at` any face of a groove, an edge of one or its frame `groove` is placed on that frame: a ring against the far wall, on the axis; a key on the keyway's bottom, x along the axis. Inserted with `link`, the options named are bound to the groove's own parameters (`"Size": "ring_size1"`), so the part follows the groove when the shaft changes; an option given in `parameters` stays as given, and a copy keeps the design's own values. Without `frame`, the frame made for the groove's standard is taken. `size` `by_diameter` ([Placing on a hole frame](../topics/placing-on-a-hole-frame.md)) changes nothing there: the groove gives the size. A groove of another standard is refused in words, so is `flip`. A part without such a frame, and a groove without a standard (`custom`), are placed as on any other face. The plan (`mount_preview`, `insert_component`'s `mount`) gives `groove`: `feature`, `name`, `standard`, `size` and `length` (mm; null without that option), or null elsewhere; the preview shows the part in the groove's size.

A number stays a number (in the file too, `[3, 2]`); an expression becomes a parameter of the joint origin (`cells_x`, `cells_y`, `pitch_x`, `height`, ...; unitless for the counts, mm for the pitch and the height) as its `offset` does, and the feature query and the file give its name. The values are read with the parameters at each recompute: cells and a footprint are whole numbers of 1 to 10000, a pitch and a height lengths above 0. A value that is not refuses the command (`mount: a grid's cells along x must be a whole number, got 2.5: use floor(…) or round(…) for a whole number`, `mount: the height is a length above 0`) and, when a parameter change brings it in, fails the joint origin with that message. Everything that reads a frame takes the numbers its values give now: `mount_frames`, `mount_preview` and a placement on a grid (a grid that a parameter grows takes parts on its new cells, the parts on it keep theirs; a grid's `height` that a parameter lowers refuses the next part too tall for it, the parts on it stay), an inserted part's frames (the source's values with its row or options, written into its joint origins as numbers when they are made or read again) and the library's `mounts` and `library_check` (the design's parameters as saved).

`analysis_shape` with `{"shape": "mount_preview", ...}` and the same fields gives the part's bodies where the placement puts them, in the design's coordinates; without `mount` where `insert_component` without `mount` and `transform` drops the part in, at the active component's origin (Place Component's preview before a pick). `mount_frames` is class `model`, `mount_preview` `file IO` (it reads the part as `insert_component` does); with `library` (and no `path`, `base`, `copy_into_project` or `parts`) both are `model`, as `insert_component`'s: a library not installed is refused.

## Also described in

- [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries)
- [Gap: a threaded end in an ordinary body](../topics/gap-a-threaded-end-in-an-ordinary-body.md)
- [Mount frames](../topics/mount-frames.md)
- [Mount frames › Systems](../topics/mount-frames.md#systems)
- [Mount frames › Edge to edge](../topics/mount-frames.md#edge-to-edge)
- [Mount frames › Origins of inserted components](../topics/mount-frames.md#origins-of-inserted-components)
- [Mount frames › A foot's cells and the grid's zones](../topics/mount-frames.md#a-foots-cells-and-the-grids-zones)
- [Placing on a hole frame](../topics/placing-on-a-hole-frame.md)
- [Placing on a hole frame › What a placed part shows](../topics/placing-on-a-hole-frame.md#what-a-placed-part-shows)
- [Threaded ends](../topics/threaded-ends.md)
- [Modeled Threads of a library component](../topics/modeled-threads-of-a-library-component.md)
- [The frame that fits](../topics/the-frame-that-fits.md)
- [Pipe ends](../topics/pipe-ends.md)
- [Frames in flexible occurrences](../topics/frames-in-flexible-occurrences.md)
- [Piping](../topics/piping.md)
