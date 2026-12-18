# Edit Offset between One Side and a pair

`sketch.edit_offset`'s `direction` also changes an offset between one side and a pair of both sides, each change one command and one undo step:

- An offset to one side with `"two_sides"` and `distance2` (required: `two_sides needs distance2, the other side's distance`), or with `"symmetric"` (no `distance2`: `a symmetric offset has one distance for both sides; leave out the second`): `distance` and `flip` edit it as before, then its other side is made as `sketch.offset` makes it (which `offset_both_sides` uses too): the same chain (the record's `curves`) on the other side of the source, the same `corners`, by `distance2` (above zero) or, Symmetric, by the offset's own parameter. The two records name each other in `pair`. A second side that cannot be made fails the command and nothing changes: `the second side cannot be offset: <why>` (an error of the edited side's own edit is `the first side cannot be offset: <why>`).
- A pair with `"one_side"`: the picked offset is kept and edited by `distance` and `flip` as an offset to one side; the other side goes with the curves it made and the points only they use, as deleting those curves does (an offset of them goes, its curves stay). The kept record has no `pair` and no `symmetric`; a Symmetric pair's parameter stays the kept side's. `distance2` is refused with it (`distance2 is the other side's distance of two_sides only`).
- An offset to one side with `"one_side"` is edited as without `direction`.

The edit's `made` lists the picked side's curves, then the other side's (one side only after `"one_side"`).

Edit Offset's panel offers **Direction** One Side, Two Sides and Symmetric on every offset and sends these.

## A modelled thread whose face no longer fits its size

A modelled thread's size is its own: when a change makes its face too wide (a hole not narrower than the size's major diameter) or too thin (a shaft not thicker than the size's minor diameter, each limit moved outwards by `radial_clearance`), the thread fails, and its message says so in words, with the diameters in the design's length unit: "the thread's size M12x1.75 does not fit its hole: the hole is Ø14 mm, not narrower than the size's major diameter Ø12 mm; the size does not follow the hole, so choose one that fits" (on a shaft: "does not fit its shaft: the shaft is Ø…, not thicker than the size's minor diameter Ø…"). A cosmetic thread is made and warns as in "A thread's fit to its face: warnings" above.
