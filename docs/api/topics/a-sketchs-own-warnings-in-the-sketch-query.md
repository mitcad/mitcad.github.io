# A sketch's own warnings in the sketch query

- `feature_warnings`: how many of `warnings` (and `warning_messages`, `warning_entities`), from the first, are the feature's own, the ones the `timeline` query's notices give it. The rest are the query's own (the solve's redundant constraints, one per offset, pattern or the sketch). 0 for a sketch without warnings and for one that fails.
- `warnings_acknowledged`: true while those are acknowledged, as the `timeline` query's `acknowledged` (false otherwise, also without warnings).

`acknowledge_warnings` with the sketch's uid acknowledges them together or shows them again (Acknowledged warnings): one undo step, nothing recomputed; refused for a sketch that fails or has no warning of its own. A sketch edit after which they read otherwise lapses the acknowledgement. The query's own warnings are never acknowledged.
