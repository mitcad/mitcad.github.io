# `build_clashes`

Lists the nuts, screws and washers of the slot connectors that touch each other, their connector or other fasteners, with how far they overlap in mm.

A query of [A sketch's region as a profile's section › A connector's fasteners keep clear of each other](../topics/a-sketchs-region-as-a-profiles-section.md#a-connectors-fasteners-keep-clear-of-each-other). Asked as `{"query": "build_clashes", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "components": [
    "C5"
  ],
  "query": "build_clashes"
}
```

## Refusals and errors

- When a later step of `build_edit` or `build_swap_fasteners` fails or is cancelled (these moves, or the joints of a member along a sketch line kept anew), the design, Undo and Redo are as before the command.

## In the reference

The two screws of a small angle bracket stand square to each other in one corner, and their heads can meet there. A slot connector's fasteners are held **0.2 mm** apart; touching is a clash.

Which commands check, and what:

- the fasteners placed: `build_connect`, and `build_preview` of it;
- a connector's fasteners placed anew: `build_edit` with its `flip`, `slot` or `fasteners` true;
- all fasteners of the connector when one of them gets another size: `build_edit` of the fastener with `config` or `parameters`, and `build_swap_fasteners`;
- the fasteners put into holes on opening: `build_upgrade`'s last step.

Each moves them as below and answers `clashes` for those no move clears. A new size works the places of all the connector's fasteners out anew from their holes' centres, so they stand as if placed in that size (back in the middle when a smaller head needs no move), in the command's own undo step. When a later step of `build_edit` or `build_swap_fasteners` fails or is cancelled (these moves, or the joints of a member along a sketch line kept anew), the design, Undo and Redo are as before the command.

- **What is compared.** A screw's head and a washer as cylinders, a nut in its slot as a box, each from its part's box and the frame it is held by; the fasteners in one hole go together. They are compared with those in the connector's other holes, with the fasteners other connectors and mounted components brought, with those of the other connectors of `slot` `each`, and a head or a washer with the connector's own body (rays from its axis, where the kernel casts them). The distances need no interference check of the kernel's.
- **The move.** A fastener in an elongated hole (a hole frame with a `length`) that runs along its slot moves along the hole, with everything in that hole: the least move that clears, both of two moving as far when both can, rounded up to 0.01 mm. It stays within the hole's length less the screw's shank (measured on the screw; the hole's own `diameter` where the kernel cannot), half of it each way, and over the slot. Fasteners already placed by another connector do not move.
- **Where it is kept.** In the joints of the hole's nut, screw and washer: a `shift` along x in the `frame_override` of side `b`, the connector's hole frame. A recompute, a save and a reopen and `build_upgrade` leave it as it is; `flip` and `slot` work it out anew.
- **Where no move clears** (round holes, too little play), the fasteners of that clash stay on their holes' centres and the answer says so: a warning in words in `warnings` and `notices`, whose `places` are the fasteners' occurrences (in `build_preview`, which has no parts yet, the heads' boxes), and `clashes`, a list of `{"with", "fasteners", "frames", "overlap"}`: `with` is `heads` (two screw heads), `fasteners` (other hardware of the connector), `connector` (its body) or `others` (another part's fasteners); `fasteners` the components placed, `frames` the connector's frames its own ones are on, `overlap` how far they reach into each other in mm (0 when they only touch or have less than 0.2 mm between them). Without a clash the answer has no `clashes`.

A connector placed before this keeps its fasteners where they are until its Flip or Slot, or the size of one of them, is edited. A fastener whose joint was given another `frame_override` than such a `shift` stays where that puts it, with the others in its hole.

The `build_clashes` query tells which fasteners touch as they stand, for example after several commands. `components` (optional) names connectors or fasteners of theirs, left out every connector of the design. It answers `clashes`, `warnings` and `notices` as above, all three empty without a clash; a pair of two connectors is listed once.

```json
{"query": "build_clashes", "components": ["C5"]}
```

```json
{"clashes": [{"with": "heads", "fasteners": ["C7", "C9"], "frames": ["mount_a_hole_1", "mount_b_hole_1"], "overlap": 1.5}],
 "warnings": ["The screw heads of the connector touch each other: use screws with smaller heads"]}
```
