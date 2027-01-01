# `cam_playback`

Gives the stock of a milling setup's program at any place (moves cut and the share of the next), forwards or backwards, from a session the model keeps: a new session's grid, stock, part and findings, then only the heights changed since the last answer, without changing the design.

A query of [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md). Asked as `{"query": "cam_playback", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  |  |
| `at` |  |  |  |  | (`{done, fraction}`: the moves of the program cut and the share of the next; the end when left out) |
| `session` |  |  |  |  | (the one the caller has) |
| `operations` |  |  |  | no | (ids: some of the setup's, as `cam_post` takes them; a session of their own) and `start` (`earlier`, the default: from the stock the operations left out before the last one chosen leave, as Post… |
| `after` |  |  |  |  | (ids, as `cam_post`), the first answer's `selection` `{operations, start, earlier, earlier_cut}` |
| `resolution` |  |  |  |  |  |
| `max_nodes` |  |  |  |  | `tolerance` as `cam_simulate` takes them |
| `per_mm` |  |  |  |  | (a milling setup: the units a millimetre `heights` and `runs` are given in, 1 to 1000000; 1000, micrometres, when left out; `initial` is always in micrometres) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "at": {
    "done": 120,
    "fraction": 0.5
  },
  "query": "cam_playback",
  "setup": 1
}
```

## Result

A new session (`session` left out, not the model's, or the design changed): `{session, full: true, setup, work, grid, moves, operations: [{id, name, first, moves}], initial, heights, part, remaining, rapid_cuts (with `index`, the move's in the program), loose_pieces (as `cam_simulate`'s, with `index`, the last move of the operation that frees the piece; not among `problems`, they hold no post), removed, keyframes: {count, interval, bytes}, at, tip}`; within it `{session, full: false, runs, at, tip}`, `runs` the nodes changed since its last answer (`0, -n` for unchanged). The stock is what a straight run to the place cuts, bit for bit; the session is built once (keyframes every 32 moves within 256 MB), reports progress and stops on cancel (docs/cam.md "Simulation playback"). A lathe setup (two axes, as `cam_timeline`): `turning: true`, `section` (the nodes' Z), `initial` and `heights` as `{inner, outer}` radii runs, `runs` the same way, `left`, `left_at`, `gouges`, `rapid_cuts` (`{message, operation, at}`), `zones` and `turret` per operation as `cam_simulate` gives them; the end is `cam_simulate`'s turned stock to the bit. Its `problems` are what the post gate checks ([CAM: the post gate](../topics/cam-posts-machines-and-tool-libraries.md#cam-the-post-gate))

## Also described in

- [CAM: Deburr](../topics/cam-deburr.md)
- [CAM: toolpath patterns and Sort by Tool › Toolpath patterns](../topics/cam-toolpath-patterns-and-sort-by-tool.md#toolpath-patterns)
- [CAM: posts, machines and tool libraries › CAM: Post Process of chosen operations](../topics/cam-posts-machines-and-tool-libraries.md#cam-post-process-of-chosen-operations)
- [CAM: posts, machines and tool libraries › CAM: Split output by tool](../topics/cam-posts-machines-and-tool-libraries.md#cam-split-output-by-tool)
- [CAM: posts, machines and tool libraries › CAM: the post gate](../topics/cam-posts-machines-and-tool-libraries.md#cam-the-post-gate)
- [CAM: tool shapes, holders and fixtures](../topics/cam-tool-shapes-holders-and-fixtures.md)
- [CAM: the Sanity Check](../topics/cam-the-sanity-check.md)
