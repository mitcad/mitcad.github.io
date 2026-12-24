# `sheet_unfold`

Unfold: a timeline feature of a valid native sheet that develops chosen bends in the evaluated body itself, keeping every panel, bend and curve identity, so later features, cuts and a sheet_refold…

A feature definition of type `sheet_unfold` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › sheet_unfold](../topics/feature-definitions.md#sheet_unfold).

## Fields

The section below describes its fields.

## Example

```json
{"type":"sheet_unfold","body":"F3.b0","stationary":{"feature":"F3","slot":0},
 "bends":[{"feature":"F4","slot":0}]}
{"type":"sheet_unfold","body":"F3.b0","stationary":{"feature":"F4","slot":0},"bends":[]}
```

## In the reference

Unfold: a timeline feature of a valid native sheet that develops chosen bends in the evaluated body itself, keeping every panel, bend and curve identity, so later features, cuts and a [sheet_refold](../topics/feature-definitions.md#sheet_refold) work on the same named material. With no bends it lays a curved panel flat.

```json
{"type":"sheet_unfold","body":"F3.b0","stationary":{"feature":"F3","slot":0},
 "bends":[{"feature":"F4","slot":0}]}
{"type":"sheet_unfold","body":"F3.b0","stationary":{"feature":"F4","slot":0},"bends":[]}
```

| Field | Meaning |
|---|---|
| `body` | the sheet-metal body |
| `stationary` | the panel that stays fixed: a planar panel, or with `bends` empty a curved panel |
| `stationary_at` | optional; with `bends` arcs of a contour roll, the point `[x, y]` of the roll's blank (mm along it and across it) whose region of the roll stays fixed, as [`sheet_reference`](../topics/queries.md#sheet_reference) answers a pick (`blank_at`); left out, the roll's start stays ([chosen arcs of a Contour Roll](../topics/insert-sheet-parts.md#unfold-and-refold-of-chosen-arcs-of-a-contour-roll)). Of no effect otherwise |
| `bends` | the distinct bends to open; empty: the curved `stationary` panel is laid flat |

**Opening bends.** Unselected bends keep their folded shape and move rigidly with their panels. The labelled panel/bend graph is traversed from the fixed panel across the registered tangent ports; coplanar panels whose boundaries meet along a curve (a disc of a Face filling a round hole of another of its regions, which no straight port pairs) are one material and move together. A developed bend becomes the neutral strip `[0, BA] x axial` in the tangent plane of the side it is reached from: the front surface continues the neighbouring front surface, developed lengths are neutral-surface lengths `|angle| * (r + K*t)`, and the panel beyond follows it rigidly. These fail explicitly: a bend already open, a bend selected twice, a missing or stale bend record (its allowance does not match the current rules), a stationary domain that is not a planar panel, material not connected to the fixed panel through registered seams, and a second graph path whose placement does not close (a non-developable cycle). Coplanar developed material of distinct panels and strips must not overlap (shared seams are not overlaps); a self-overlap names both domains. Folded configurations are checked for collisions by the constructed solid. The [sheet_state](../topics/queries.md#sheet_state) query's `opened` lists each open bend with the Unfold that opened it (`by`) and its fixed panel (`stationary`).

**Laying a curved panel flat** (`bends` empty). `stationary` is a curved panel (a cylindrical or conical face converted to sheet metal, [sheet_convert](../topics/feature-definitions.md#sheet_convert)). The panel's chart is already its development (`u` round the axis at the neutral radius, `v` along it); it keeps its material coordinates, curve identities and lineage, and its embedding becomes the plane the Flat Pattern lays it in (touching the face's front where its outline starts). [sheet_state](../topics/queries.md#sheet_state)'s `opened_panels` lists `{"panel", "by", "folded"}`: the panel, the Unfold and the embedding it had, moved with the body (a Move, a copy). The body is then an ordinary planar sheet: a sketch on its front, an Extrude cut, a Hole, `sheet_cut`, `sheet_perforate` and the other features that cut a flat panel re-derive or trim its chart in those coordinates. Refused in words (no ids): an empty `bends` with a flat fixed face (`the fixed face is flat: select the bends to open; Unfold with no bends lays a curved face flat`), a panel laid flat already, a curved panel that is not the sheet's one face or has bends, an eccentric cone, a lofted transition, a rolled profile or a sheet laid out by triangulation (the Flat Pattern lays those flat).

Nested and partial Unfold/Refold operations are ordinary timeline features: suppression, rollback, Undo and reopening give the configuration of the features before the marker. Each Unfold and Refold rebuilds from the current material and never restores an old shape.
