# `sheet_contour`

Contour Flange without an edge: a new sheet bent along an open chain of sketch lines.

A feature definition of type `sheet_contour` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › sheet_contour](../topics/feature-definitions.md#sheet_contour).

## Fields

The section below describes its fields.

## Example

```json
{"type":"sheet_contour","rules":"F1","sketch":"F2","curves":["c1","c4","c6"],
 "width":50,"side":"right","reverse":false,"radius":3}
{"type":"sheet_contour","rules":"F1","sketch":"F2","curves":["c1","c4","c6","c9"],
 "width":30,"width2":10,"side":"center","new_component":true}
```

## In the reference

Contour Flange without an edge: a new sheet bent along an open chain of sketch lines. The Contour Flange command (Sheet Parts › Create, after Flange) makes a `sheet_contour` when no edge is picked; on an edge of an existing sheet the same section is a [sheet_contour_flange](../topics/feature-definitions.md#sheet_contour_flange) on that sheet. It has `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence. Its rules are taken as a Face takes them ([sheet_face](../topics/feature-definitions.md#sheet_face)): a `sheet_rules` uid, or the rules' definition inline (a `sheet_rules` feature is added just before it in the same undo step). The geometry and its conventions are in docs/sheet-metal.md.

```json
{"type":"sheet_contour","rules":"F1","sketch":"F2","curves":["c1","c4","c6"],
 "width":50,"side":"right","reverse":false,"radius":3}
{"type":"sheet_contour","rules":"F1","sketch":"F2","curves":["c1","c4","c6","c9"],
 "width":30,"width2":10,"side":"center","new_component":true}
```

| Field | Meaning |
|---|---|
| `rules` | The `sheet_rules` feature (or its definition inline, above). |
| `sketch`, `curves` | Sketch lines joined end to end, in the order the chain runs: the first line runs away from the second; a single line runs from its start. A line touching none of the chain before it starts a further chain (below). An arc between two lines is the bend there ([Arcs in a Contour Flange's chain](../topics/sheet-process-profiles.md#arcs-in-a-contour-flanges-chain)). |
| `width` | The sheet's extent along the sketch's normal (against it with `reverse`); with `symmetric`, its whole width. Above 0. |
| `side` | `right` (the default) or `left` of travel, seen from the sketch's front: the material's side of the chain; `center`: the lines are the sheet's middle (below). |
| `reverse` | The width runs against the sketch's normal (with `width2`, both widths turn). |
| `radius` | The bends' inside radius for this feature only (default: the rules'; the rules keep theirs). Above 0. |
| `width2` | Two Sides: the sheet also runs that far on the other side of the sketch plane, against `width`'s way; 0 or more. |
| `symmetric` | Symmetric: `width` is the whole width, split evenly about the sketch plane. Not with `width2`. |
| `new_component` | New Component (below). |
| `length`, `lines` | Measured: what the lines' lengths are, virtual sharp to virtual sharp or the finished straights ([Contour Flange by Tangent Length](../topics/insert-sheet-parts.md#contour-flange-by-tangent-length)). |

The chain is the sheet's surface on the rules' reference side, the material on `side` of it. Every corner is the virtual sharp of a bend of `radius`. The new body is `<feature>.b0`; panel `i` is the straight part of line `i` (slot `i`, its curves `g<50+100i>` to `g<53+100i>`, `51` at its far end), bend `i` (slot `i`) joins panels `i` and `i+1`.

- **Centred** (`side: "center"`): half the thickness on each side of the lines. The sheet is built from the lines moved half the thickness to the left of travel (each line moved square to itself, the corners where the moved lines meet) with the material on their right, so its bends, setbacks and Flat Pattern are those of that surface.
- **Several chains.** Each chain is a sheet body of its own: chain `k` (from 0) is `<feature>.b<k>`, its panels and bends in the slots from `1000k` (panel `i` of chain `k` is slot `1000k + i`, its curves `g<50+100s>` to `g<53+100s>` for its slot `s`).
- **New Component** (`new_component`): the sheet bodies go into a new component placed in the feature's own, as an Extrude's New Component; the rules and the sketch stay where they are. The bodies' sheet states go with them (their owner is the new component) and keep naming the rules, which a sheet feature reads wherever they are. A Flange, a Hem or another sheet feature on such a body is added in the new component (`add_feature`'s `component`; the application's Flange and Hem activate that component on the pick), as any feature on that component's bodies; added in the feature's own component it fails, the body not being one of that component's.

A definition without `side`, `width2`, `symmetric` and `new_component` is a sheet with the material on the right, one way, one chain, in the feature's component.

Refused in words: curves that are not lines or do not join, lines in one line, a line not longer than the setbacks of its bends; with `center`, a line too short for its moved corners or two lines that turn back onto each other; `width2` with `symmetric` (`a symmetric contour flange has one width, split evenly about the sketch plane`); a curve listed twice; a line that touches the chain before it elsewhere than at its end, chains that meet, more than 1000 chains or a chain of more than 999 lines; a `width` or `radius` not above 0 and a negative `width2`.

The Contour Flange command offers these options when no edge is picked (app/COMMANDS.md, "Contour Flange's options").
