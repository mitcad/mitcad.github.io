# A Join names the bodies its union lost

A Combine Join whose union fails because it lost a body (see "A union holds every body it joins" in commands-2.md: no union tried, exact or with the fuzzy values, holds a point inside each body) used to fail with "the union lost material of the shapes it joins", which did not say which body to move. Its message stays the same.

A Join's failure names those bodies as the browser does, and what they could not be joined to (the target, or where the target was lost, the tool or "the tool bodies"), and says what to do:

```text
Body57 could not be joined to Hemi_BOTTOM: the joined body would leave it out, as can happen where their faces touch or lie exactly on each other; move it by a small amount
```

With several tools it adds `or join it in a separate Combine`; several lost bodies read `Body2 and Body3 … leave them out …; move them by a small amount or join them in a separate Combine`. A body without a name yet reads "a tool body" or "the target body". The panel and the timeline show that message; the pointer over it paints the points inside the lost bodies. The error's detail (agents, the log) names the bodies by their ids and keeps the kernel's text. A failure that lists no body (a union that came out empty, or only held less volume than its largest body) is the kernel's message as before. The feature stores nothing, as for any failed feature: the target keeps its shape and the tools stay. The names are read from the design's body names when the feature is evaluated; a rename does not evaluate it again, so the message shows the new name after the next recompute of the Join.

The reporter's design was not attached; a rebuild of the reported layout (a hemisphere shell with a block with a hole set into a pocket on each side of its rim, one block the mirror image of the other, joined one by one) is checked to join with both blocks held.
