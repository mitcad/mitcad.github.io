# A new constraint moves the side its earlier constraints let move

Placing first in the joint solver (Assembly constraints): a constraint between two free sides that joints or constraints before it both relate moves the side whose move takes fewer of them off (leaves them farther from holding than they are); where they take as many off, the side related first stays as before. Where neither or only one side is related before nothing changes: the side not related moves, else `a`'s.

The iteration after placing moves what the placing moved first: in a solve where a constraint placed a side, the occurrences no placing moved cost a million times as much to move, so the rows the placing left off are taken up by the occurrences it moved, along what their constraints leave free. The others still move where the rows cannot hold otherwise. Drags and the degrees of freedom are as before.

Now the part slides along its plane onto the end cap's axis and the end cap and the third part stay; a face of the part then put on a plane of the end cap turns the part a quarter turn about that axis, the others staying (before, they moved 6.3 mm). The `.f3d` import's relationships of such an assembly now come in, as the file moves the part only.
