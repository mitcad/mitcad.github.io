# `plane_geometry`

Lists the edges and vertices of the visible bodies that lie in a sketch's plane, in sketch coordinates: what the sketch tools snap to and pick.

A query of [Visibility and display › Selectable bodies, sketches and occurrences](../topics/visibility-and-display.md#selectable-bodies-sketches-and-occurrences). Asked as `{"query": "plane_geometry", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "plane_geometry",
  "sketch": "F3"
}
```

## In the reference

| Command | Fields | Result |
|---|---|---|
| `set_selectable` | `body` (`F2.b0`) or `sketch` (`F4`, a 2D or 3D sketch), at most one; `occurrence` (the occurrence that places it, a path from the root, `O1/O4`; empty or left out for the root's; with neither `body` nor `sketch`: the occurrence itself); `selectable` | undo step `Make Body1 Unselectable` / `Make Body1 Selectable` (`Make Part:1 Unselectable` for an occurrence, by its name). Refused: both `body` and `sketch`, neither with an empty `occurrence`, a body that is not there at the marker, a feature that is no sketch, an occurrence path that is not placed |

- A body's, a sketch's or a component row's **Selectable**: the application's view does not pick an unselectable item's geometry in that occurrence (its faces, edges, vertices and the body; a sketch's profiles, curves and points; for an occurrence, everything it places, the occurrences inside it too), whatever the filter, Shift or a command's input takes; the item stays shown as its light bulb says, and its definition and geometry stay as they are. Each entry is one occurrence's: of a component placed twice, the other occurrence stays selectable.
- **A whole occurrence** (`{"cmd": "set_selectable", "occurrence": "O1", "selectable": false}`) turned unselectable adds only its own entry; the view then picks nothing it places, whatever the entries inside it say, and those entries stay. Turned selectable again, its own entry and every entry inside it go in the same undo step (a body's or a sketch's entry in that occurrence and any entry of an occurrence inside it), so that the view picks all it places again; nothing changes, and no undo step is made, while none of them is there.
- The `document` query's `display` has `"unselectable"` with the same entries while there are any: only those that are there at the marker (a body that exists, a sketch in the design, an occurrence path that is placed), so a deleted body or occurrence leaves no entry, and Undo brings it back.
- The entries stay on the same parts through Make Unique, Reparent Occurrence, Move Features into a Component, Replace with a Link and Discard History ([Component links in copies and moves](../topics/component-links-in-copies-and-moves.md)).
- The body geometry in a sketch's plane (`plane_geometry`, [Body geometry in a sketch's plane](../topics/body-geometry-in-a-sketchs-plane.md)) leaves an unselectable body out at that occurrence (every body of an unselectable occurrence), as it leaves out what Isolate hides: the sketch tools neither pick nor snap to its edges; `plane_geometry_key` changes with it.

## Also described in

- [Scripts](../topics/scripts.md)
- [Sketch commands › Sketches on round faces](../topics/sketch-commands.md#sketches-on-round-faces)
- [Body geometry in a sketch's plane › The key of a sketch's body geometry](../topics/body-geometry-in-a-sketchs-plane.md#the-key-of-a-sketchs-body-geometry)
- [Geometry a later feature moves](../topics/geometry-a-later-feature-moves.md)
- [Projected edges stored as splines](../topics/projected-edges-stored-as-splines.md)
- [Components and occurrences › Selectable of a whole occurrence](../topics/components-and-occurrences.md#selectable-of-a-whole-occurrence)
