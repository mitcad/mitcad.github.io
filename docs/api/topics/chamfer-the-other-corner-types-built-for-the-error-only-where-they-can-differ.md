# Chamfer: the other corner types built for the error only where they can differ

When a chamfer wider than a narrow face fails and its try past the narrow face at a corner failed too, its error says why the corner fails and which other corner types build the chamfer (`…; past the narrow face the corner fails: …; the corner type chamfer or miter builds it`). To know that, the error built the whole chamfer again with each of the other two corner types, with all its ways round a failure: two more whole chamfers, about 9 s each on an imported body whose at-corner try left the body open.

A corner type shapes only a vertex where bevelled edges of two contours or more meet, three edges or more in all. Where none of the chamfer's bevels (on the body or on any body of its ways round) meets such a vertex, every corner type builds the chamfer step for step alike and fails the same way, so the other corner types are no longer built and the error ends after one round: it still says why the corner fails, without `the corner type … builds it`, which no corner type earned there. Nor are they built for an error that is never shown: one that gives way to the build of the selected edges without their tangent chains, or to the bevel that folded out of the body. Where a bevel meets such a vertex, the other corner types are built as before and the words name those that build it.

With `MITCAD_DRESSUP_TRACE` set, a chamfer that leaves them out prints `for the words, the other corner types: not built, …` with the reason; one that builds them prints each with its seconds, as before.

Code: `t_corner_shaped`, `t_error_gives_way` and the corner-type words in `chamfer_unexplained`.
