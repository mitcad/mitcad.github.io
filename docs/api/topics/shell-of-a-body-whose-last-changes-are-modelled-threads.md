# Shell of a body whose last changes are modelled threads

A modelled thread of many turns has thousands of faces: an M1x0.25 thread over a rod 1000 mm long has about 16 000. The geometry kernel's offset of such a body, which the shell needs for the inside of its wall, costs about half a second per turn (the intersections of each pair of neighbouring offset faces) and, where the crests are thinner than twice the wall, does not close up at all; the shell ran far past any useful time.

`shell` now looks back along the timeline from itself: while the features that set its body are modelled straight `thread` features (not tapered, without an undercut), they are the body's last threads. When there are such threads, the wall runs only inside (`outside` 0), every face the shell names (removed or with its own thickness) is on the body before the threads, and no removed face is a threaded face, the shell

1. hollows the body as it was before the first of those threads (a few faces), with the same faces, thicknesses and options, and
1. cuts each thread again into the hollowed body, in timeline order, on its faces of this body, named after the thread feature, as the thread made them on the solid body.

The threads' own warnings stay with the thread features. Before that, the wall under each threaded face (its own `inside` where it has one) is compared with the thread's depth (from the face to the profile's root moved by the radial clearance, or to the end chamfer's diameter where that is deeper). Otherwise (an outside wall, another feature after the threads, a tapered thread or an undercut, a removed threaded face) the shell hollows the threaded body as before.

The inside of the wall then follows the face before the thread: the material between the thread's roots and the void is the wall less the thread's depth.
