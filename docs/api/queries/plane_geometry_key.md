# `plane_geometry_key`

Gives a key that changes whenever what `plane_geometry` reads for a sketch changes, so that an earlier answer can be reused while the key stays.

A query of [Selectable bodies and sketches](../topics/selectable-bodies-and-sketches.md). Asked as `{"query": "plane_geometry_key", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "plane_geometry_key",
  "sketch": "F3"
}
```

## In the reference

| Command | Fields | Result |
|---|---|---|
| `set_selectable` | `body` (`F2.b0`) or `sketch` (`F4`, a 2D or 3D sketch), exactly one; `occurrence` (the occurrence that places it, a path from the root, `O1/O4`; empty or left out for the root's); `selectable` | undo step `Make Body1 Unselectable` / `Make Body1 Selectable` unless nothing changes; nothing recomputed; neither or both of `body` and `sketch`, a body that is not there at the marker, a feature that is no sketch and an occurrence path that is not there are refused |

- Each entry is one occurrence's: of a component placed twice, the other occurrence stays selectable.
- The `document` query's `display` has `"unselectable"` with the same entries while there are any: only those that are there at the marker (a body that exists, a sketch in the design, an occurrence path that is placed), so a deleted body or occurrence leaves no entry, and Undo brings it back.
- The body geometry in a sketch's plane (`plane_geometry`, commands-2.md) leaves an unselectable body out at that occurrence, as it leaves out what Isolate hides: the sketch tools neither pick nor snap to its edges; `plane_geometry_key` changes with it.

## Also described in

- [Body geometry in a sketch's plane](../topics/body-geometry-in-a-sketchs-plane.md)
