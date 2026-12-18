# A connector's side and slot: Flip and Slot

A slot connector whose two legs go to the same kind of frame (a bracket's `mount_a` and `mount_b` both to a slot) can sit at a junction two ways round, its first leg on either profile; one whose body is not the same either way (a bracket with a side wall on one edge) looks different each way. Its default no longer depends on which profile was placed first (the junction's profile a is the newer one at coincident ends), and the user chooses the other way and the slot.

`build_connect` takes two more fields (the junction's other fields as before; a timber junction's and a joint's ignore them):

- `flip` (bool, default false): the connector's legs swapped between the two profiles: its second mate on profile a's slot, its first on b. A connector without a second leg to the same kind of frame refuses it: "… does not flip: it has no second leg that goes where its first does".
- `slot`: on a side of profile a with two or more slots, which one: a number from 1 (by the slot frames' numbers, `slot_x+_10` after `slot_x+_9`, never by their names' order), or `"each"`: one connector on each slot of the side, in one command and one undo step (the answer's `component` the first, `members` all of them and `count`). A number the side does not have refuses: "there is no slot 3 on that side of …: slots on it: 2".

The default, the same whichever profile was placed first:

1. **The slot:** the first across the side, the canonical way: the side's slots ordered along their frames' y axis turned towards +Z, else +Y, else +X (a component of 1e-6 or less counts as none); ties go to the lower number.
1. **The side:** the connector placed both ways, its body's centre (by volume where the kernel measures it, else its box's centre) compared: where the centres differ across the slot by more than 0.001 mm, the way that puts the centre towards the middle of profile a's side when it has two or more slots (two brackets on its two slots mirror each other), else towards the canonical direction across the side; where they differ only otherwise (legs of different lengths), the connector's first mate on the profile whose axis is nearer level (the smaller |z| of its axis, then the smaller |y|); a connector the same either way keeps its first mate on profile a, as before.
1. **Centred on the side** (*A connector's fasteners in its holes*): with the default slot only, the connector stands on the middle of a side with two or more slots instead when more of its hole frames lie over slots there; a slot the user chose is kept.

`flip` is relative to that default: `flip: true` is always the other way.

`build_edit` of a placed slot connector takes `flip` (bool) and `slot` (a number, 1 up) on their own (other fields refuse: "a connector's Flip and Slot are edited on their own: send the other fields in another build_edit"): the connector is planned again at its junction with them, a field left out keeping the record's, its joint moved to the new slot and mate, its holes placed again where it has them, and the fasteners it brought placed anew in its holes over slots where it now stands (as `build_connect` places them). One undo step; the answer's `changed` names `flip` and `slot`. `slot` on a part that is no connector refuses ("… is no connector: Slot is a connector's"), on a connector not placed at a junction too.

The record keeps them (`connector_flip`, written only when true; `connector_slot`, the number chosen, written only when one was), so a save and reopen and `build_upgrade` leave the connector where it is.

`build_preview` of a connector (the `build_connect` fields with `"query": "build_preview"`) answers, beside its fields before:

- `flip`: as asked; `flipped`: whether it is placed with its legs swapped (the default's way and `flip` together); `flips`: whether it can flip;
- `slot` (the number it goes on, of the first with `each`), `slots` (how many slots that side has), `slot_frame` (that slot frame's name);
- `leans`: the direction across the slot (a unit vector in the design's coordinates) its body leans to as placed, the edge its side wall takes; null for a connector the same either way;
- `frames`: the frame of each connector placed (two with `each` on a side of two slots), whose bodies the preview shape shows.

```json
{"cmd": "build_connect", "junction": "J3", "part": {"library": "…", "component": "bracket20x40-i5"}, "slot": 2, "flip": true}
{"cmd": "build_edit", "component": "C12", "flip": false}
```
