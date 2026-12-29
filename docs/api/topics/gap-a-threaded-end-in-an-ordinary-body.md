# Gap: a threaded end in an ordinary body

A threaded end ([Threaded ends](../topics/threaded-ends.md)) needs no threaded end on the other side. Placed by `insert_component`'s `mount` in a hole of an ordinary body, or an inside end on a pipe's end or a stub of one, it goes in until its **shoulder** stands at the hole's rim plus the **gap**, its own default. The joint has a Gap as a joint of two threaded ends has, and holds it at each recompute, when the hole or the size changes:

- The placement writes `thread_end` into the `frame_override` of the body's side. There the joint reads the hole's or the round end's wall anew each time: its thread, when the wall has one (a tapped hole or a thread feature, in a linked component too), with the wall's length and rim, in a body scaled after its thread at [the size it has there](../topics/the-thread-of-a-body-scaled-after-it.md); else its diameter.
- A hole without a thread takes the end when its diameter is the thread's bore or outside diameter, or lies between them; a round end without a thread takes an inside end the same way. When the end is placed in a wall of another diameter, the joint stands at the picked rim, as a pin's does.
- The rim is where the wall ends, a countersink or a chamfer over it included: the shoulder stands on the face around it.
- An outside end **without a shoulder** goes in by the smaller of the two usable lengths, and in a hole that is open at its far end and has no thread by its own.
- A frame without `thread`, a pin's and a screw's stand at the hole's rim as before, and so does every joint without `thread_end`.

`threads` of the `joints` query, `joint_gap`, `mount_preview` and `insert_component` are as for two threaded ends. A body's side can have these notes besides those of the table above:

| `note` | When |
|---|---|
| `diameter` | the hole or the round end has no thread, and its diameter no longer takes this one |
| `floor` | the end reaches the bottom of a hole that is not open at its far end |
| `out` | the gap is as large as the length of the end, so that it no longer goes in |

```json
{"kind": "rigid", "a": {"occurrence": "Nipple:1", "geometry": "F6"},
 "b": {"geometry": {"body": "F1.b0", "face": "F2:side0"},
       "frame_override": {"origin": [0, 0, 20], "z_axis": [0, 0, 1], "thread_end": true}},
 "flip": true, "gap": 2}
```
