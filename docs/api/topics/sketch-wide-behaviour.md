# Sketch-wide behaviour

What holds for a sketch as a whole, beyond the lists its [definition](../topics/feature-definitions.md#sketch) stores: its evaluation and profile regions, the entities that stand for its axes and origin, the order of its items and its work steps, its closed loops, its length decimal places, when it stays shown, what an edit holds, and its curves written to a file.

## Evaluation and profile regions of a sketch

Evaluation solves the sketch: an over- or inconsistently constrained sketch fails with the conflicting constraint ids; a solve that does not converge is tried again at a tolerance of 1e-7 of the sketch's size, so that fixed geometry that misses itself by rounding still solves. It then cuts the non-construction curves into profile regions: the faces of the planar arrangement, with islands as holes. Overlapping shapes split into separate regions, and curves on each other (a circle drawn twice) bound them once, the one with the lower id; a spline that follows a curve within a micron, a projected edge, replaces it: they are one edge.

A region reference whose key the changed sketch does not have means the regions inside the outline its key traces on the changed curves (all pieces of a region the change split), else the region with the most curves in common, with a warning (see [Profile references after a sketch change](../topics/profiles.md#profile-references-after-a-sketch-change)). A region whose hole is a circle that touches its outer boundary at a point (tangent circles) is one face (the hole shares the boundary's vertex there); regions beside such a region are united as faces before a feature extrudes, revolves or sweeps them.

A file's `shapes` (rectangles and circles, an early form of the definition) are read as entities, constraints and dimensions with the same curve ids and parameters.

## The sketch's axes and origin as entities

Constraints and dimensions refer to the sketch's own x and y axes and its origin through entities that stand for them, made on demand the first time something refers to them (`sketch.axis`):

```json
{"cmd": "sketch.axis", "sketch": "F1", "axis": "x"}
→ {"entity": "c4", "new": true, "entities": ["p5", "c4"], ...}
{"cmd": "sketch.axis", "sketch": "F1", "axis": "x"}
→ {"entity": "c4", "new": false, ...}
```

- `axis`: `"x"`, `"y"` or `"origin"` (anything else is refused: `unknown axis “z” (x, y or origin)`).
- **The origin** is the sketch's fixed point stored at [0, 0] (the one drawing makes when it snaps to the origin): the first such point that is not projected. Without one, `sketch.axis` makes it.
- **An axis** is a fixed construction line from the origin point (made first when there is none) to a fixed point 100 mm along the axis (`AXIS_LENGTH`). The line and that far end carry `"axis": "x"` (or `"y"`) in the sketch definition and the `sketch` query; the origin point does not. Only the line's direction counts: constraints and dimensions take it as the infinite axis (`coincident` puts a point on it, `point_line_distance` is a point's distance from it, `angle` a line's angle to it, `symmetric` mirrors about it), and as construction geometry it bounds no profile. The app draws the axis across the view instead of the line and does not show its far end (Sketch Dimension and the constraint tools).
- **One of each.** An entity that is there is returned with `"new": false`, and nothing changes: no undo step. A new one is one undo step `Axis in Sketch1`, and the result has the editing commands' fields (`entities`, `status`, …) besides `entity` and `"new": true`. The app runs it inside the action that needs it and merges the steps (`merge_undo`), so undo takes the axis back with the constraint or dimension.
- A sketch without `axis` flags reads and saves as it is. Copies (move, mirror, patterns) do not copy the flag. The DXF export (`export_sketch`) leaves the axes' lines out, also with `construction`.
- **Mirror about an axis:** `sketch.mirror` takes `"axis": "x"` or `"y"` as well as a line; the axis is made (as `sketch.axis` makes it) in the mirror's own undo step `Mirror in Sketch1`, and the copies are symmetric about it. Its made line's `c` id works as any line.
- **Not redundant:** a fixed line whose both end points are fixed (an axis line, a projected line) is held in the solve by its points' fixes alone, so the sketch's `redundant` does not list it; the line stays `"fixed": true` in the definition and the `sketch` query. So is every fixed curve made only of fixed points: an arc with its centre and ends, a spline with its control or fit points (as a projection makes them). A circle or an ellipse keeps its own fix (its radius), and a set of fixes that only repeat each other (a projected arc's three points, which its own equation ties; a projected circle's centre) is not listed either.

## The order of a sketch's items

The `sketch` query's `order` lists the ids of the sketch's points, curves, constraints and dimensions (`p1`, `c3`, `k1`, …) in the order they were made; sketch mode's list of the sketch's work steps in the timeline's place follows it ([The work steps of a sketch](../topics/sketch-wide-behaviour.md#the-work-steps-of-a-sketch); app/COMMANDS.md, "The sketch's work steps in the timeline's place"). Texts, patterns, offsets and projections are not listed.

A sketch stores no order across its two numberings, but each numbering gives out its numbers in the order things are made (one more than the largest in use, see [Sketch commands](../topics/sketch-commands.md)), so the points and curves are in creation order by their numbers and the constraints and dimensions by theirs. The two are merged by what a constraint or dimension names: it comes right after the newest point or curve it refers to (and after the constraints and dimensions numbered before it), ahead of the points and curves made later. A curve comes with its points: those numbered after it (the rectangle numbers its lines first, then its corners) follow it at once, so a rectangle lists each line with its new corner and its horizontal or vertical constraint. A constraint that an edit moved onto a newer curve (a trim, a merge of points) is listed after that curve.

## The work steps of a sketch

A sketch records which use of a tool made which of its points, curves, constraints, dimensions and texts: sketch mode lists these work steps in the timeline's place, one cell per step (app/COMMANDS.md, "The sketch's work steps in the timeline's place").

- **Recording.** Every `sketch.*` command whose edit makes items records them as one step: its `id` (`s<n>`, one more than the largest in the sketch), its `kind` (the command's name without `sketch.`: `rectangle`, `add_line`, `project`, `fillet`, `add_constraint`, `add_dimension`, `add_text`, `paste`, `import_svg`, `explode_text`, …; `intersect` for a `sketch.project` with `section`, `split` for a `sketch.break` with `mode` `point`) and the ids of the items, texts (`t<n>`) among them. The command's answer names it: `"step": "s3"`. A command that makes nothing (a drag, a new value) records none.
- **Changed items.** Items a later command changes stay with the step that made them. A `sketch.trim` or `sketch.extend` is a step of its own all the same, also when it only shortens or lengthens its `curve`: the step names that curve as `changed` (and holds what it made, a piece or a constraint, as its own); `sketch.extend_to_meet` names both its curves, `sketch.edit_equation_curve` its curve. A changed curve deleted later leaves the step that changed it too.
- **One go.** `merge_undo` makes the steps recorded after its `depth` one step per sketch, as it makes their undo steps one: what sketch mode's tools and command panels run as several commands (a projected edge chain, a line and the constraints its snaps add, an axis or a body edge made for a pick, a trim dragged across several curves) is one step. It keeps the first one's id; its kind is the first that is not `project`, `axis` or `add_point` (what a tool makes for its inputs), else the first one's. That is for one tool's commands: a whole sketch edit of several tools, which Finish Sketch and Cancel Sketch make one undo step, is merged with `sketch_steps: false` and keeps each tool's step as recorded (a Rectangle, an Offset and a Rectangular Pattern stay three steps when the sketch is edited again). Steps merged in a saved design stay merged.
- **Deletes, undo and redo.** Deleted items leave their step, and a step left with none goes. The steps are part of the sketch's definition, so undo and redo bring them back with the items.
- **Not geometry.** Two definitions that differ only in their steps are equal, and the steps are no part of the definition's fingerprint: a merge of steps evaluates nothing again.
- **Without steps.** A design saved without recorded steps, an import (`.f3d`, FreeCAD, `.ipt`, …), and a sketch added whole with `add_feature`, have none; an `.svg` or `.dxf` inserted with `sketch.import_svg` or `sketch.import_dxf` is one step. The `sketch` query lists each point, curve, constraint and dimension no step holds as a step of its own, without `id` and `kind` (a text no step holds is not listed). Nothing is migrated: such a sketch's later edits record their own steps beside its items.
- **Stored.** The sketch's definition has them as `steps`: `[{"id": 2, "kind": "rectangle", "entities": ["c1", "p5", …], "constraints": ["k1", …]}]` (`constraints` holds its constraints and dimensions; `texts` its texts; `changed` the points and curves it changed that are another step's); left out when there are none.

The `sketch` query's `steps` lists them in the order they were made: each recorded step where its first item comes in [the order](../topics/sketch-wide-behaviour.md#the-order-of-a-sketchs-items), after every recorded step made before it (a step that made no point, curve, constraint or dimension, a text's or a trim that only shortened a curve, comes before the next recorded step, or last), each item no step holds where it comes. Each has its `items` (made or changed) in that order, then its texts; a step that changed curves also `changed`:

```json
"steps": [
  {"id": "s1", "kind": "project", "items": ["p1", "p2", "c3", "p4", "c5"]},
  {"id": "s2", "kind": "rectangle", "items": ["c6", "p10", "p11", "k1", "…"]},
  {"id": "s3", "kind": "trim", "items": ["c3"], "changed": ["c3"]},
  {"id": "s4", "kind": "add_text", "items": ["t20"]},
  {"items": ["p21"]}
]
```

## The closed loop of a sketch curve

`{"query": "sketch_loop", "sketch": "F1", "curve": "c3"}` answers `{"curves": ["c3", "c6", "c8", "c10"]}`: the curves of the smallest closed loop the curve bounds, each once, in the loop's order; what a double-click on the curve selects in the app (app/COMMANDS.md, "Chain selection by a double-click"). The curves of the picked one's kind (construction or not; never both, the sketch's axes and texts left out) are arranged as profile regions are: cut at their crossings, dangling and bridging pieces dropped. Of the regions whose outer loop runs along the curve, the one whose outer loop encloses the least area (its holes counted in) gives the loop, so it passes points where more than two curves meet: on a rectangle with a line leaving one corner, a side gives the four sides. `curves` is empty when the curve bounds no loop (that line, an open polyline), and for a point or an id the sketch's curves lack. The geometry is the `sketch` query's: the last evaluation's solve, else solved by the query, linked projections where their sources are; a sketch that does not solve is an error.

## Sketch curves in loops and chains far from the origin

- A profile of curves or a Boundary Surface loop: ends join and joins inside curves are found by it; the in-plane check allows ten times it.
- A path pattern's sketch chain: a U with ends 10 mm apart 200 km away stays open.
- The Intersection Curve: ends that miss by up to that tolerance (as imported edges may, near the origin up to 1e-6 of the largest coordinate) make one curve.

## A loop through several sketches

See [A loop through several sketches](../topics/feature-definitions.md#a-loop-through-several-sketches) (`boundary_surface`).

## Sketch length decimal places

A design keeps how many decimal places the application's sketch readouts show lengths with, one choice for each length unit (`mm`, `cm`, `m`, `in`, `ft`, and the other units `set_units` reads): switching the design's unit brings back the places chosen for that unit. A unit without a choice of its own shows 4. Beside them it keeps whether decimal sketch lengths drop their trailing zeros (one choice for every length unit), the decimal places of sketch angles in degrees (0 to 12, default 4) and whether angles drop theirs (default: fixed places). With trailing zeros dropped, a value is rounded to the places and then loses its trailing zeros: `25` for a whole value, `12.5` and `12.25` at two places, never `-0`. Only the application's sketch readouts follow them: values, expressions, the solver, its tolerances, Measure and drawing dimensions stay as they are.

Saved with the design, each left out at its default: `sketch_length_decimals` (an object of units by their symbols and their places, `{"mm": 5, "in": 6}`, left out when no unit has a choice), `sketch_length_trim` (left out when false), `sketch_angle_decimals` (left out when 4) and `sketch_angle_trim` (left out when false). Places beyond 12, a key that is no length unit, a value that is no whole number, or a trim that is not true or false makes the file damaged, said in words.

They are set with `set_units` (its entry: [Timeline and parameters](../topics/commands.md#timeline-and-parameters)), in these fields beside `length`:

| Field | Meaning |
|---|---|
| `sketch_length_decimals` | an object of length units and their places, 0 to 12 each; more than 12 is refused (`sketch lengths are shown with 0 to 12 decimal places, not 13`), a key that is no length unit too (`“deg” is not a length unit`) |
| `sketch_length_trim` | bool |
| `sketch_angle_decimals` | 0 to 12; beyond 12 refused (`sketch angles are shown with 0 to 12 decimal places, not 13`) |
| `sketch_angle_trim` | bool |

A refusal changes nothing, not the unit either. The answer is `changed`; one undo step for all of it: `Change Units to in` when the unit changes, else `Sketch Length Decimal Places` when only lengths' places change, `Sketch Angle Decimal Places` when only the angles' settings change, `Sketch Decimal Places` otherwise; none when nothing differs (the unit is the design's and every value is already set).

The `document` query's `units` answers `sketch_length_decimals` (the places of the design's unit), `sketch_length_decimals_by_unit` (the places of every length unit by its symbol, 4 for those without a choice), `sketch_length_trim`, `sketch_angle_decimals` and `sketch_angle_trim`. `export_script` writes the values that are not at their defaults into the script's `set_units`.

A new design starts with the application's preferences for new designs (Preferences: **Default sketch length decimal places** for each unit, **Trim trailing zeros from sketch lengths**, **Sketch angle decimal places**, **Trim trailing zeros from sketch angles**) as its initial state, not a change: no undo step, not modified. The bridge's `new_design_document_with(unit, preset, sketch_display)` makes it, and the projects' `new_design` takes the same object as `sketch_display`: an object of the file's fields above, each optional, a unit's places equal to 4 left out of the design; a field the version does not know, a key that is no length unit or places beyond 12 are refused in words.

## Sketches kept shown for construction features

- `All` (the default, and what a file's import, the CLI and scripts use): a planar sketch hides when its first consumer comes.
- `None`: a shown sketch that gets its first consumer keeps its light bulb on, set in the command's undo step.
- `NonConstruction`: the same while every feature that uses the sketch is construction geometry as the Browser's Construction folder has it: construction planes, axes and points (`construction_*`), coordinate systems and every curve feature (Intersection Curve, Helix Curve, Isoparametric Curve, Blend Curve, Reference Edges, 3D Equation Curve, Curve on Face, Offset Curve, Composite Curve, Curve Through Points, Silhouette Curve). The command that gives the sketch its first other consumer (an Extrude, a Revolve, ...) forgets its light bulb, so it hides in that command's undo step, even when construction features used it before.

With every choice, a sketch already hidden, by hand or as used, stays hidden; losing the last consumer of any kind shows it by default. The choice does not change which features use a sketch, the dependency checks or the Browser's grouping, and a preference change rewrites no light bulb.

## A sketch edit's rolled-back results held

Edit Sketch (2D and 3D sketches, also a sketch of a component's occurrence) rolls the timeline back with `set_marker` and `hold_results` true: the results of the features before the move stay held while the marker is before where it was, and are released once a recompute brings the marker back there or past it (a `set_marker`, or the undo of the marker's move), or to the timeline's end when a feature went during the edit, with the memory cache trimmed to its budget at once. Held results are not dropped for the budget (nor by `clear_cache`), so the move back takes every feature nothing changed for from them: nothing is evaluated after an unchanged edit, whatever the budget, and the bodies keep their display meshes. A move forward or to where the marker is holds nothing; a failed or cancelled move keeps what was held before; Recompute All releases them. `hold_results` defaults to false: a marker moved by hand holds nothing, and the cache budget applies as usual. The answer is that of any `set_marker` (`recomputed`: the number of features evaluated, 0 for the move back after an unchanged edit; `error`); the undo step is the same "Move Timeline Marker".

```json
{"cmd": "set_marker", "position": 1, "hold_results": true}
→ {"recomputed": 0, "error": null, …}
{"cmd": "set_marker", "position": 4}
→ {"recomputed": 0, "error": null, …}
```

## A sketch's curves in an IGES file

A wire path through a whole body, for wire EDM, laser engraving or a cutting table, is a sketch on the cutting plane with a whole-body section in it, written to a DXF or an IGES file:

1. A sketch on the plane that cuts the body (`sketch.create`; an offset or tilted construction plane where no origin plane cuts it).
1. The section of the whole body: `sketch.project` with `body` and `section` (no `source`; linked by default in the application), the application's Create › Project / Intersect › Intersect with the body picked in the Browser. Every curve where the plane cuts the body's faces goes into the sketch, outlines and the contours of holes alike, without picking edge by edge.
1. `export_sketch` to a `.dxf` file, or to an `.igs` or `.iges` file:

```json
{"cmd": "export_sketch", "sketch": "Sketch2", "path": "slice.igs", "units": "mm"}
```

An IGES file of a sketch holds:

- the curves the DXF export writes ([`export_sketch`](../topics/import-and-export.md#construction-geometry-in-a-sketchs-dxf)): every curve of the sketch once, in its solved geometry, the lines of the sketch's axes left out, construction curves and center lines only with `construction`, texts and QR codes as their outlines. The selection is one function for both files, so the two files of one sketch have the same curves;
- each curve as one free curve (an edge without faces) of one body named after the sketch: wire geometry, as a Reference Geometry of curves is written. Nothing of the body the section came from is written, neither its faces nor its solid;
- in sketch coordinates: the sketch plane's x and y with z = 0, the sketch's origin at the file's origin, as the DXF has them;
- in `units`: `mm`, `cm`, `m`, `in` or `ft` (another unit is refused in words: `IGES files are written in mm, cm, m, in or ft`); left out, the design's unit when it is one of those, else millimetres;
- no points: `points` is ignored and the result says `"points": false`.

The result is `{"path", "format": "iges", "curves": <count>, "units", "construction", "points": false}`. Another file type is refused with `<path>: sketches are exported to .iges or .dxf files`. A sketch without curves is refused with `<sketch> has no curves to export`. The export changes nothing (no undo step); the source body and the sketch stay as they are, and a linked section follows edits made before the export.

File › Export offers it with IGES and a design that has sketches: Source Bodies (the default) or Sketch, the sketch, and the file's Unit (app/COMMANDS.md). `mitcad-cli export-sketch <design> <sketch> <out.igs>` and the MCP server's export with `format` `iges` and `sketch` write it too.

## Reported designs of sketch, sheet and pattern edits

Four reported designs are tested as they are, each in its folder under `MITCAD_MITCAD_REPORTED` (never committed; a test is skipped without it).
