# `sheet_unfold`

`sheet_unfold` (Sheet Unfold, Refold and Flat Pattern) also takes an empty `bends`: then `stationary` is a curved panel (a cylindrical or conical face converted to sheet metal) that is laid flat.

A feature definition of type `sheet_unfold` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Unfold and Refold of a curved sheet panel](../topics/unfold-and-refold-of-a-curved-sheet-panel.md).

## Fields

The section below describes its fields.

## Example

```json
{"type":"sheet_unfold","body":"F3.b0","stationary":{"feature":"F4","slot":0},"bends":[]}
{"type":"sheet_refold","body":"F3.b0","unfold":"F5"}
```

## In the reference

`sheet_unfold` (Sheet Unfold, Refold and Flat Pattern) also takes an empty `bends`: then `stationary` is a curved panel (a cylindrical or conical face converted to sheet metal) that is laid flat.

```json
{"type":"sheet_unfold","body":"F3.b0","stationary":{"feature":"F4","slot":0},"bends":[]}
{"type":"sheet_refold","body":"F3.b0","unfold":"F5"}
```

- **Laid flat.** The panel's chart is already its development (`u` round the axis at the neutral radius, `v` along it); it keeps its material coordinates, curve identities and lineage, and its embedding becomes the plane the Flat Pattern lays it in (touching the face's front where its outline starts). `sheet_state.opened_panels` lists `{"panel", "by", "folded"}`: the panel, the Unfold and the embedding it had, moved with the body (a Move, a copy).
- **On the flat.** The body is an ordinary planar sheet: a sketch on its front, an Extrude cut, a Hole, `sheet_cut`, `sheet_perforate` and the other features that cut a flat panel re-derive or trim its chart in those coordinates.
- **Refold.** `sheet_refold` of that Unfold, with `bends` empty, gives the chart its `folded` embedding back: what was cut while it lay flat is wrapped onto the face at the same `u` and `v`, the same places round and along it, and the Flat Pattern shows it. It never restores an old shape, so editing the cuts earlier in the timeline, undo, redo and reopening give the same correspondence.
- **Refused in words** (no ids): an empty `bends` with a flat fixed face (`the fixed face is flat: select the bends to open; …`), a panel laid flat already, a curved panel that is not the sheet's one face or has bends, an eccentric cone, a lofted transition, a rolled profile or a sheet laid out by triangulation (the Flat Pattern lays those flat); a Refold with `bends` of such an Unfold (`leave the bends empty`), of a face no longer the sheet's one face (a flange, bend or face added), of a bead or punch pressed into it, of material reaching past the cylinder's development, and of an Unfold whose face is not flat any more.
- **Unchanged**: Unfold and Refold of bends, Flat Patterns and their DXF, the rules' allowances.
