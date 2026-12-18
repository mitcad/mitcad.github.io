# BUILD: profiles in parallel

`build_place` with `at.place` `parallel` lays a profile (a part cut to length) along a target profile: their length axes parallel, a long face of the new profile against the outer plane of the target's side picked, so that it rests across the slot opening. The side may be above, below or beside the target: it is the one of the face picked (`at.geometry` a side face of the target, `at.point` where on it) or of the side frame picked (a slot frame, a member's face frame or a side's middle `side_x+`). An end face is refused.

```json
{"cmd": "build_place", "part": {"source": "S2"},
 "at": {"occurrence": "O1", "geometry": {"body": "F3.b0", "face": "F3:part(F2:side(c2))"},
        "point": [3, 10, 120], "place": "parallel",
        "across": "middle", "from": "a", "offset": 0},
 "rotate": "0 deg"}
```

- **Across** (`at.across`): `middle` (the default) centres the new profile's section on the side: on the side's middle between two or more slots (*Across a side with several slots*), else on its only slot or face frame. `slot` puts the section's centre on one slot of the side: the slot frame picked, else the slot nearest `at.point` (the side's first slot without a point). Slots that do not lie in one plane have no middle: the slot picked then.
- **Rotate** (`rotate`, quarter turns) turns the new profile about its length axis; the face that then faces the target is the one in contact. Unturned it rests on its widest face (a section at least as wide along its X as along its Y on its −Y face, else on its −X face: a 20 x 40 on a 40 mm face); 90 degrees on the next face (the 20 mm one of a 20 x 40). Any other angle is refused.
- **Length**: left out, or `{"match": "target"}`, the new part's length is the target's own length parameter (its derived part's length slot uses that parameter), so it follows the target's length; a value is a typed length. A bound length is refused.
- **From and Offset** (`at.from`, `at.offset`) place it along the target as a part on a side is placed (*Side placements*): from `a` (the default) its end A from the target's end A, from `b` its end B from the target's end B (positive towards A), from `middle` its middle from the target's (positive towards B); `gap` is refused. Offset 0 when left out: with the target's length both ends are flush. Unlike a side placement it may overhang the target's ends (a 600 mm profile from end A at offset 0 on a 400 mm target: flush with end A, 200 mm past end B).
- `flip`, `tilt`, `mitre` and a bound length are refused; the systems need not fit (the profile is in no slot).

**What it makes.** A `slider` joint along the target's frame (slide axis `x`, along the target), flipped, between the new part's `end_a` frame with a `frame_override` and the target's frame. The override puts the frame on the contact face: its origin on the face, centred on the section, at end A; its z out of the face; its x along the part. The joint's `angle` is 0 (the override takes the turn). Its `position.tx` is bound to `from` as a side placement's (an expression of the target's length parameter from end B and the middle; with the target's length, the offset itself, negated from end B). So the profile follows the target when the target moves or turns, and when its length changes: a matched length with it, a typed one keeping its place from its reference. The component's record has `from` and `parallel: true`; the file keeps both, so the reference and the offset are there when the design is opened again.

**Preview.** `build_preview`'s `place` is `parallel`; `side` is as on a side (`from`, `offset`, `point`, `width` the part's length, `across`: `middle`, `slot`, or null on a side with one frame), `snaps` is empty, and `parallel` has `target` (component), `occurrence`, `frame` (the target's frame it lies on), `across`, `rotate` (radians), `length` (`match` or `typed`) and `normal` (the side's outward normal, in the design). `length.value` is the target's length or the typed one.

**build_parts.** A part placed so has `parallel`: `{target, frame, across, rotate, length}` (`length` `match` or `typed`), and its `rotate` is that turn (its joint does not turn); `from` and `offset` are as a part on a side has them. Null for any other part.

**Editing.** `build_edit` of such a part takes `at.offset`, `at.from` (a new From alone keeps it where it is), `at.across` (`middle`, `slot`), `rotate` (quarter turns), `length` (a value, or `{"match": "target"}`), `config` and `parameters`: the part is placed anew on the same side with what changed (its joint and its derived part edited), in one undo step (`Edit <name>`; `changed` lists `offset`, `from`, `across`, `rotate`, `length`, `config`, `parameters`). `flip`, `tilt`, `to`, `lie`, `at.point` and a bound length are refused; `ends`, `machining`, `cuts`, `grade` and `limits` go in a `build_edit` of their own (as for any part). `at.across` and `{"match": "target"}` on a part that is not placed in parallel are refused.

A matched length shares the target's parameter: a typed length detaches it (a parameter of its own), and binding the target's length later (Build › Length) leaves the profile at the length it had.

The application: app/COMMANDS.md, BUILD, *Parallel*.
