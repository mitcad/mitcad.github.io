# `sheet_refold`

Refold: closes bends an earlier [sheet_unfold](../topics/feature-definitions.md#sheet_unfold) of the same body opened, or folds back the curved panel it laid flat.

A feature definition of type `sheet_refold` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › sheet_refold](../topics/feature-definitions.md#sheet_refold).

## Fields

The section below describes its fields.

## Example

```json
{"type":"sheet_refold","body":"F3.b0","unfold":"F5",
 "bends":[{"feature":"F4","slot":0}]}
{"type":"sheet_refold","body":"F3.b0","unfold":"F5"}
```

## In the reference

Refold: closes bends an earlier [sheet_unfold](../topics/feature-definitions.md#sheet_unfold) of the same body opened, or folds back the curved panel it laid flat.

```json
{"type":"sheet_refold","body":"F3.b0","unfold":"F5",
 "bends":[{"feature":"F4","slot":0}]}
{"type":"sheet_refold","body":"F3.b0","unfold":"F5"}
```

| Field | Meaning |
|---|---|
| `body` | the sheet-metal body |
| `unfold` | an earlier `sheet_unfold` of the same body |
| `bends` | the subset to close; empty or left out: every bend still open by that Unfold |

**Bends.** A bend opened by another Unfold, or one not open, is refused. Refold holds the panel that the Unfold held, so it restores the folded placement exactly. It rebuilds the cylinder from the bend's own radius, angle, K and material-side parity at the current material; it never restores an old shape, so material edited while the bend was open is folded with it.

**A curved panel laid flat.** Refold of that Unfold, with `bends` empty, gives the chart its `folded` embedding back: what was cut while it lay flat is wrapped onto the face at the same `u` and `v`, the same places round and along it, and the Flat Pattern shows it. Editing the cuts earlier in the timeline, undo, redo and reopening give the same correspondence. Refused in words: a Refold with `bends` of such an Unfold (`the Unfold laid a curved face flat and opened no bends: leave the bends empty to fold the face back`), of a face that is not the sheet's one face any more (a flange, bend or face added), of a bead or punch pressed into it, of material reaching past the cylinder's development, and of an Unfold whose face is not flat any more.
