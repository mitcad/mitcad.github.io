# A tab through a slot

A wall of one feature whose tab goes through a slot in another wall of the same sheet (MitCad Cloud report a bracket whose end walls' tabs go through slots in a lip) is built when the slot is there as the flange is built. The check of walls that meet (Walls of one sheet that meet) builds each wall with its holes, so a tab that clears the slot's sides is no wall passing through another. So:

- the slot in an earlier wall: cut it (an Extrude cut, Sheet Cut, Hole) before the flange whose tab goes through it;
- the slot in the new flange's own wall (the tab is an earlier wall's): draw the slot as a hole in the flange's profile sketch (A flange's profile sketch, "holes in it stay holes"; Edit Profile in the Flange panel). A slot cut after the flange cannot open it, as the flange is refused before it.

A flange on one edge whose wall passes through a wall of another feature says both routes, naming that wall:

`sheet walls SheetFlange1 and SheetFlange3 pass through each other. Flip the flange, or make it shorter or narrower (its Length or Width), so that its wall clears the sheet's other walls. Where a tab goes through a slot, cut the slot in SheetFlange1 before this flange, or draw the slot as a hole in this flange's profile (Edit Profile).`

The wall named is the one of the pair the refusal names that is no wall or bend of the flange itself. Walls that touch over a face, a pair of the flange's own walls, and flanges on several edges or with a Corner Gap keep their advice as it was. Nothing else changes: what is built and refused is the same.
