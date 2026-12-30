# `sheet_fold`

Fold bends a flat panel along a straight sketch line: the line's finite interval divides the panel into stationary material, a finite allowance strip and moving material.

A feature definition of type `sheet_fold` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › sheet_fold](../topics/feature-definitions.md#sheet_fold).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "angle": 1.5707963267948966,
    "body": "F3.b0",
    "line": {
      "curve": "c1",
      "sketch": "F4"
    },
    "panel": {
      "feature": "F3",
      "slot": 0
    },
    "position": "bend_line",
    "relief": {
      "depth": 3,
      "type": "round",
      "width": 2
    },
    "stationary_side": "left",
    "type": "sheet_fold"
  }
}
```

## In the reference

Fold bends a flat panel along a straight sketch line: the line's finite interval divides the panel into stationary material, a finite allowance strip and moving material. Board also folds along arcs: [along a curved line](../topics/insert-sheet-parts.md#sheet_fold-along-a-curved-line).

```json
{"type":"sheet_fold","body":"F3.b0","panel":{"feature":"F3","slot":0},
 "line":{"sketch":"F4","curve":"c1"},"stationary_side":"left",
 "angle":1.5707963267948966,"position":"bend_line",
 "relief":{"type":"round","width":2,"depth":3}}
```

| Field | Meaning |
|---|---|
| `body`, `panel` | The sheet body and its flat panel. |
| `line` | `{sketch, curve}`: a directed straight sketch line on the panel's front or back surface (on the back surface it lies across the thickness at the same place). |
| `chain` | The further curves of a line of several, ids of the same sketch ([along a curved line](../topics/insert-sheet-parts.md#sheet_fold-along-a-curved-line)). |
| `stationary_side` | `left` or `right` of the directed line, always given. |
| `angle` | The signed angle, nonzero and at most 180 degrees. |
| `position` | Where the bend lies against the line: `inside`, `outside`, `bend_line` (default), `edge` (the bend starts at the line), `side_tangent`, as a flange's position ([sheet_flange](../topics/feature-definitions.md#sheet_flange)); `bend_end`: the bend ends at the line and starts its whole allowance before it, so the moving side beyond the line keeps its length. |
| `radius` | Overrides the rules' inside radius. |
| `relief` | The bend relief at an end of the line inside material, as a flange takes it (`slit` for Tear included); omitted: the rules' `bend_relief`. |
| `allowance` | The fold's own allowance in place of the rules': any of the [allowance methods](../topics/sheet-process-profiles.md#allowance-methods), its slots under `allowance.`; a `crease_table` without rows picks the rules' rows in its own `direction` (and `flute`) ([A fold's own allowance](../topics/sheet-process-profiles.md#a-folds-own-allowance)). With `kerf_bend` the fold is a living hinge ([Kerf bends](../topics/sheet-process-profiles.md#kerf-bends-living-hinges)): K 0.5, a least radius from the slit lattice, refused below it. |

Bends already connected to the panel move rigidly with their branch; their sign, radius and material parity stay as they are.

**Holes and windows.** The line may cross holes and cut windows of the panel: the bend's two lines then run through material in stretches, each stretch its own piece of the generated curve (numbered along the bend's axis) with a seam of its own, and the bend's strip keeps the openings.

**Oblique edges and lines past the outline.** The line may cross edges at angles other than 90 degrees, or run past the outline: the bend's strip is bounded by the outline (the crossed edges continued across the strip), so its two tangent lines can end at different places along the line, and each seam covers the part of its line that has material. A seam that still cannot pair is refused with the bend's name and the boundary curve where the two sides of the seam part.

#### Fold: the ends of the line

- **An end inside material** gets the bend relief.
- **An end on the outline or past it** gets no relief. Where material of the panel lies within the bend's reach past that end (an edge oblique to the line, such as a line drawn exactly from edge to edge of a trapezoid), the bend runs on past the end as far as the outline closes across it (the end's own oblique or kinked edges, such as a wall's side running on past a corner notch), so that side folds whole and its edges stay straight across the strip. Where material comes into the bend's reach again further on (another wall of the blank beyond a notch), the bend's extent stops halfway between; that material is not cut.
- Where the material within the bend's reach runs on past the end and meets material across the line's continuation before the outline closes (a wall beside a slot past the end, a notch narrower than the bend), the bend ends at the end of the line, torn from that material by a slit the Tear clearance (0.00001 mm) wide across the bend, from that clearance behind its start line, as a Tear relief is.
- Past the bend's extent, material goes with the side it is joined to: with the moving panel when it reaches the bend's moving tangent line through material past the end, otherwise with the stationary panel. A seam of an earlier bend there goes with the material it lies on. Moving material that also runs on around the end into the stationary side is refused: `Past an end of the Bend Line, the material on its moving side runs on around the end into its fixed side, so the two sides cannot fold apart. Cut a relief from the end of the line to the outline, or draw the line to where the sides part.`

The Flat Pattern of such a fold is the outline it was folded from, less the slits' Tear clearance.

#### Fold: refusals

- A line with no material of the panel beside it on one side anywhere along it (drawn along an edge of the face, such as the seam between two regions of a Face that the bend lines divide, or outside the face) is refused before anything is cut: `The Bend Line runs along an edge of the face or outside it: the face has no material on the line's fixed side to stay in place. ...` (or `moving side to fold`), with the advice to draw the line across the face (a Face made from the outline without its bend lines) or to bend along that edge with Bend.
- An earlier bend's seam on the panel that lies past the fold's near tangent along the line's extent (or an inside end's relief) is refused: `fold strip crosses an existing tangent port`. A seam wholly beside that extent, past the line's ends where the fold cuts nothing out, stays on the panel it is on (a folder blank's flaps fold one by one, beside each other's seams).
- A fold whose two sides an earlier bend also joins (a first fold whose line crossed both arms of a U- or V-shaped panel, then a fold between the arms) cannot turn one half of that bend and keep the other: it is refused naming the earlier feature as the browser shows it and what to do instead, e.g. `This fold would also have to bend SheetFold1, whose bend joins both sides of the fold line. Fold here before SheetFold1, or make SheetFold1 with a separate line on each side.`
- A line ending inside material whose end relief would reach the seam of a bend with the panel (a line along a neighbour's bend start, ending closer to its Tear slit than the relief is wide) is refused before anything is cut: `the fold's bend relief at an end of its line reaches into a bend beside that end: a fold line that stops further from that bend, or a narrower relief, leaves the bend whole`.
