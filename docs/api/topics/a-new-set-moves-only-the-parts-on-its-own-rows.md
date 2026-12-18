# A new set moves only the parts on its own rows

A joint or constraint set solve (`solve_in`) takes the new rows with the joints and rows in effect that share moving occurrences with them ([Later solves leave rows moved off where the Move put them](../topics/later-solves-leave-rows-moved-off-where-the-move-put-them.md) leaves out the moved-off ones). For a constraint set (every new one a constraint row, no motion link among those taken) where every joint and row taken before the new ones holds where the occurrences are, two things change:

- **Nothing to move.** When the new rows hold there too, the set is satisfied and nothing is solved. A row holds within the check's tolerance, and so does its offset or angle against its target. A joint holds at its driven values and within its limits.
- **Its own sides first.** Otherwise the new rows are first solved with only the units on their own sides free. The taken rows on those units come along, and the units on the rows' other sides are held where they are. That place is kept when the solve converges and every joint and row taken still holds there. Else the whole cluster is solved as before.

New joints and motion links are solved as before.

Rows that hold only within the check's tolerance (1e-6 of the frames' size) can disagree with each other by that much, and the solver aims at a far finer tolerance. On a loop of such rows with nothing grounded, its iteration did not converge. Its restart from the placed start then took one Gauss-Newton step. That step slid occurrences along a direction all the rows leave free. In an imported frame assembly, a relationship on a nut inside a flexible copy held there or needed a 0.1 µm slide of the nut. Its solve moved 14 occurrences 19 µm off where a captured position had put them, and the import left the relationship out.

Nothing is grounded there. An arm is moved off its row by a captured position, a frame is lifted 0.5 µm off its row by a Move, and a nut sits free inside a flexible idler. A set putting the nut on the frame where it already lies moves nothing. A set whose row does not hold moves the nut inside the idler, and the frame and the base stay where they are.
