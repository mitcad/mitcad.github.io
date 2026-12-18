# The places of Offset's chain refusal

Follow-up of [Offset's refusal at an inactive Coincident](../topics/offsets-refusal-at-an-inactive-coincident.md): when `sketch.offset` refuses curves as "not one connected chain", the refusal now carries `places` (`FeatureError`, the `[placed: …]` tail), so that hovering its message paints where it is about. Its messages are unchanged, in words, without ids or coordinates.

- Where the curves branch: the branch point.
- Ends held by an inactive Coincident, ends at one place (or within 0.01 mm) on points of their own, and a curve that does not join the others: the two ends the message is about (one place when they lie at exactly the same point).
- An editor without it (the sketch crate's own tests) takes the XY plane.
