# A holed profile's taper and its resolved taper side by side

The trace has the step `outline's taper less the holes', the resolved taper beside it` and its end `outline's taper less the holes' and the resolved taper: done`; the lines of the two tapers come in between, mixed.

The input solid is left as it was: `holed_taper` and the resolved taper's boolean work on working copies of the solid with curves on surfaces of their own (`working_copy(shape, true)` gives the copy's edges those curves before the copy is a Shape). `holed_taper` builds each loop's prism on the cap's own edges, and the faces and the loops' tapers give those edges p-curves on their surfaces; the resolved taper's result shares the prism's unsplit edges, and merging its faces in one plane may give them p-curves.
