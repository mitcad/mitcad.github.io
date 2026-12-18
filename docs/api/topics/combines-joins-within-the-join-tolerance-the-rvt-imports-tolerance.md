# Combine's joins within the join tolerance; the .rvt import's tolerance

A design the `.rvt` import made (`import_rvt`) has a join tolerance too, the default geometric tolerance (0.01 mm): its rebuilt elements meet in the faces the file keeps of them, which can lie on each other only within a micrometre (a rail's sloped elliptical piece and the level arc after it, their joint faces 1.2 µm apart). In a design with a join tolerance a Combine's join is widened alike: a union whose result is invalid is tried again with the smallest fuzzy value, as above, that gives a valid one; a union that works exactly is the exact one.

Two more repairs of the geometry kernel's results apply to every design:

- A cut that removes nothing from a body with a cylindrical or conical face whose seam steps (a face merged from two whose seams lay apart, joined along an arc of the circle between them) is tried again on the body with that face rebuilt with one straight seam, the boundary edge the seam crosses split in the neighbouring face too; the faces keep their names.
