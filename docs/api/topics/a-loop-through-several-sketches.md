# A loop through several sketches

A `boundary_surface` loop may take sketch curves of several sketches, planar and 3D, listed in any order, one entry per sketch or more:

```json
{"type": "boundary_surface", "boundary": [
   {"sketch": "F1", "curves": ["c1"], "chain": true, "continuity": "g1"},
   {"sketch": "F3", "curves": ["c3"], "chain": true},
   {"sketch": "F2", "curves": ["c1"], "chain": true, "continuity": "g1"}]}
```

Each entry's curves are read as the runs they make: curves joined at their ends (within the paths' join tolerance) are one chain, and the curves of a sketch the loop passes twice (two runs in one entry) are two chains. The chains are then joined end to end in the loop's order before the kernel fills them, whatever order they are listed in:

- Without a chain of edges, the chains must close into one loop. Refused at evaluation, in words: `the boundary curves do not close into a loop: the curves of Sketch1 end at (x, y, z) with no curve going on`, `the boundary curves do not make one loop: more than two of them meet at (x, y, z)`, `… they close into several`.
- With one chain of edges, chains of curves that make one open path run along it from a free end, and the edges close the loop after them.
- Anything else (a closed chain beside others, several chains of edges, chains that make no one path) is passed as listed, for the kernel to join.

Each chain keeps its entry's `continuity`: `g1` against the sketch's plane for a planar sketch's curves. The edges of a loop, the network and the definition's form are as before.

In the application (app/COMMANDS.md, "Surface modelling"): Boundary Surface is enabled by any sketch, 3D sketches too; Fill a Loop's Boundary Curves take curves of several sketches, one entry for each sketch in the order its first curve was picked, Tangent to Sketch Plane making the planar sketches' entries `g1` (shown only while a planar sketch's curves are picked), Edge Continuity shown only while Boundary Edges or Open Edges Of hold something; editing such a feature lists all its sketches' curves.
