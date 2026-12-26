# Threaded ends

A `shaft` or a `hole` mount frame ([Mount frames](../topics/mount-frames.md)) may say that it is on a thread: `mount.thread`. A joint of an outside and an inside threaded end then stands by both of them ([Gap: joints of threaded ends](../topics/gap-joints-of-threaded-ends.md)). A threaded end placed in a hole, or on a round end, of an ordinary body stands with its shoulder at the rim as well ([Gap: a threaded end in an ordinary body](../topics/gap-a-threaded-end-in-an-ordinary-body.md)). A frame without it is as before.

```json
{"type": "joint_origin", "geometry": "F2", "flip": true,
 "mount": {"name": "end", "kind": "shaft",
           "thread": {"side": "outside", "features": ["F4", "F5"], "length": "Usable", "shoulder": "-L", "gap": "Gap"}}}
{"type": "joint_origin", "geometry": "xy", "offset": "H - Depth",
 "mount": {"name": "port", "kind": "hole",
           "thread": {"side": "inside", "designation": "Thread", "length": "Depth", "rim": "Depth"}}}
```

| Field of `thread` | Value |
|---|---|
| `side` | `outside` (a `shaft` frame) or `inside` (a `hole` frame); a `face` frame takes either, `grid` and `foot` none |
| `features` | thread features or tapped holes of the design, the thread's size read from the first that is not suppressed: a part with one per size gives its row's. Not together with a size of its own. Discard History leaves the size it had in place of them |
| `designation`, `standard` | the thread's size (`R 1/2`, `M10x1.5`), a text or a text parameter; without `standard` (as a [thread](../topics/feature-definitions.md#thread)'s) the first standard that has it |
| `major`, `pitch` | instead of a designation, a size of no table, mm; `standard` is the one its profile follows |
| `right_handed`, `starts` | default true and 1; with `features` the feature's |
| `length` | the usable length of the thread, above 0; required |
| `shoulder` | an outside end's shoulder, along the frame's z. Without one (a pipe's cut thread) the end goes in by the smaller of the two usable lengths |
| `rim` | an inside end's rim, along the frame's z; at the frame's origin when left out |
| `through` | an inside thread open at its far end (a nut's): an outside end may come out of it |
| `gap` | how far a joint leaves the shoulder off the rim when it gives no Gap of its own, 0 or more |

- **Along the frame's z**, which points out of the part on both sides: a frame at the free end of a 13 mm thread has its `shoulder` at -13, one at the end of a thread 15 mm deep its `rim` at 15.
- **Every value** of `length`, `shoulder`, `rim`, `gap`, `major`, `pitch` and `designation` is a number or a text, or a parameter or an expression of them, so each row of a table has its own.
- `mount_frames` lists a frame's `thread` evaluated: `side`, `designation`, `standard`, `major_diameter`, `pitch`, `length`, `shoulder` (null without one) or `rim`, and `gap` when it gives one; for an occurrence with the values of its row. `mount_preview` and `insert_component`'s `mount` give `threads` where two threaded ends meet, as `joint_gap` does; the placement is at the default gap.
- A library's `mounts` have the same `thread`, its values as numbers with the parameters as saved (*Threaded ends*).
- Refused in words, such as `the usable length of the thread is a length above 0`, `an outside thread has no rim: give its shoulder`, `the gap of a threaded end is 0 or more`, `a feature a threaded end takes its size from has no thread` and `no thread standard has the size …`.
