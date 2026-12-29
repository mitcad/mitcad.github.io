# CAM: Thread Milling

A Thread Milling cuts a thread in drilled holes or on round bosses with a thread mill going round on the thread's helix, in passes of growing depth.

```json
{"cmd": "cam_operation_add", "setup": 1, "operation": {
  "kind": {"type": "thread_mill"}, "tool": 7,
  "inputs": [{"kind": "point", "at": {"body": "F1.b0", "face": "F2:hole0.wall"}}]}}
```

## A Thread Milling's kind

- The thread, one of:
  - nothing: the one the design has on the picked holes or bosses (its size, hand, start and depth; [The threads CAM reads from the design](../topics/the-threads-cam-reads-from-the-design.md));
  - `thread` `{standard, designation}`: a size of the thread table (`thread_sizes`);
  - `diameter` (the major diameter) and `pitch`, with `starts` (1).
- `side` `inside` or `outside`; left out: outside when the pick is a boss's wall, else inside. `left_hand` true or false; left out: the hole's own thread's hand, else right.
- `depth` (a length on the radius): left out, what Turn Threading cuts for the thread and the cutter (`cam_thread_standard`). `tip_radius`: a partial-profile cutter's, in place of the tool's.
- `passes` (1 to 50; left out: by the stock's material and the tool's diameter), `constant_area` (each pass cuts as much instead of going in as deep), `spring_passes`.
- `break_through` (a length): how far a through hole's thread goes on; left out: a pitch.
- `holes`: more holes by a rule, as a Drill's ([Hole Selection on Drill](../topics/cam-drill-and-holes.md#hole-selection-on-drill)); `same_thread` takes the holes tapped alike.
- `already_drilled`: the holes, or the room round the bosses, are there though no earlier operation of the setup cuts them.
- Of the operation's own fields it uses `depths` `top` and `bottom`, `heights`, `stock_to_leave` (the Allowance on the depth, less than 0 for a looser thread) and `direction`. It has no `step_down` or `stepover`.
- The tool is a `thread_mill`: with a `pitch` its rows of teeth cut that many threads a turn. The spindle turns the way its `left_hand` says.

Inputs are a Helical Bore's ([its holes](../topics/cam-helical-bore.md#a-helical-bores-holes-and-their-bottoms)) and round bosses' walls, not both in one operation.

## A Thread Milling's worked out values

`cam_operation_auto` gives `thread_name` `{value, source, inside, left_hand}` (`source` `model`, `table` or `set`), `thread_diameter`, `thread_crest` (the diameter it starts from) and `thread_pitch`, `thread_depth` (`thread` or `set`), `thread_passes` `{value, each, source}` (`material` or `set`) and `bottom` (`thread`, `set`, or `{min, max, source: "picks_by_hole"}`).

## What a Thread Milling refuses

- A pick without a thread when none is given (a copy at another size that no size of its thread's series suits says so), holes of different threads, holes and bosses together, a taper pipe thread.
- A tool that is no thread mill, one as wide as the hole, one whose rows are of another pitch, one that sticks out less than the thread is deep, and one whose shank is as wide as the hole, or wider than the thread mill, and starts above less than that depth.
- Holes not drilled, or a boss's surroundings not cut, by the setup's operations before it, unless `already_drilled`.
- A narrower step above the thread, a round edge or a sketch circle without `depths.bottom`, a lathe setup.

The operation's `notes` tell of a cutter's angle that is not the thread's, a hole or boss far from the thread's size, and a shank that can rub on the thread.
