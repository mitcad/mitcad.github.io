# `panelize`

A feature that splits planar faces of a body off as panels of one thickness, for cabinetry, with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence.

A feature definition of type `panelize` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Panelize](../topics/panelize.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body`, `faces` |  |  |  |  | planar faces of the body (a face that is not planar fails: `a face to panelize is not planar: panels are made of planar faces`, the face in its places), each listed once, at least one. |
| `thickness` | value | mm |  |  | (a slot, mm, > 0; `the panel thickness must be greater than zero` otherwise): each face's slab is the face extruded this far into the body, intersected with it. |
| `split_remainder` | boolean |  | `false` | no | (default false; the app's Panelize panel has it on for a new Panelize): each loose solid of what is left is a body, as the pieces of a cut are. |
| `remove_remainder` | boolean |  | `false` | no | (default false): the body left after this step is removed, all its pieces (the block inside a cabinet, on the last step). |
| `sheet_parts` | boolean |  | `false` | no | (default false) and `rules`: each panel a sheet part, see [Panelize's Sheet Parts](../topics/panelize.md#panelizes-sheet-parts). |
| `result` |  |  |  | no | `bodies` (default) or `components`. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{"type": "panelize", "body": "F1.b0", "faces": ["F1:side3", "F1:side1"], "thickness": "18 mm"}
{"type": "panelize", "body": "F1.b0", "faces": ["F1:top", "F1:bottom"], "thickness": "t",
 "result": "components", "remove_remainder": true}
```

## In the reference

A feature that splits planar faces of a body off as panels of one thickness, for cabinetry, with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence. It has no kernel family of its own: each slab is the geometry kernel's extrusion of a body face and booleans.

```json
{"type": "panelize", "body": "F1.b0", "faces": ["F1:side3", "F1:side1"], "thickness": "18 mm"}
{"type": "panelize", "body": "F1.b0", "faces": ["F1:top", "F1:bottom"], "thickness": "t",
 "result": "components", "remove_remainder": true}
```

- `body`, `faces`: planar faces of the body (a face that is not planar fails: `a face to panelize is not planar: panels are made of planar faces`, the face in its places), each listed once, at least one.
- `thickness` (a slot, mm, > 0; `the panel thickness must be greater than zero` otherwise): each face's slab is the face extruded this far into the body, intersected with it. Each slab is a body of its own, `<feature>.b<i>` for the i-th face; several solids of one slab are one body.
- What is left of the body (the slabs cut off) stays the body, with its id, so the next Panelize works on it: panels made in an earlier step run through the corners, and the order of the steps decides the joints. Nothing left removes the body.
- `split_remainder` (default false; the app's Panelize panel has it on for a new Panelize): each loose solid of what is left is a body, as the pieces of a cut are. One keeps the body's id and name; the others are new bodies `<feature>.b100000`, `<feature>.b100001` and so on, numbered clear of the panels, and have the body's material and appearance until they get their own. Later evaluations match the pieces with those before by volume and place, so that an edit of the faces or of an earlier feature keeps each piece's id and name. Left out, what is left stays one body in however many solids, as a Panelize saved without the field has it.
- `remove_remainder` (default false): the body left after this step is removed, all its pieces (the block inside a cabinet, on the last step).
- `sheet_parts` (default false) and `rules`: each panel a sheet part, see [Panelize's Sheet Parts](../topics/panelize.md#panelizes-sheet-parts).
- The slabs of one step must not overlap: faces that meet at an edge go in separate steps.
- `result`: `bodies` (default) or `components`. With `components` the document adds a `component_from_bodies` feature right after the Panelize for each panel, in the same undo step: each panel moves into a component of its own, placed where it is. An edit keeps those in step (new faces get one, faces gone and a change to `bodies` remove them; a component that has features, occurrences or drawings of its own refuses that: `Left has features, occurrences or drawings of its own; delete them first, or keep Result Components`). They use the panels, so the Panelize is deleted with its dependents.
- Names: after the recompute, a panel without a name is named by its face's outward normal in the component's axes, `Left` (−X), `Right` (+X), `Front` (−Y), `Back` (+Y), `Bottom` (−Z), `Top` (+Z), else `Panel <n>` (the face's place in `faces`), unique among the bodies of its component (`Left (2)`); the component made for it takes the same name.
- Materials: when the Panelize is added or edited, each panel without looks of its own takes the body's material and appearance (those of the body it was split from when it is a piece without its own; with `components` also the default material of the body's component, which its own component would not give it).

A cabinet of a box is three steps: the sides, the back, then the top and bottom with `remove_remainder`. A 600 × 400 × 300 box with 18 mm panels gives sides of 2 160 000 mm³, a back of 3 045 600 mm³ and a top and bottom of 3 878 064 mm³ each, and no remainder.

### Panelize's Sheet Parts

A [Panelize](../topics/panelize.md) with `sheet_parts: true` makes each panel a sheet part of one panel, so that it is listed with its dimensions in the `sheet_metal_list` query (the Bill of Materials' Sheet Parts tab), goes onto cut sheets with `add_cut_sheet`'s `flat` and is nested like any other sheet part. Left out it is false: the Panelize makes plain bodies. The Panelize panel of the app has it on for a new Panelize.

```json
{"type": "panelize", "body": "F1.b0", "faces": ["F1:side3", "F1:side1"], "thickness": "t",
 "sheet_parts": true}
```

- **Its sheet rules.** When the Panelize is added or edited with `sheet_parts`, the document adds a `sheet_rules` feature right before it, in its component and the same undo step (defaults of new rules: bend radius 1 mm, K-factor 0.44, round reliefs 1 × 2 mm), and writes its uid into the Panelize's `rules`. The rules' `thickness` is the Panelize's own thickness parameter, so a change of either is a change of both (an edit of the Panelize puts it back when the rules were given another). Their `process` is left out, so the material decides it (wood and plastics a laser-cut sheet, metal metal; "Sheet process profiles"): the panels' own material (which they take from the body) first, then the rules' component's. An edit that leaves `rules` out keeps the rules it had; an edit to `sheet_parts` false removes them, unless another feature uses them. Deleting the Panelize (`delete_feature`) deletes its rules too, unless a feature that stays uses them, in the same undo step; the reply's `deleted` lists them. The Sheet Rules panel opened on them shows Process **From Material** (rules without a `process`), and OK without a change sends them back without one.
- **Rules that give nothing**. When its rules fail, the Panelize fails with `the sheet rules of its sheet parts failed: <the rules' reason>`; suppressed rules give `the sheet rules of its sheet parts are suppressed: unsuppress them, or turn Sheet Parts off`. The rules' id is only in the error's detail (the raw error and MCP).
- **Each panel's sheet.** The panel is rebuilt as a one-panel sheet of those rules from its face, as Convert to Sheet Metal does without bends: the face's outline read exactly from the body the step cut it from, the material behind it; the result is the panel's shape and its sheet state (`sheet_state`: one chart, no bends), its chart the Panelize's panel `<feature>` slot `<i>` (the i-th face). The flat pattern's x axis runs along the outline's longest straight edge, so its box (the list's `width` × `height`) is the panel's length and width along its own edges, not the design's axes. Names (Left, Right, …) come from the chart's outward normal.
- **A panel that is no plate** (its volume over the face's area is not the thickness, or the sheet of the face differs from it in volume or centre of mass: a slanted wall, a thickness that varies) stays a plain body and is not listed; the Panelize succeeds with a warning on that face: `a panel stays a plain body, not a sheet part: it is not a flat plate of the panel thickness behind its face (a slanted wall or a varying thickness)`, its detail naming the panel and the face.
- **Result Components.** Each panel's `component_from_bodies` carries its sheet state into its component, which owns it then; the list names that component.
- **Leaving the list.** A later feature after which a Panelize's sheet part is not a valid sheet (a dado or a pocket that does not go through, a scale; the sheet adapter's own reason) gets a warning: `a panel made as a sheet part is no longer one and has left the sheet list: <reason>`; its detail names the body. A cut through the panel keeps it a sheet part, and a move keeps it, without a warning.

The cabinet of [Panelize](../topics/panelize.md) with `sheet_parts` lists five 18 mm rows: Left and Right 400 × 300, Back 564 × 300, Top and Bottom 564 × 382, each with 0 bends.
