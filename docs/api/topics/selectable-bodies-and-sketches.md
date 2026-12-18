# Selectable bodies and sketches

| Command | Fields | Result |
|---|---|---|
| `set_selectable` | `body` (`F2.b0`) or `sketch` (`F4`, a 2D or 3D sketch), exactly one; `occurrence` (the occurrence that places it, a path from the root, `O1/O4`; empty or left out for the root's); `selectable` | undo step `Make Body1 Unselectable` / `Make Body1 Selectable` unless nothing changes; nothing recomputed; neither or both of `body` and `sketch`, a body that is not there at the marker, a feature that is no sketch and an occurrence path that is not there are refused |

- Each entry is one occurrence's: of a component placed twice, the other occurrence stays selectable.
- The `document` query's `display` has `"unselectable"` with the same entries while there are any: only those that are there at the marker (a body that exists, a sketch in the design, an occurrence path that is placed), so a deleted body or occurrence leaves no entry, and Undo brings it back.
- The body geometry in a sketch's plane (`plane_geometry`, commands-2.md) leaves an unselectable body out at that occurrence, as it leaves out what Isolate hides: the sketch tools neither pick nor snap to its edges; `plane_geometry_key` changes with it.
