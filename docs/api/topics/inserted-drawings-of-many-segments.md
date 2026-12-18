# Inserted drawings of many segments

A drawing inserted with `sketch.import_dxf` keeps every polyline segment as its own line or arc (nothing fitted, joined or simplified), so a detailed drawing is tens of thousands of points and curves, and an extrusion of a long outline gives names that spell every segment of the outline (its caps, and each edge and vertex on them). What keeps such sketches and names quick:

- **The insert's answer.** `sketch.import_dxf` and `sketch.import_svg` answer `region_count`, the profiles the sketch has after the insert, so the window's log line needs no whole `sketch` query.
- **Long region keys.** A `RegionKey`'s text is written when the key is made and shared by its copies, not at each ordering, match or call into the geometry library of a name that holds it; a key of 512 characters or more read from text is kept per thread (the last 64), so the edge names of one cap read back share one key instead of building its segments for each edge. Names, their text and their order do not depend on it.

With the reported files under `MITCAD_MITCAD_REPORTED` (found by content id, never committed) the same stages on them. Every stage's time is printed before the limits are checked.
