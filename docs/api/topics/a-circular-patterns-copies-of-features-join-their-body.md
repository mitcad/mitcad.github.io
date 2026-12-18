# A circular pattern's copies of features join their body

A circular pattern's `combine` takes `features` too, as a path pattern's does: the bodies its copies of a feature that made a new body make join the body of the features where they touch it, in one operation; a copy that touches nothing stays a body of its own. Faces still refuse `combine`, and a rectangular pattern keeps it for bodies only. The `.sldprt` import asks for it (`_combine_copies`) on a circular pattern of the feature that made the part's first body, whose copies the file merges into that body: before, they came in as bodies of their own and the stored bodies replaced the replay.

Code: `CircularPatternDef`'s check, `combine_copies`, `copies_first_body`.
