# Rigid groups on the parts of Flexible placements

A rigid group's members are occurrence paths from its component (`OccurrencePath`). A member of one level is an occurrence placed in the component; it reads and saves as its uid (`"O3"`), as before. Longer members reach the parts of Flexible placements, as a joint's sides do: `"O1/O4"` is Base:1 inside the Flexible placement Switch:1. `placed` gives the members' last occurrences, and `own` the occurrences of a group of the component's own occurrences (None for the others, which the code that moves or grounds a component's top-level occurrences leaves out: Move to Component's rigid group offer, the carriages that follow, the solver bodies of an extrusion's joint motion).

**Members from picks** (used by `add_rigid_group`; the app's Rigid Group does the same with the components query's `flexible`): each pick goes down through the Flexible placements it lies in, and its member is the occurrence it reaches in the component the last of them places. Picks on Base and on Top inside Cap, both in the Flexible Switch:1, give `Switch:1/Base:1` and `Switch:1/Cap:1` (Cap is rigid in Switch: Top moves with it).

Wherever a solve sees the chain's parts (`flex_unit`, through `group_within`: the inner component's own groups and the groups whose chain is the end of the solve's chain), the members are one unit under the chain, for that chain alone: a joint of the root on one of them moves the others with it, a drag takes them along, and the DOF report lists them as one unit (`under` the chain). Other placements of the same design are not joined; the linked design and its file do not change. A part that a group of the root joins to one the inner design's joints move moves with that one (`joined_in`). The recorded placements (`relative`) are taken by the members' paths, the parts where the chain has them, and held as for a group of top-level occurrences. With a placement of the chain rigid (Flexible taken off later), the group joins nothing and warns: "Switch:1 is not Flexible, so its parts move only with it as a whole: select Flexible on its row for the group to join them".

Paths follow the design as joints' do: Make Unique of a placement the chain goes through (`follow_copy`), remapped occurrences, linked trees; Move to Component carries the group with the placement its members go through. The `joints` query's `rigid_groups` give `occurrences` (each member's last occurrence), `paths` (the members' paths) and `names`; `active` is true while the group is in effect.

The holder question treats Rigid Group as Joint (app/COMMANDS-2.md, "The component that holds the picks"): with the picks inside a rigid placement of a linked design it offers Flexible, and with the placement Flexible already nothing is asked.

```json
{"cmd": "add_rigid_group", "occurrences": ["O1/O3", "O1/O4/O6"], "component": "C0"}
→ the group of O1/O3 and O1/O4 (O1 Flexible, O4 rigid in O1's component)
```
