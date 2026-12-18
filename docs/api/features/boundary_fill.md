# `boundary_fill`

A `boundary_fill` feature makes solids of the cells that tool bodies enclose, with `add_feature` and `edit_feature`, preview, Undo and persistence; the application's Boundary Fill command makes and…

A feature definition of type `boundary_fill` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Boundary Fill](../topics/boundary-fill.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `operation` |  |  |  |  | `new_body` (a body per cell, in the order of the points, `<feature>.b<i>`), `new_component` (the same in a new component), or `join`, `cut` and `intersect`: the cells together are one tool that works… |
| `remove_tools` |  |  |  |  | takes the tools out of the design before the operation; a removed tool cannot be a participant. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "boundary_fill", "tools": ["F2.b0", "F4.b0"], "cells": [[15, 15, 15], [5, 5, 5]],
 "operation": "new_body", "remove_tools": false}
{"type": "boundary_fill", "tools": ["F2.b0", "F4.b0", "F6.b0", "F8.b0"], "planes": ["F9", "xy"],
 "cells": [[10, 10, 15]], "operation": "new_body"}
```

## In the reference

A `boundary_fill` feature makes solids of the cells that tool bodies enclose, with `add_feature` and `edit_feature`, preview, Undo and persistence; the application's Boundary Fill command makes and edits it (app/COMMANDS.md, "Boundary Fill"):

```json
{"type": "boundary_fill", "tools": ["F2.b0", "F4.b0"], "cells": [[15, 15, 15], [5, 5, 5]],
 "operation": "new_body", "remove_tools": false}
{"type": "boundary_fill", "tools": ["F2.b0", "F4.b0", "F6.b0", "F8.b0"], "planes": ["F9", "xy"],
 "cells": [[10, 10, 15]], "operation": "new_body"}
```

- With solid tools only, the tools' faces divide space into cells; a cell is all of the space inside every tool that holds its point and outside every other tool (several solids where that space falls apart). `cells` gives a point inside each cell to fill, in the coordinates of the feature's component. Two points in one cell fill it once, with a warning.
- Surface bodies and planes as tools: `tools` may hold surface bodies besides solids, untrimmed and overlapping, and `planes` plane references written as Split Body's plane tool is (origin planes `"xy"`, construction planes `"F9"`, planar faces `{"body", "face"}` as their whole plane, fixed planes `{"origin", "normal"}`; with planes `tools` may be left out, planes alone need four or more). A plane is cut to a square reaching past the box of the tools and the points (with planes alone, of the points where three planes cross); the pieces of the i-th plane are named `<feature>:plane<i>`. A point in a region the tools leave open fails in words, `the tools do not close off the region of a cell: it is open where the surfaces end; …`, its places the point and points along the tools' free edges where the region leaks out (found by dividing the faces again inside a box that closes the region off); a point on a face fails too. The preview's tool is every closed region, which the panel draws see-through.
- `operation`: `new_body` (a body per cell, in the order of the points, `<feature>.b<i>`), `new_component` (the same in a new component), or `join`, `cut` and `intersect`: the cells together are one tool that works on `participants` as an extrusion's tool does (none: all bodies of the component, the tools that stay among them; a cut that splits a body makes bodies of the pieces, Body ids of a split's pieces).
- `remove_tools` takes the tools out of the design before the operation; a removed tool cannot be a participant. Without it the tools stay as they are.
- Names: a cell's faces are pieces of the tools' faces and keep their names (`F2:top`, pieces of one face side by side merged again, others numbered `#k`), as a boolean keeps them; the fill gives no names of its own.
- Refused: no tools and no planes, a tool or a plane listed twice, a plane reference that is not a plane, fewer than four planes alone, no points, participants of a new body. Failures: a point inside no tool (`the point (50, 50, 50) is inside no tool body: no enclosed cell there`) or on a tool's boundary, a point in an open region, a mesh body as a tool, a join, cut or intersection that reaches no participant.

The `boundary_regions` query lists the closed regions of tools and planes for the panel, at the timeline marker, and places points among them:

```json
{"query": "boundary_regions", "tools": ["F2.b0", "F4.b0"], "planes": ["F9"], "points": [[10, 10, 15]]}
→ {"regions": [{"point": [10, 10, 15], "min": [0, 0, 5], "max": [20, 20, 25]}],
   "places": [{"region": 0}]}
```

Each region has a point inside it (its centre of mass where that is inside), in the order of the points (x, then y, then z); a place is `{"region": i}`, `{"on_face": true}` or `{"open": true, "gap": [...]}`. The regions are those of the faces (as with a surface or a plane among the tools) also for solids alone, whose cell holding such a point may be larger.
