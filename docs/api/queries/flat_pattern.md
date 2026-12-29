# `flat_pattern`

Gives the flat pattern of a sheet-metal body: every bend developed while the fixed panel stays, with its outlines and bend lines in the fixed panel's coordinates.

A query of [Queries › flat_pattern](../topics/queries.md#flat_pattern). Asked as `{"query": "flat_pattern", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "body": "F3.b0",
  "query": "flat_pattern"
}
```

## Refusals and errors

- A sheet feature's refusal on such a body is its own;

## In the reference

The Flat Pattern of a sheet-metal body as evaluated at the marker ([Flat Pattern](../topics/flat-pattern.md)). An MCP read-only query.

```json
{"query": "flat_pattern","body":"F3.b0"}
```

Omitting `body` lists every item. Every bend is developed while the fixed panel stays where it is, seen from the item's Seen From side ([Seen From and the drawing's frame](../topics/flat-pattern.md#seen-from-and-the-drawings-frame)).

**A valid answer** has `status: "valid"`, the source `sheet_version`, `stationary`, `x_axis`, `reference_side`, `thickness`, the 3D `frame` of the drawing on the viewed surface in the body's coordinates (`origin`, `x_axis`, `y_axis`, `normal`; its normal away from the material), `regions` (the union of all developed charts: one closed material region, exterior loop first, then holes, as exact bounded curves), the developed `area`, the developed solid's `volume`, 2D `bounds`, `domains` (`domain` and `to_flat`, each chart's isometry into the drawing), `bends`, `settings` (the item's, its kept `bend_order` among them) and `bend_order`. Each bend has `bend`, signed `angle`, `radius`, `k_factor`, `allowance`, `direction` (`up` when its inside is on the viewed side, otherwise `down`), `centerlines` at `u = BA/2` and `tangents` at `u = 0` and `u = BA`, each line clipped to the bend's remaining material; a kerf bend's also has `slits`, the slits in place of reliefs ([Kerf bends](../topics/sheet-process-profiles.md#kerf-bends-living-hinges)). `bend_order` is `{"set": false, "bends": [{"number": 1, "bend": {"feature": "F5", "slot": 0}}, …], "automatic": [{"feature": "F5", "slot": 0}, …]}`: `set` whether an order is kept, `bends` the order in force with numbers, `automatic` the sheet's bends in their automatic order (also while an order is set; empty for a sheet without bends).

A valid answer also has:

- `tears`: each Tear bend relief's slit as one cut line `{start, end, length}`, from the middle of its mouth on the outline to the middle of its bottom, in flat coordinates (a notch of the outline whose bottom is the Tear clearance long between two sides square to it). The outline and its area keep the notch as the body has it. The blank of a fold whose bend ends at a line torn by a slit is the blank less the slits' Tear clearance.
- `forms`: one per punch (`feature`, `form`, `"component"` for a component's form, `flat`, `direction` `up` when the forms stand out of the viewed side, `points`, and `curves` as lines, arcs and circles in flat coordinates); empty without forms ([sheet_punch](../topics/feature-definitions.md#sheet_punch)).
- `beads`: `feature`, `direction`, `outline` and `centerlines` as lines and arcs in flat coordinates ([sheet_bead](../topics/feature-definitions.md#sheet_bead)).
- `approximation`, for a sheet laid flat by triangulation ([sheet_convert](../topics/feature-definitions.md#sheet_convert) with `development` `triangulated`): `method` (`triangulation`), `triangles`, `edges` (the largest difference, mm, of a length along the pattern's edges from the faces'), `across` (of a length across it: the faces' lines between the edges, the straight lines between them, the diagonals not laid), `seam` (opened at a seam), `holes` (the number of holes laid out) and `folds` (`start`, `end` in flat coordinates and `angle` in degrees, positive folded towards the side seen: where two triangles meet at 0.01° or more; kept only where there is material). A pattern split where its strip's edges meet is two fans touching at a point: the Flat Pattern builds a blank of each fan and shows them together, and its `area` and `volume` are both fans'.

**Other answers.** A sheet without a body or sheet state at the marker gives `status: "unavailable"`; an invalid sheet, a stale or inconsistent development, a self-overlap or a developed solid that does not build gives `invalid`; a later failure that blocks the sheet gives `blocked`. They return `diagnostics` and no `regions`, so nothing can be exported from them. For an invalid or blocked sheet the one diagnostic says why in words, as a sheet feature on that sheet does: the feature that took the sheet meaning away by its name, its reason and what can be done, without internal ids:

- a change that only removed material points to Sheet Cut (`this body is no longer sheet metal: Extrude2 changed it in a way its sheet metal cannot hold (the cut keeps the cutter's walls, …); to cut across bends, use Sheet Cut instead`); so does a change without a sheet-metal form, such as a Scale;
- one that added material points to the sheet's features that add it (`… (it adds material where it crosses a bend); to add material to sheet metal, use Face, Flange or Extend instead`);
- an import's fallback, the body its file stores in place of an item the import could not rebuild (a base feature that replaces the body), says so, why that body is no sheet and that the feature's import note gives the import's reason (`this body is no longer sheet metal: the import could not rebuild Flange5 and took the body the file stores for it, which its sheet metal cannot hold (the file's body adds material outside the sheet's flat faces); the feature's import note says why it was not rebuilt; to unfold the finished part, convert it with Convert to Sheet Metal`); where the feature carries the import's note (`Stands in for Flange4 (sheet walls … pass through each other. …)`), the diagnostic names the import's own reason from it instead, the first item's reason in its brackets, its first sentence (`this body is no longer sheet metal: the import could not rebuild Flange4 (sheet walls Flange4 (bend) and Flange4 (bend 4) pass through each other) and took the body the file stores for it, which its sheet metal cannot hold (the file's body adds material outside the sheet's flat faces); to unfold the finished part, convert it with Convert to Sheet Metal`); without a note (a base feature made by a script) it points to the note. A sheet feature's refusal on such a body is its own;
- the feature that failed on a blocked sheet (`this body's sheet metal is blocked: Move1 failed on it`).

The browser's Flat Pattern row shows that diagnostic. The sheet's stored diagnostics with the features' ids are its `causes` (`feature`, `message`), for agents. Every other diagnostic is in words too: the body is "this body", the walls a failed development names are named by their features as the timeline names them (`SheetFlange3`, `SheetFlange3 (wall 2)`, `SheetFlange1 (bend)`), the feature of an overlay by its name; the same diagnostics with the ids (`body F3.b0 has no Flat Pattern`, `panel F6 slot 0 does not develop flat: …`) are its `details`, given only where they differ.

## Also described in

- [Measure](../topics/measure.md)
- [Measure › A sheet body's Flat Pattern boundary](../topics/measure.md#a-sheet-bodys-flat-pattern-boundary)
- [Feature definitions › Sheet corners away from bends](../topics/feature-definitions.md#sheet-corners-away-from-bends)
- [Sheet-metal bodies › Bend reliefs](../topics/sheet-metal-bodies.md#bend-reliefs)
- [Feature definitions › sheet_punch](../topics/feature-definitions.md#sheet_punch)
- [Feature definitions › sheet_bead](../topics/feature-definitions.md#sheet_bead)
- [Queries › sheet_bodies](../topics/queries.md#sheet_bodies)
- [Flat Pattern › Bend Order](../topics/flat-pattern.md#bend-order)
- [Flat Pattern › DXF export](../topics/flat-pattern.md#dxf-export)
- [Insert Sheet Parts › sheet_swept_flange](../topics/insert-sheet-parts.md#sheet_swept_flange)
- [Flat Pattern views](../topics/flat-pattern-views.md)
- [Picks on drawing views › Edges and faces stored as splines](../topics/picks-on-drawing-views.md#edges-and-faces-stored-as-splines)
- [Tangent lines of a Flat Pattern view](../topics/tangent-lines-of-a-flat-pattern-view.md)
- [Annotations on drawing views › Picks on drawing views › What a click picks](../topics/annotations-on-drawing-views.md#what-a-click-picks)
- [A quote package for a manufacturing service](../topics/a-quote-package-for-a-manufacturing-service.md)
- [.par, .psm and .asm import](../topics/par-psm-and-asm-import.md)
- [Tear slits in Flat Pattern views](../topics/tear-slits-in-flat-pattern-views.md)
