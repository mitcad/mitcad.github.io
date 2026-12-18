# Rigid groups across levels

A rigid group's members may lie at different levels: occurrences placed in its component together with parts of Flexible placements in it (a bracket of the root with `Switch:1/Base:1`), or parts of two Flexible placements (`Switch:1/Base:1` with `Switch:2/Cap:1`). The definition no longer asks for one level; its check refuses only an empty member and a member listed twice.

**Levels**: the members by the chain of Flexible placements they lie in (all but the last of the path; empty for those placed in the component), in the order the members first name the chains; `across_levels` says there is more than one. `joined_in_component` gives the members placed in the component when two or more are (they are one unit there, of a group across levels too); the code that joins or grounds a component's top-level occurrences (`held_group_mates`, the Flexible default's `moves_inside`, the linked tree's mechanism joints, the solver bodies of an extrusion's joint motion) takes those. Move to Component's rigid group offer takes each member by the first of its path, as a carried group does: moving the bracket offers Switch:1, which its part goes with.

So the solver joins the levels' units: a joint of the root that moves the bracket moves Base inside Switch:1 with it, for that placement alone, and one that moves Base moves the bracket; the DOF report lists the group on both units (`joints`); a drag of either takes the other along; the `joints` query's `rigid_groups` give the members' `paths` and `active`. The relations are brought into the solves of the parents of the component's own Flexible placements as a joint is (`flex_into_parents`). Members the features before the group moved apart go back where it recorded them first (`hold_group`), as for any group. A drag keeps nothing for these relations (they have no motions and are no joint feature). Other placements of the linked design and its file do not change.

**Members from picks** (`add_rigid_group`, the app's Rigid Group): each pick keeps its own path down through the Flexible placements it lies in; picks on Base inside the Flexible Switch:1 and on the bracket give `Switch:1/Base:1` and the bracket, no longer Switch:1 whole. The holder question stays as for Joint.

```json
{"cmd": "add_rigid_group", "occurrences": ["O1/O3", "O7"], "component": "C0"}
→ Base:1 inside the Flexible Switch:1 (O1) held to Bracket:1 (O7) of the root
```
