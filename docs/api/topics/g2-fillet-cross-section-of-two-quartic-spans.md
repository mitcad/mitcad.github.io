# G2 fillet cross-section of two quartic spans

- A fillet set with `"continuity": "curvature"` takes `"section"`: `quintic` (default, MitCad's own shape, left out when written, so designs saved before read alike) or `two_span`, the cross-section of the G2 roundings stored in `.f3d` designs (its rule under `fillet`, `continuity`). A `section` without curvature continuity is refused in words. The Fillet panel has no input for it and keeps the one a set was loaded with.
- The `.f3d` import gives every G2 set but an asymmetric one `two_span` (an asymmetric set's stored surface is another blend), holds such sets to the plain tolerance (not the looser conventions one), and counts a constant G2 set's inputs as read when its tangency weight is decoded.
