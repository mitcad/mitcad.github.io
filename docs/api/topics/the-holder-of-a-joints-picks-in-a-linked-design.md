# The holder of a joint's picks in a linked design

GitHub mitcad/: with a design linked whole and rigid, a joint or constraint of the root between two of its parts was offered in the linked design, which then refused it as read only. The `joint_holder` query now also says what the holder allows:

| Field | Meaning |
|---|---|
| `editable` | Whether a feature can be made in the holder from this design: false for a linked design, a component inside one and the assembly around a design edited in place. |
| `linked`, `linked_name` | The linked design the holder is or is part of (uid, name); left out for a component of this design. |
| `flexible` | With `relation` `above` (the compared component holds the holder further up) and no `error`: `occurrences` and `names` (the placements from the compared component down to the holder, outermost first), `make` and `make_names` (those not Flexible yet), `free` (true when none is to be made and nothing holds the picks: a feature of the compared component moves them as they are) and `held` (why, with them all Flexible, it still could not, in words with component names only). |

`held` says, for instance, "Cap:1 is rigid in Switch, which changes only in its own design" (a placement inside a linked design is Flexible as the design has it), "a rigid group or a rigid joint of Switch holds Base:1 and Cap:1 together" (the holder's own rigid groups and rigid joints, through each other, hold every pick in one set), or, when no pick moves, why each does not ("Base:1 is grounded in Switch", "a pattern of Switch places …", "Switch's own geometry moves only with Switch:1", a placement made Flexible by MitCad 0.63.0 or earlier).

```json
{"query": "joint_holder", "occurrences": ["O1/O3", "O1/O4/O6"]}
→ {"component": "C1", "name": "Switch", "path": "O1", "relation": "above", …,
   "editable": false, "linked": "C1", "linked_name": "Switch",
   "flexible": {"occurrences": ["O1"], "names": ["Switch:1"], "make": ["O1"],
                "make_names": ["Switch:1"], "free": false}}
```

Two messages point to Flexible:

- A joint or constraint row whose two sides lie on different parts of one rigid placement in the feature's component (both sides move as one), where this design can make that placement Flexible and Flexible would let the parts move apart (no rigid group of its component joins them, not both grounded there): "both sides move as one (both are in Switch:1, which is rigid; select Flexible on its row in the Browser so that its parts move apart)" (`one_unit`, `flexible_would_free`).
- Pose Component and Pose by Move on a part of a linked design, refused as before (`check_posable`: "Cap is part of Switch, which is linked from …; it changes only with that file"), add a sentence when the linked design is placed once in a component this design changes: "To move its parts in this design, select Flexible on Switch:1's row in the Browser and place them with joints and constraints", or, Flexible already, "Switch:1 is Flexible: drag its free parts, or place them with joints and constraints of this design". The app's linked notice shows it after its own words, beside Edit in Place.

The app's question uses these fields (app/COMMANDS-2.md, "The component that holds the picks").
