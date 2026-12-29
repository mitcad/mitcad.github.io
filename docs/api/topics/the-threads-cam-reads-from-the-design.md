# The threads CAM reads from the design

CAM takes the threads of a setup's bodies from the resolver of the `interference` and `threads` queries, by body and face: a Hole feature's or a Thread feature's, cosmetic or modelled, of this design, of a linked one or of a library part, on the copies patterns and mirrors made and on machined occurrences. On a copy at another size it is the size of the thread's series that suits the copy. They are read once for each revision of the design. That resolver takes a modelled thread of this design along with its wall's history: the moves, scales and joins of the bodies it was on since, so Threading and Thread Milling take it from a picked face there too. It leaves out the modelled threads of a pattern's copies at another size and of faces that a pattern put a Thread feature on by their places; `cam_holes` reads those by the wall's name.

- `cam_holes`: a hole's or a boss's `thread` is the one on its drilled wall (a boss's largest). Another step's is in that step, `steps[].thread`, the same fields. A copy whose original has a thread and that has none itself tells why in `thread_problem`, in words.
- `cam_turn_face` adds `thread` when the model has one on the face: `{standard, designation (both null for a size of its own), words ("M20x1.5 LH"), pitch, diameter (the crest: the major diameter outside, the minor inside), hand: right|left, inside, starts, modelled, z_start, z_end}`, its own ends in the work's Z. Of a modelled thread the answer's own `z_start`, `z_end` and `diameter` are the thread's.
- `thread_notice` of an operation of `cam_setups` and `cam_operations`, and among the `values` of `cam_operation_auto`: a `turn_thread` or a `thread_mill` whose thread is not the one the model has on its picks. `{message, changes}`; `changes` go to `cam_operation_edit` as they are and take the model's thread. They are left out where the operation cannot cut it (Threading and a thread of several starts). A fit is no difference: a typed diameter within 0.35 of the pitch. `cam_post` lists the message among its `warnings`.
- `holes_notice` of an operation: a Hole Selection by `same_thread` that was saved by an earlier version, which did not read these threads, and finds other holes now: `{message, before, after}`, the numbers of its holes, until `cam_generate` has computed it. The file keeps `threads_told` on an operation that has nothing to tell.
- `cam_setup_sheet` writes under an operation's name the threads it cuts: a tap's holes', a Thread Milling's and a Threading's.
- An operation that reads a thread is out of date when the thread changes: a Hole feature's, a Thread feature's, or a linked design's after `update_link`.
- The `threads` query gives a modelled thread that was measured before it was cut its `wall`: the two ends of the bore or the shaft on its axis.

```json
{"query": "cam_operation_auto", "setup": 1, "operation": 4, "changes": {}}
```

```json
{"values": {"thread_notice": {
  "message": "The thread is M20x2 in the operation and M20x1.5 in the model.",
  "changes": {"kind": {"type": "turn_thread", "side": "outside", "pitch": 1.5, "diameter": 20,
    "thread": {"standard": "iso_metric", "designation": "M20x1.5"}}, "spindle": "cw"}}}}
```
