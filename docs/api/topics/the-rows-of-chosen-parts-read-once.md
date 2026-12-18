# The rows of chosen parts read once

The `link_part_rows` query keeps its parameters and its answer; what changes is how often it reads the design. The reads are kept beside the document (a side cache, `KeptPartReads`) for that file, its text's SHA-256 and the document's revision (whose parameters work out a row's values); one file's reads are kept at a time, and each row is kept as soon as it is read, so that reads a cancel stopped go on from the next row. The file is read each time to tell whether it changed; a changed file, or a change of the document, is read again.

A body the kernel gives no data for is an error only when a chosen part has that body, as before. A cancel stops the reads (the recompute and the loop over the bodies check it), and nothing of the row it stopped in is kept.

Insert Component's Choose Parts… asks the query on the model's worker (app/COMMANDS.md, "Choose Parts reads the rows off the UI thread"): once for all the parts listed when it opens, then for the ticks as they are, which the kept reads answer at once.
