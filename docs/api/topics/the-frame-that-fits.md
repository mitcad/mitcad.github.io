# The frame that fits

A component with several mount frames, a press end and a threaded end, goes in by the one that fits what was picked when the placement asks for it with `frame_choice` `"fit"` instead of naming a `frame` (`insert_component` and `mount_preview`; Place Component's Mount Frame *Automatic* asks so). Without `frame` and `frame_choice` the first frame is used.

```json
{"query": "mount_preview", "library": {"id": "test-fittings", "component": "fitting", "config": "22 x 3/4"},
 "mount": {"frame_choice": "fit", "size": "by_hole",
           "at": {"occurrence": "Elbow:1", "geometry": {"body": "F1.b0", "edge": "E{F2:side0|F2:top}"}, "toward": [0, 0, 1]}}}
→ {"frame": "end_b", "frame_choice": {"by": "thread", "thread": "G 1", "diameter": 30.291,
   "place": {"body": "F1.b0", "edge": "E{F2:top|F3:hole0.wall}"}}, "size": {"config": "22 x 1", "…": "…"}, "…": "…"}
```

**The order.** What the target alone decides goes first, as without `frame_choice`: a shaft groove's frame, the edge frames of [boards edge to edge](../topics/mount-frames.md#edge-to-edge), a foot on a grid or on a flat face. Then every frame is compared with what the pick offers, and the first of these is taken:

| `by` | The frame |
|---|---|
| `thread` | a threaded end whose thread goes with the thread there: an outside one into a hole, an inside one onto a pipe's end |
| `diameter` | an end that fits by its diameter: a `shaft` into a hole, a `hole` onto a round end, a threaded end where there is no thread |
| `kind` | the first frame of a kind that goes on what was picked. At a thread the first threaded end of the side that goes there, though its size does not fit: `size_problem` then says so |
| `first` | none goes there: the component's first frame, and the placement is refused as before |

"Fits" is judged as [the size by the hole](../topics/placing-on-a-hole-frame.md): in the size the component has or, with `size` `"by_hole"` or `"by_diameter"`, in any size it has. A size it has goes before another, then the side that was picked before the other one, and of equal ends (a nipple's) the first in the component's order. For the frames in `size_kept`, and without `size`, only the size it has counts. The size is chosen for the frame taken.

**What a pick offers.** The end of a collar, a pipe or a nipple is a ring with a round outside and a hole on one axis. A pick on its outer edge, its outer round face, its flat face, the hole's rim or its wall offers both sides, the one picked first. The two are one end when nothing goes on over either of them and they end within the ring's width of each other, so that a chamfer or a countersink changes nothing, and a flange under a neck is no end. The way out of a round outside is its own, whatever side it is seen from. When a thread took the only round face of the other side, the component's own `hole` or `shaft` frame at that end is used. Of a thread that is only a shape, its diameter counts.

A mount frame that is picked, by `at.frame` or as its joint origin, offers its own thread, diameter and kind, and nothing else.

A component that is taken for the other side stands as if that had been picked: on the hole's axis, to its shoulder, with its gap; the joint is on the hole's rim.

**The answer.** `frame` has the name of the frame taken, and the placed component's joint is on that frame; the wish is not kept. Replace Component, Edit Joint and Mount Component keep the frame there is. `frame_choice` says why it was taken:

| Field of `frame_choice` | Value |
|---|---|
| `by` | `thread`, `diameter`, `kind` or `first`, as above |
| `thread` | the thread there that the end goes with (`G 1`), by `thread` only |
| `diameter` | the diameter of the hole or the round end there, mm; left out where it is not known, and by `kind` and `first` |
| `place` | the geometry the component goes on, when that is the other side of what was picked: the hole's rim (`target.geometry` has it too). Left out otherwise |

A size that a person set and that does not fit gives one of these as `size_problem`, for a hole or a `round end`: `Fitting in this size does not fit the hole's thread G 1`, `Fitting in this size does not fit the hole, which is 30.3 mm in diameter`.
