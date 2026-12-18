# Shell whose wall follows a modelled thread

This is done when the shell makes a closed void (`faces` empty), is not `rounded`, its wall runs only inside, and the body's last threads are one modelled straight `thread` on one external face of this body without end chamfers (`chamfer`), a fade or an undercut.

The kernel's offset of a threaded body takes about half a second per turn and cannot close up where the offset faces of a crest vanish, so the void is built otherwise:

1. The body before the thread is hollowed with the shell's own faces, thicknesses and options; its void is the plain body's offset.
1. The thread's input is built as the thread builds it (the kernel's thread replaced) and its grooves' reach along the axis read as the thread reads it (out by a pitch through free ends, short of uneven ones).
1. The section of the void along the thread, in the axial plane at the thread's angle: the offsets of each groove's root (a cylinder) and flanks and of the crest. A flank's screw surface has a normal that leaves the axial plane (the helix tilts it), so each point of its offset is screwed back into the plane: the flank's offset is a curve, not a line, and the void is the exact offset of the thread's faces, not of their section. Where the flanks' offsets meet below the crest's (a crest narrower than about twice the wall), they meet in a ridge and the crest's offset is gone; where they meet below the root's, only the root's is left.
1. That section's pieces are swept by the screw motion a turn at a time into faces built directly (each piece's screw surface for one turn, every other turn the same surface moved along the axis by whole leads), closed at both ends a few turns past the plain body's void by the section's face, a helicoid and a cylinder with a disc: thousands of turns take seconds.
1. Past the grooves' ends inside the body that solid is joined with the space beyond them (offset by the wall), and wherever the plain body's void has faces other than its plain cylinder (its ends, holes, notches) what lies outside the plain body's void is cut away by local booleans of the few turns there.
1. The threaded body gets that solid as its void. The void's faces along the thread are named `<shell>:offset(<thread feature>:thread(<face>))#k`, the others as the plain body's void names them; the body keeps its faces and names.

A wall too thick for the thread's core (no void left inside the roots' offset) is refused in words; a void that cannot be built says "the shell's wall could not be made to follow the thread".
