# A sketch's region as a profile's section

A profile's section can be a closed region of a sketch of the design instead of a library's component (an angle of unequal legs drawn in a sketch, say): `part` is `{"section": {"sketch", "region"}}`, the region as a profile reference names it (`sketch`, the region's key `r{…}`). No library is needed. Profile's Custom Sketch Profile sends it ("Profile: Custom Sketch Profile").

```json
{"cmd": "build_place", "part": {"section": {"sketch": "F1", "region": "r{c3,c4,c5,c6,c7,c8}"}},
 "at": {"point": [0, 0, 0]}, "length": "1000 mm"}
{"cmd": "build_place", "part": {"section": {"sketch": "F1", "region": "r{c3,c4,c5,c6,c7,c8}"}},
 "lines": {"curves": [{"sketch": "F9", "curve": "c3"}, {"sketch": "F9", "curve": "c4"}]}}
{"cmd": "build_edit", "component": "C3", "part": {"section": {"sketch": "F1", "region": "r{c3,c4}"}}}
```

- **The section.** One closed region of a sketch on a plane, with its holes (a hollow section stays hollow), as it is now: a key the sketch does not have (an open outline has no region), a region bounded by a face's edges, a sketch on a curved face and a 3D sketch are refused in words; `section` beside `library`, `component`, `source`, `config` or `parameters` is refused. Its bounding box is centred on the member's axis and the sketch's own x and y axes are the member's X and Y: zero rotation is the sketch's. `rotate`, `flip`, the offsets, Along sketch lines' `align` and every other placement field work from there as for a library's profile.
- **Its source.** The first placement adds a source of the design for the region (`library_sources`, kept in the design file with `section`), named after the sketch (`Sketch1 profile`, then `Sketch1 profile (2)` for another region); each later one of the same region uses it again, so the members of one region share it and two regions never do, even at equal lengths. Its design is made by MitCad: the sketch's curves and points where the sketch solved them, fixed, the region extruded along +Z by its length parameter `L` (1000 mm by default), the frames `end_a` and `end_b` of a library profile. Its `build` says `role: profile`, the length parameter and the section's box (`section.width`, `section.height`); no system, no slots, no supplier, no material, so the cut list gives no mass. Its designation is `<name> L=<length>`. It is not a library's part: `library_parts` leaves it out, `update_library_parts` refuses it, and `build_parts` names it in each member's row (`section`: `{sketch, region}`, null for a library's part).
- **It follows the sketch.** An edit that changes the sketch makes the section's design again from it and recomputes, in that edit's undo step: every member of the section takes the new outline, keeping its length, placement and ends. The joints along sketch lines that keep a member's section (*Joint conditions*) keep the new one in the same step, each with its condition: a miter's outer corners meet at the new size, a T's stem stops at the new near side and a butt runs to the new outer corner. A member reads the sketch when it is evaluated: when the sketch or the region is gone, or a change split the region, the member fails, saying so (pick the section again; the member keeps no other shape); a change that renamed the region (as Extrude finds a region again) is a warning on the member.
- **Everything else as for a profile.** Preview (`build_preview`) and `build_place` use the same section and placement; Along sketch lines puts it on each line; `build_edit` changes its Length, Placement and Ends, and `part` with `section` gives a member along a line or an edge, or every member of a frame along sketch lines (`set`), that section (a sketch drawn after the member moves to just before it in the timeline, before the member's timeline group, with the later sketches and construction geometry it lies on, in the same undo step; refused, in words, when it needs anything else made after the member or follows a later change of a body); the cut list groups members by section, length and ends. A copy of a member brought from another design (Insert Component as a copy) keeps the shape its section had there, no longer following a sketch. Discard History and its Flatten keep the sketch, as they keep the members.

## Connector fasteners kept clear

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

## A connector's fasteners off and on

`build_edit` of a placed connector with `fasteners`, on its own (other fields refuse), one undo step `Edit <name>`; `changed` names `fasteners`:

- `true`: the fasteners its library lists are put into it, planned as `build_connect` plans them at its junction with the Flip and Slot of its record; those it has now are replaced. The connector stays as it is and where it is: its component, name, source, joint and holes (holes it needs are cut when it has none). `warnings` and `clashes` as `build_connect` gives them. When no fastener can be read, or the connector lists none, it refuses and nothing changes; a post base, which stands at no junction, refuses too.
- `false`: its fasteners are removed; none: nothing changes, `changed` is empty.

A part that is no connector refuses ("the component is no connector: it brings no fasteners").

```json
{"cmd": "build_edit", "component": "C12", "fasteners": true}
```
