# `flat_pattern`

Gives the flat pattern of a sheet-metal body: every bend developed while the fixed panel stays, with its outlines and bend lines in the fixed panel's coordinates.

A query of [Measure › A sheet body's Flat Pattern boundary](../topics/measure.md#a-sheet-bodys-flat-pattern-boundary). Asked as `{"query": "flat_pattern", …}`.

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

- A sheet whose Flat Pattern cannot be developed has `flat_pattern` with `refusal`, the Flat Pattern's own words why (*the Flat Pattern of Bracket is invalid: …*), and `detail`, the agent's text with the ids, where it says more.

## In the reference

The answer for a whole body (`{"body": …}`, its entity form `{"kind": "body", …}` or its name) that is a sheet-metal body at the marker has `flat_pattern`, the lengths of its developed blank's boundary in mm:

- `outer_boundary_length`: the outer contour of the blank (of each piece of material, added together): the outer cutting perimeter;
- `inner_boundary_length`: its holes and cut-outs added together;
- `boundary_length`: the two added.

They are the lengths of the contours the Flat Pattern DXF cuts (`CUT_OUTER` and `CUT_INNER`), read from the developed outline the developed solid (`flat_pattern_shape`) is made of: each region's first contour is outer, its others inner, consecutive pieces of one line or circle joined, a Tear's slit closed across its mouth and counted once as its cut line, as the drawing writes it. Bend lines, tangent lines, facet lines, beads and forms are no boundary. Lines, arcs and circles are exact; an ellipse or spline contour is measured along the curve. The pattern is developed with the Flat Pattern item's settings, or, for a sheet without an item, with those a new item gets, as an export takes them. A sheet whose Flat Pattern cannot be developed has `flat_pattern` with `refusal`, the Flat Pattern's own words why (*the Flat Pattern of Bracket is invalid: …*), and `detail`, the agent's text with the ids, where it says more. A body that is no sheet, a face, an edge, a vertex and a datum have no `flat_pattern`. On a folded part an edge across a bend is an arc of the inner or outer skin, whose length is not the bend's developed length: only these values are the blank's.

```json
{"query": "measure", "a": {"body": "F3.b0"}}
→ {"a": {"kind": "body", "volume": …, "area": …,
         "flat_pattern": {"outer_boundary_length": 382.619…,
                          "inner_boundary_length": 31.415…,
                          "boundary_length": 414.035…}}}
```

Measure shows them under Bodies as the group **Body 1: Flat Pattern** with **Total boundary length**, **Outer** and **Inner** (*Measure: face sets with Tangent Chain and a sheet's Flat Pattern*).

## Also described in

- [Measure](../topics/measure.md)
- [Feature definitions › Sheet corners away from bends](../topics/feature-definitions.md#sheet-corners-away-from-bends)
- [Sheet-metal bodies › Bend reliefs](../topics/sheet-metal-bodies.md#bend-reliefs)
- [Feature definitions › sheet_punch](../topics/feature-definitions.md#sheet_punch)
- [Feature definitions › sheet_bead](../topics/feature-definitions.md#sheet_bead)
- [Queries › sheet_bodies](../topics/queries.md#sheet_bodies)
- [Queries › flat_pattern](../topics/queries.md#flat_pattern)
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
