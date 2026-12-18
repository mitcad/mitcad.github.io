# `cam_playback`

Gives the stock of a milling setup's program at any place (moves cut and the share of the next), forwards or backwards, from a session the model keeps: a new session's grid, stock, part and findings, then only the heights changed since the last answer, without changing the design.

A query of [CAM: machine libraries edited in place and tool tables](../topics/cam-machine-libraries-edited-in-place-and-tool-tables.md). Asked as `{"query": "cam_playback", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  |  |
| `at` |  |  |  |  | (`{done, fraction}`: moves of the program cut and the share of the next; the end when left out) |
| `session` |  |  |  |  | (the one the caller has) |
| `operations` |  |  |  | no | (ids: some of the setup's, as `cam_post`; a session of their own) and `start` (`earlier`, the default: from the stock the operations left out before the last one chosen leave, as Post takes them as… |
| `resolution` |  |  |  |  |  |
| `max_nodes` |  |  |  |  | `tolerance` as `cam_simulate` |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

A new session (`session` left out, not the model's, or the design changed): `{session, full: true, setup, work, grid, moves, operations: [{id, name, first, moves}], initial, heights, part, remaining, rapid_cuts (with `index`, the move's in the program), removed, keyframes: {count, interval, bytes}, at, tip}`; within it `{session, full: false, runs, at, tip}`, `runs` the nodes changed since its last answer (`0, -n` for unchanged). The stock is what a straight run to the place cuts, bit for bit; the session is built once (keyframes every 32 moves within 256 MB), reports progress and stops on cancel (docs/cam.md "Simulation playback"). A lathe setup (two axes, as `cam_timeline`): `turning: true`, `section` (the nodes' Z), `initial` and `heights` as `{inner, outer}` radii runs, `runs` the same way, `left`, `left_at`, `gouges`, `rapid_cuts` (`{message, operation, at}`), `zones` and `turret` per operation as `cam_simulate`; the end is `cam_simulate`'s turned stock to the bit

## Also described in

- [CAM: toolpath patterns (PT1)](../topics/cam-toolpath-patterns-pt1.md)
- [CAM: a turning tool's insert and holder](../topics/cam-a-turning-tools-insert-and-holder.md)
- [CAM: the post gate (H8)](../topics/cam-the-post-gate-h8.md)
