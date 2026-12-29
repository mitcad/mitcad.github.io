# CAM: stock simulation

`cam_simulate` gives the stock as a setup's program cuts it (docs/cam.md "Stock simulation"): a height map of the stock in work coordinates (a Z per node of a grid over the stock's box), each move swept by its tool's cutting end (flat, ball, bull nose, drill point, V-bit), rapids as the posts write them.

- The grid is an eighth of the smallest tool's diameter apart (at least 0.01 mm), coarser until it has at most `max_nodes` nodes (1 000 000 by default); what lies between nodes is not seen.
- Heights are written to the micrometre as **runs**: pairs of a height (µm) and a count of nodes, row by row from the grid's `origin` (X first); in a snapshot a pair `0, -n` is `n` nodes unchanged since the one before.
- The setup's bodies, meshed and seen from above on the same grid, are the **part**: the material left over it (`remaining`) is the stock's height less the part's at each node where the part is, a **gouge** the part's lowest height round a node less the stock's, and the material **beside** it the stock left where the part is not.
- `loose_pieces`: the pieces of the stock that nothing holds after the last move simulated, of at least 25 mm²: material more than 0.02 mm above the stock's bottom that does not reach the edge of the stock before the cut. `size` and `at` (its middle) are in work coordinates along X and Y, within a step of the grid; `operation` is the first after which nothing held it. A warning: nothing is refused for them. A tab narrower than the grid's step can be missed, undercuts are not seen, and a piece that reaches the stock's edge is not told.
- `alone`: also each operation run on its own from the uncut stock, its rapids that cut the stock (`rapid_cuts_alone`).

The collision check of the spindle assembly takes the stock as cut by the same simulation unless its options ask for the stock before the cut (`"stock": "before_cut"`).

## Simulate's readouts

Simulate steps through the generated moves, says the work offset, the tool tip, the spindle speed and the feed at the slider's place, and estimates the run time. `cam_toolpaths` gives what it reads beside the drawn moves:

- **Every computed operation:** `work_offset`, 1 to 6 for G54 to G59: the setup's, on a lathe's sub-spindle (`sub_spindle: true`) the hand-over's (`lathe.hand_over.work_offset`, G55 by default), as the program writes them.
- **A lathe's operations:** `source_moves`, one number per drawn move (`toolpath.moves`): the index of the move it is part of in the operation's own moves (`turn_path.moves`, or a live tool's `live.path.moves`). The view draws a turning arc, and a live tool's arcs and moves round the diameter, as short lines; those lines share their move's index, so a drawn move's source move is one of `0..=source_moves.last()`, in order without a gap. `feed_per_revolution: true` on a turning operation (not a live tool's): its drawn moves' `feed` is per revolution (a thread's lead).
- **On the sub-spindle:** `work_toolpath` (`{moves}`), the drawn moves as the program has them in the sub-spindle's work coordinates, before they are turned round onto the part where it was (Y and Z turned round, Z at the part's back); one per drawn move, in the same order.
- **A milling setup:** the operation's `tool` has its `length` (the stick-out from the gauge line), and the answer has `spindle_nose` (`{diameter, length}`) when its machine's spindle has a nose diameter and length: the holder and spindle body above the tool as one cylinder, the same the machine check uses.
- **Run time:** Simulate's estimate is the sum of the operations' `duration` (minutes, the moves at their feeds and the machine's rapid rate), partial when an operation has an `error`.
