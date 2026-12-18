# Rigid Groups hold in Flexible occurrences

A rigid group that records its members' placements (Rigid Groups hold where they were made) held them only in its component's own solve. A Flexible occurrence of that component (Flexible subassemblies) moves the component's joints for itself alone (its own values of them, `drive_joint` with `occurrence`), so a joint before the group moved its member there and left the group's other members behind. Now the group holds them in each Flexible occurrence of its component too:

- **Held there.** At the group's point of the timeline, in each Flexible occurrence of its component (and on through the Flexible occurrences nested above it) where its members are not where the record puts them, each member after the first is held to the first as in the component's own solve, solved in the occurrence's parent with the joints brought in for that occurrence and the occurrence held where it is: what is free moves onto what the occurrence's own values hold (a member no joint of the component places follows the one a driven joint moved). Only that occurrence's parts move; the component's design and its other occurrences stay as they are. Where the members are together, nothing moves. From the group on, the members move as one there, as in the component.
- **Cannot hold there.** When the members cannot be put back in an occurrence, the group warns, naming the occurrence, as a joint does: `In Hinge:1, which is flexible, this does not hold: …`.

The copy kept with the reported designs (`github-929/` under `MITCAD_MITCAD_REPORTED`) is made by them.
