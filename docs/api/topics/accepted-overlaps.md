# Accepted overlaps

Some bodies overlap because they are meant to: a pin pressed into its hole, a seal squeezed in its groove. Such an overlap is accepted by a command and kept with the design. Every [interference](../topics/interference.md) check, kept or not, then lists it apart from the overlaps that are faults, and tells it again when it gets worse.

| Command | Fields | Result |
|---|---|---|
| `accept_overlap` | `pairs`: `a` and `b` of each, a body as the `interference` query takes it (a uid or `{"body", "occurrence"}`); `note` (why it is meant; may be `""`, but an agent must give one); `every` (default false: the two placements given; true: every placement of both bodies); `volume_limit` (percent, default 10), `depth_limit` (mm, default 0.01); `threads` (default true, as the query's) | `accepted`: each overlap accepted, `id`, `names`, `note`, `volume`, `depth`, `volume_limit`, `depth_limit`, `every`; undo step `Accept Overlap` / `Accept 3 Overlaps` |
| `edit_accepted_overlap` | `id`, and any of `note`, `volume_limit`, `depth_limit`; the rest stays | `accepted`, as above; undo step `Edit Accepted Overlap`, none when nothing changes |
| `remove_accepted_overlap` | `ids` | none; undo step `Stop Accepting Overlap` / `Stop Accepting 3 Overlaps` |

```json
{"cmd": "accept_overlap", "pairs": [{"a": "F2.b0", "b": "F4.b0"}], "note": "H7/p6 press fit"}
{"accepted": [{"id": 1, "names": ["Plate", "Pin"], "note": "H7/p6 press fit",
  "volume": 3.141, "depth": 0.02, "volume_limit": 10, "depth_limit": 0.01, "every": false}]}

{"query": "interference"}
{"bodies": 2, "pairs": [], "accepted": [{"a": "F2.b0", "b": "F4.b0", "names": ["Plate", "Pin"],
  "volume": 3.141, "excused_volume": 0, "remaining_volume": 3.141, "kind": "solid",
  "state": "accepted", "depth": 0.02,
  "accepted": {"id": 1, "note": "H7/p6 press fit", "volume": 3.141, "depth": 0.02,
    "volume_limit": 10, "depth_limit": 0.01, "every": false}}]}
```

- **What is accepted** is the overlap of the moment the command runs, which measures it: its volume, its greatest depth and its place. What matching threads share by design is taken off first ([Threaded joints in the interference check](../topics/threaded-joints-in-the-interference-check.md)), so only the rest is accepted; with `"threads": false` the whole overlap is. Bodies that do not overlap, that overlap only where their threads mate, or whose overlap could not be computed are refused.
- **The depth** is the greatest distance from a point of one body's surface inside the other to the other's surface: a pin 0.04 mm wider than its hole goes 0.02 mm deep.
- **The place** is the box of each separate piece of the overlap, in the coordinates of each of the two bodies.
- **An accepted overlap has grown** when its volume is more than `volume_limit` percent larger than accepted, its depth more than `depth_limit` mm deeper, or when it is at another place: the middle of one of its pieces is outside every piece accepted, whatever the limits (a deeper overlap that still covers the middle of the piece accepted may have its own up to `depth_limit` outside it). A smaller overlap stays accepted. A pair that has grown is back in `pairs`, with `grown`: `in` (`volume`, `depth`, `place`: what is past the limits), `depth` (now) and `accepted` (what was accepted). Accepting it again takes the overlap it has now, under the same `id`.
- **By placement.** Without `every` the two bodies are meant where the given occurrences place them, and the overlap must stay at its place on both. With `every` all placements of both count, also those added later, each with the same limits; the overlaps of all the placements given are accepted together (the largest volume and depth, every place), and each overlap must be at an accepted place on one of the two bodies: a dowel pin overlaps at the same place of the pin in every hole of the plate, a seal that slides in its bore at the same place of the seal. A body placed more than once needs its occurrence without `every`. Accepting for every placement replaces what was accepted for single placements of the two.
- **The bodies** are kept by their ids. A new name, a moved component and added features change nothing; Body Transfer, moving, copying and replacing components take the overlaps along as they do a kept check's bodies. A copy of a component with both bodies has the overlap too.
- **A linked design's own** accepted overlaps hold in the design that links it, at each of its placements, with `from` (the linked component's name) in place of `id`: they are changed in their own design. They are taken whenever the linked design is read, and kept with the link. This design's own come first, and an overlap that any of them accepts is accepted.

The query's `accepted` lists the overlaps accepted in the check, each with the pair's fields and `state`:

| `state` | The two bodies |
|---|---|
| `accepted` | overlap, within the limits; `depth` is the depth now |
| `gone` | overlap no longer |
| `threads` | overlap only where their threads mate; the pair is in `pairs` as a threaded joint |
| `uncomputed` | are among the pairs that could not be computed, so are not accepted |
| `broken` | a body is not in the design at the timeline marker, or not placed where it was; it has the name it had |

A check without `bodies` lists all of them; one of chosen bodies those whose two bodies are both checked. `accepted` is there only when there is something to list: a design that accepts none is answered, and written, as before. A pair whose depth or place could not be measured stays in `pairs`, with that in its `diagnostics`.

[Over a motion](../topics/interference-over-a-motion.md) a pair is compared at every position at which its overlap was measured, the largest first. It is accepted when it is within the limits at all of them, and is then neither in `pairs` nor in `overlapping`, nor does it keep the motion from being `clear`. Else it stays there with `grown`, whose `at` is a position where it is past the limits. A seal that slides in its bore moves along one of the two bodies: accept it with `every`. The overlaps that are gone or broken are told by a check without a motion.

Design file: `accepted_overlaps`, and `overlaps` in a component's `link`. The version comparison lists the ones added, deleted and changed.
