# CAM: toolpath patterns and Sort by Tool

## Toolpath patterns

`cam_setup_edit`'s `patterns` (a mill setup's, all of them; `[]` clears them): runs of the setup's operations cut again at more places of its work XY, several parts from one program. Each:

- `name` ("Pattern"); `operations` (ids; they must stand together in the setup's list and are cut in its order; an operation is in one pattern only);
- `kind` `{"type": "linear", "direction": [x, y] (default [1, 0]), "count" (default 2), "spacing"}` or `{"type": "grid", …, "direction2" (default [0, 1]), "count2", "spacing2"}` (directions not along each other; at most 1000 a direction, 10 000 copies; a spacing more than zero, at most 100 m; left out: the stock's size along the direction plus 10 mm);
- `order`: `by_operation` (default, Order by Operation: each operation on every copy before the next, one tool change each), `preserve_order` (Preserve Order: every operation on one copy before the next copy) or `by_tool` (Order by Tool: as `by_operation`, the operations sorted by tool first as [Sort by Tool](../topics/cam-toolpath-patterns-and-sort-by-tool.md#sort-by-tool) sorts a setup's, never one ahead of what it depends on);
- `skipped` (copy numbers; copy 1 is the operations as they are; copies are numbered along the first direction, row by row along the second), `suppressed`, `work_offsets`.

Refused on a lathe and on a nest's sheet. A copy of a pattern's operation (`cam_operation_duplicate`) is in the pattern; a deleted operation, or one moved to another setup, leaves it (a pattern left empty goes); a move that splits a pattern's run is refused.

- Only the setup's program makes the copies (an edited operation changes every copy; nothing to regenerate): the post, `cam_simulate`, `cam_playback`, `cam_timeline`, the machine check and the run-alone check all see them. Each copy's operation is named "<name>, copy k of n".
- Between two copies cut with the same tool the tool goes straight up to the safe height, across, and down by the copy's own first move.
- The simulation's stock has a copy of the setup's stock (and the part) at every copy that is cut, on one grid over them all (at most 4 times the nodes, so coarser with many copies).
- Output: shifted coordinates in the setup's work offset; with `work_offsets` copy k is written in G54 + k − 1 (refused past G59, and by posts that change no work offset: Estlcam, MillenniumOS, posts of your own) with copy 1's coordinates, the post going up to the safe height before each change and back to the setup's work offset at the end (the simulation and the checks still place the copies at their spacing). `cam_post`'s `copies` posts some copies only ([CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md)).
- A manual G-code block after a pattern's operation comes after that operation's last copy. A rest machining in a pattern is refused (post, simulation) unless the operations it follows are in the same pattern (its copies would come down into stock never cut).
- `cam_setups` gives each pattern's `count`, `spacings` (worked out) and `copies` (`{number, shift}` as cut) or its `error`, and a `warning` when copies stand closer than the stock's size (their stock overlaps; not refused); `cam_simulate` / `cam_playback` / `cam_timeline` rows and places, and the machine and run-alone findings, carry `copy` for a pattern's operations (a place may name one: `until: {operation, move, copy}`).

## Sort by Tool

`cam_setup_sort_by_tool` sorts a mill setup's operations by tool, as one undo step, so the program changes tools fewer times. It never moves an operation ahead of one it depends on: an earlier operation that cuts where it cuts with another tool (each operation's footprint: the cells of a grid its cutting moves pass over, widened by the tool's radius; rapids left out), the operation a rest machining follows, and an earlier operation of its own tool (their order is kept). Nothing moves past an operation with manual G-code after it, a suppressed operation (its toolpath is not known) or a rest machining of the previous operations (which those are would change). A pattern's operations move together, every copy's cuts in their footprint. Each next operation is the earliest free to go that starts with the tool in the spindle, else the earliest free one, so an order already by tool stays as it is (no undo step). It needs the setup's toolpaths: refused when one fails, and on a lathe setup.

Result: `changed`; `seconds_before` and `seconds_after` (when it changed: the program's run time as `cam_timeline` gives it, before and after); `tool_changes` and `tool_changes_before` (each time the tool is not the one before, the first counted); `kept`: each operation left apart from the others of its tool, with `after` (the operation it stays after) and `why` (`cuts_there`, `rest`, `manual_code`, `suppressed`, `rest_previous`).
