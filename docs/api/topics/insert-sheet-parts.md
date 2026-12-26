# Insert Sheet Parts

Insert Sheet Parts (the Sheet Parts tab's **Insert Sheet Parts…**) makes sheet parts, each in a component of its own, from a 2D drawing (DXF, DWG or SVG) of flat parts: a cut sheet of a laser, a router's or a boat builder's panels. It is two commands, so that the closed profiles can be chosen by hand in between, as Extrude's profiles are picked in a sketch:

| Command | Fields | Result |
|---|---|---|
| `sheet.insert_source` | `path` (a `.dxf`, `.dwg` or `.svg` file), `plane`, `occurrence`, `context` (as `sketch.create`'s), `unit` (of a DXF or DWG drawing that names none: `mm` by default, `cm`, `m`, `in`, `ft`), `scale` (an SVG drawing's, 1 by default), `at` (where the drawing's origin goes in the sketch, [0, 0] by default), `layers` (the layers read; all when left out), `bend_layers` (layers of bend lines: read as construction lines), `gap_tolerance` (mm, 0 to 10, 0.01 by default), `name` (the sketch's; `<file> Sheet` by default) | `sketch`, `name`, `format`, `unitless`, `curves`, `record`, `layers`, `regions`, `automatic`, `bend_lines`, `texts`, `open_ends`, `duplicates_removed`, `gaps_closed`, `warnings`; undo step `Insert Sheet Parts from <file>` |
| `sheet.parts_from_sketch` | `sketch` (the source sketch), `profiles`, `layers`, `thickness`, `material`, `process`, `bend_radius`, `bend_lines`, `texts`, `keep_layout` (false), `layout_margin` (mm, 10), `same_shapes` (true), `with_source_step` (false) | `components`, `parts`, `parameters`, `layout`, `source`, `warnings`; undo step `Insert Sheet Parts` (with `with_source_step` the source step's) |

| Query | Fields | Result |
|---|---|---|
| `sheet_source_info` | `path`, `unit`, `scale` | `format`, `unitless`, `layers` (`{name, entities, texts}`), `curves`, `texts`, `bounds`, `warnings`: what the panel shows of a drawing before its source sketch is made |

```json
{"query": "sheet_source_info", "path": "/drawings/hull-panels.dxf"}
```

## Insert Sheet Parts: the source sketch

```json
{"cmd": "sheet.insert_source", "plane": "xy", "path": "/drawings/hull-panels.dxf",
 "layers": ["PLY10", "PLY15"], "bend_layers": [], "gap_tolerance": 0.05}
```

- The drawing is read in millimetres: a DXF as Insert DXF reads it (blocks expanded), a DWG's whole model space as a drawing's clip goes into a sketch (`drafting_to_sketch`; hatches and dimensions stay out), an SVG's paths as lines, splines, arcs and ellipses on one layer `0` (an SVG has no layers) at its `scale`. Dimensions, points and the DXF's own unsupported entities are not read.
- Texts are set aside, not inserted: a text's glyphs in a sketch are profiles, and a glyph inside a part would be a hole. The answer's `texts` (`{text, at, layer}`) name the parts they lie in.
- Curves drawn twice (a line either way round, a circle, an arc, to a nanometre) are kept once (`duplicates_removed`). Two loose ends of profile curves, each the other's nearest and within `gap_tolerance`, are joined (`gaps_closed`): a line's end moves onto the other curve's end, else a short line closes the gap. The sketch's own joining of ends closer than a ten-thousandth of a millimetre stays.
- One new sketch holds every chosen layer's curves; a bend layer's are construction lines, so that they divide no profile.
- `record` says which entity of the drawing (`entity`, its index among the curves read), on which `layer`, became which `curve` (`c<n>`); `layers` lists each chosen layer's `curves`, its `regions` and whether it holds `bend_lines`; `bend_lines` are the bend layers' lines.
- `regions`: each profile of the sketch as `{region, layer, depth, automatic, label, loops, area, bounds}`: `layer` the layer of most of its outline's curves, `depth` how many outlines lie around it, `label` the text inside its outline and outside its holes. The automatic recognition takes each profile of even depth: an outermost outline with its holes, and a part drawn inside another's hole, but not a hole's own disc. `automatic` lists those keys. It is not foolproof: the application lets the user add or remove any profile by a click.
- `open_ends`: each end of a profile curve that no other curve meets, `{curve, layer, at, gap, reason}`: `gap` the distance to the nearest other loose end (null when there is none), `reason` in words for the pointer's tooltip ("This outline does not close: its end is 0.05 mm from the nearest loose end. A Gap Tolerance of at least that closes it."). Such an outline makes no profile.
- One undo step; the panel's Cancel takes it back. When the drawing cannot be inserted into the new sketch, or a cancel stops it, the sketch goes too: the design, Undo and Redo are as before the command. A file IO command: refused to external clients, as `sketch.import_dxf`.

## Insert Sheet Parts: the parts

```json
{"cmd": "sheet.parts_from_sketch", "sketch": "F1",
 "profiles": [{"region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}", "layer": "PLY10"}],
 "layers": [{"name": "PLY10", "thickness": "10 mm", "material": "plywood_birch"}],
 "texts": [{"text": "Side", "at": [90, 60], "layer": "PLY10"}], "keep_layout": true}
```

| Field | Meaning |
|---|---|
| `profiles` | the chosen profiles of the source sketch, as a Face takes them (`{"sketch", "region"}`, `sketch` may be left out), each with its `layer` and optionally its own `name`, `thickness` and `material` |
| `layers` | `{name, thickness, material, process, bend_radius}` per layer: `process` `metal`, `board` or `laser_sheet` (left out, the material decides: wood and plastics are Laser Sheet), `bend_radius` the inside radius (the thickness when left out) |
| `thickness`, `material`, `process`, `bend_radius` | for the parts whose layer gives none |
| `bend_lines` | `{curve, stationary_side, angle}`: a straight line of the source sketch inside a part (a bend layer's, or any line picked), the side of the directed line that stays (`left` by default) and the signed angle (90 degrees by default) |
| `texts` | the source's `texts`: a part is named by the text inside it |
| `keep_layout` | a cut sheet and nests with the parts where the drawing has them (below) |
| `same_shapes` | parts of one shape as occurrences of one component (below) |
| `with_source_step` | when the last undo step is the source sketch's, this command joins it: one undo takes back the sketch and the parts |

For each chosen profile (its outline with its holes):

- A component named by the text inside its outline (the first line; one on the part's own layer first), else by its layer and a number (`PLY10 1`, `Sheet Part 1` without a layer), made free as components are (`Side (2)`). It is placed where the drawing has the part on the source sketch's plane: its origin at the lower left corner of the part's box, its axes the sketch's.
- In it a sketch `<name> Outline` of the part's loops on its XY plane, each profile segment as it is (a piece of a longer curve as that piece), Sheet Rules (thickness the layer's shared parameter, K-factor 0.44, round reliefs as wide and deep as the sheet is thick, the layer's `process`), the material on the component, and a Face of the loops. The layer's thickness is a user parameter `Thickness_<layer>` (group Sheet Parts; `Sheet_Thickness` for parts without a layer) that every part of the layer shares: changing it changes them all. A part's own thickness goes into its rules as it is.
- Its bend lines (those whose middle lies inside its outline and outside its holes) as construction lines of its sketch, so that they divide no region, and a Fold (`sheet_fold`) along each in the order given, at the line (`bend_line`), fixed on the side given of the panel `{"feature": <Face>, "slot": 0}`: give each line the side that keeps the wall that stays. The blank is kept: the folded part's size follows the rules' allowance, not the drawing. A part whose process does not fold is refused ("A sheet part of the Laser Sheet process does not fold: draw a Kerf Bend there, or make its layer Metal or Board."), as is a bend line inside none of the chosen profiles.

The source sketch is hidden: it keeps the drawing's layout. The parts are one undo step; a feature that fails refuses the command, naming the part, and nothing of it is kept, nor of one that is cancelled: the design, Undo and Redo are as before it. Refused in words: no profile, a profile chosen twice or no longer in the sketch, a part without a thickness ("Give a thickness for every layer of the chosen profiles, or one for all of them."), a bend line that is no straight line.

## Insert Sheet Parts: parts of one shape

With `same_shapes` (the default) parts of the same layer and settings, without bend lines, whose outlines and holes are the same shape within 0.01 mm, turned, moved or mirrored, are one component with an occurrence at each place, so that the Bill of Materials counts them. A mirrored part is the component turned over: its occurrence turns it about an axis in the sheet's plane and lifts it by the thickness, so it lies in the same slab. `same_shapes: false` gives each part a component of its own. A component's `occurrences` (`{occurrence, mirrored}`) say where its copies are.

## Insert Sheet Parts: Keep Layout

With `keep_layout` the parts are also laid out as the drawing has them, for the laser and the router; the components stay free to move and join for assembly:

- A cut sheet in the source sketch's component, as large as the parts' box with `layout_margin` round it, each part placed (`add_cut_sheet_parts`' `at`) with the middle of its box where the drawing has it: a flat part seen along its top face (`sheet_back(0)`, a mirrored copy's `sheet_front(0)`), turned back to the drawing's way round when the sketch's plane is not seen with the design's X across it; a folded part as its blank (`flat`), its Flat Pattern seen from the back, which is the blank as drawn.
- A CAM nest per thickness of the flat parts (`nest_parts` with `places`, [Nest Parts](../topics/nest-parts.md)): one sheet of the same size, each copy where the drawing has it, its setup machining them there. Folded parts are left out of the nests, with a warning. The source sketch may be in any component: each part goes to the nest by its occurrence path from the root (`O1/O4`). Of a component placed several times the nest takes its first placement, the one its cut sheet is seen in, so each profile is cut once.

`layout` answers `{cut_sheet, width, height, margin, parts: [{part, component, occurrence, place}], nests: [{nest, thickness, copies}]}`.

## Unfold and Refold of chosen arcs of a Contour Roll

Unfold opens chosen arcs of a Contour Roll of its own and keeps the others rolled; Refold rolls them back.

- **The roll's arcs.** A roll's arcs are its bends in the Flat Pattern, by the same ids `{"feature": <roll>, "slot": k}`: the arcs of its section (its bent corners and drawn arcs) in order across the blank, then the arcs of its path in order along it; a roll about an axis has its turn about the axis as its last arc.
- **Picking an arc.** The `sheet_reference` query on a front or back face of the roll (`<roll>:side(c<k>)`) answers the roll's panel as `domain` and, where the pick lies on an arc, that arc as `bend`: a face of an arc of the section is that arc wherever it is picked; on a face of a line of the section, about an axis the turn, along a path the path's arc the point `at` lies on (no `bend` on a straight run, or without `at`). The bend's own face name (`<roll>:sheet_bend_front(<slot>)`) answers the same, with where the arc lies on the body, so that an edit loads it as a face the body has. An arc of the section is also answered as `fold` (a Sheet Cut's Across Bends) with its `face`. A path's arc and the turn about an axis have no `fold`, and the turn is no bend of the Flat Pattern; they are answered with `face`, the front face of a line of the section (the one that rises most along the axis or the path plane's normal), and `at`, a point of it on the arc where the blank has material: a pick of that face at that point is the same arc.
- **A section of arcs alone** (a half circle, say) has no line, and each of its front and back faces lies on an arc of the section and on the arc the roll runs along. Such a pick is the section's arc, as `bend`; where the roll runs along an arc there too, `other_bend` names that one (about an axis the turn; along a path the arc `at` lies on). The arc the roll runs along is picked on the walls along the roll at the section's two ends, the thickness of the sheet: `<roll>:side(c<n+1>)` at its end and `<roll>:side(c<2n+2>)` at its start, for a section of `n` arcs. They answer `wall` (`"start"` or `"end"`) and that arc as `bend` (none on a straight run of the path, or without `at` along a path), and no `domain`: they are no surface of the panel. The bend's own face name answers such a wall as `face`, with `at` a point on it in the middle of the thickness where the blank reaches that end of the section. The walls of a section with a line are no picks.
- **A place on the blank.** A pick on a front or back face with `at` also answers `blank_at`, the point `[x, y]` of the roll's blank under it (mm along the blank from the roll's start and across it from the profile's start, to 1e-6 mm). `{"query":"sheet_reference","body":"F4.b0", "blank_at":[493.5,8]}` answers the other way: the roll's panel as `domain`, the front `face` the point lies on and the point there as `at` (a point past the blank is taken at its edge).
- **Unfold** (`sheet_unfold`, `stationary` the roll's panel, `bends` arcs of the roll) lays each chosen arc straight: a section arc becomes a line of its developed width along the direction it starts in, a path arc a straight run of its developed length, the turn about an axis a straight run along the direction the roll turned towards. Without `stationary_at` the roll's start stays where it is; what lies past an opened arc moves rigidly with it. With it, the region of the roll that holds that point of the blank stays instead (a piece of the section along a run of the path; about an axis, along the whole turn) and the rest moves, the roll's start too. A region the arcs change (an arc opened itself, or a part of the section whose radius changes) stays along the line it starts from. The body is the section with those arcs straight, revolved about the axis or swept along the path as the roll's own body is (its faces keep their names), and the roll's chart records the arcs (`opened`: their slots) and maps its blank onto the roll as it lies; the sheet records them as opened by the Unfold. The blank, its material and the Flat Pattern stay as they were. An arc open already and a bend that is no arc of the roll are refused in words.
- **Refold** of that Unfold (`bends`: some of its arcs, or none for all it still holds open) rolls them back the same way, the region the Unfold held fixed in place; with no arc left open, the body is the roll's own again, where it was. (Unfolds that hold different regions give the roll back where it was when they are refolded in the opposite order.)
- **Cuts** on the roll (Sheet Cut, and the holes and cuts of ordinary features through its thickness) are carried onto the body built again, cell by cell of the blank (a piece of the section along a run of the path; about an axis, along the whole turn). A cell that keeps its shape moves rigidly, and the material the cuts took from it moves with it, exactly as the cut made it, whatever the cell's surface. A cell an Unfold lays flat (its arc opened, a line of the section along a straight run) loses what its blank lost there, through the thickness at right angles to it. A cell a Refold rolls back gets its cuts from the roll as it was before the Unfold, as long as they are still the ones it had then; cuts made while the roll's arcs lay open elsewhere roll back with their cells. On any other cell the cuts are built from the blank's cut-outs on the cell as it lies (a cylinder, a cone, a torus or a flat ring), through the thickness at right angles to the sheet: a cut made or changed on an arc while it lay open and rolled back with it, and a cut on a cell an Unfold or a Refold bends another way (a bend of the section along an arc of the path, one of the two opened; a part of the section that an opened bend moves nearer to or farther from the centre of the arc it runs along, an arc of the path or the roll's axis, so that its radius changes). A cut that would part the sheet in pieces is refused in words.
- **The whole roll.** An Unfold with no bends still lays the roll flat whole, with any arcs open as they lie, and its Refold gives that back; while the roll lies flat, arcs are neither opened nor rolled back (`the contour roll lies flat: its arcs are opened or rolled back while it is rolled; refold the Unfold that laid it flat first`).

```json
[{"type":"sheet_unfold","body":"F4.b0","stationary":{"feature":"F4","slot":0},
  "stationary_at":[493.5,8],"bends":[{"feature":"F4","slot":0},{"feature":"F4","slot":2}]},
 {"type":"sheet_refold","body":"F4.b0","unfold":"F5","bends":[{"feature":"F4","slot":2}]}]
```

### Bump Bending: the replaced bend's reliefs

The reliefs of an existing bend follow its hits. At each end of the bend's seam on a wall where the wall's material goes on beside the end (a bend that ends inside the sheet, such as a flange on part of an edge), the hits take the relief of the replaced bend's feature: its own (a Flange's, a Bend's, a Fold's or a Contour Flange's `relief`), else the rules' `bend_relief`.

- The material the old relief took beside the end is given back, and the relief is cut again from the outermost hit's seam: its depth behind the hit's line, its width beside the end, out past the material, as a Flange cuts it. The old bend's reliefs are not left in the walls. When the material given back does not join the wall, the feature fails: `the bend relief beside an end of the replaced bend could not be filled in again: try a Round bend relief for the replaced bend` (that material overlaps the wall beside a Round relief's tip; it only touches the edges of a square one).
- Where the wall's material beside the end stops before that line, the old relief is filled in and none is cut, as nothing lies beside the hits' ends. A flange on part of an edge at `edge` is such a bend: the panel's edge is the old bend's line, and the first hit lies `(R - r) tan(A / 2n)` past it. Set into the sheet (`outside`, `inside`), the panel goes on beside the hits: the relief slots start the relief's depth behind the first hit.
- Where an outermost hit meets another bend at a corner of its wall, the rules' corner relief is cut there as at a Flange's corner (when the rules relieve flange corners). The first hit usually lies farther from the other bend than the corner relief reaches: the corner's notch then stays where it was, beside the other bend's end.
- Each wall runs on to the first hit over the stretch of its edge where the bend met it, not over the whole edge. A corner relief cut with the bends developed can shorten the bend across its whole width up to its wall and leave the wall's edge whole; the hits then span the bend as it was, and the wall's edge beyond them stays where it was.

A hit's relief is the one a later Join cuts again beside its ends (`bend_relief_tools`). With the reported values (a 100 mm bend on 700 mm of an 800 mm sheet's edge, the rules' relief 2 wide and 3 deep, nine hits of a 2 mm tool): at `edge` the blank is the panel's whole 800 x 800 and the flange's 700 x (158.8539 + 192); set 100 mm in, each relief slot reaches 103 - 8.5739 mm into the panel instead of 103.

## Sheet Cut: Projected

With `"mode": "projected"` the profiles of one sketch, on any plane, are projected along the sketch's normal onto the folded sheet and cut there square to the material, across every flat face and bend they meet. The cut names no faces and no bends: they are found from where the projection meets the sheet. It is an ordinary edit of the sheet's domains, never an overlay, so Unfold, Refold and the Flat Pattern follow it, where a [straight cut](../topics/feature-definitions.md#sheet-cut-straight) through a bend or an inclined face keeps walls that slant.

```json
{"type":"sheet_cut","body":"F3.b0","mode":"projected","surface":"front",
 "extent":{"type":"through_all"},"flip":true,
 "profiles":[{"sketch":"F4","region":"r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}]}
```

| Field | Meaning |
|---|---|
| `surface` | `front` (default), `middle` or `back`: the surface of the sheet the projection meets, by the sheet's own sides (the rules' `reference_side`); `middle` lies at half the thickness, not at the K-factor's surface |
| `extent` | needed, as a straight cut's: `distance`, `through_all` or `symmetric` along the sketch's normal |
| `flip` | project against the sketch's normal |
| `profiles` | closed regions of one sketch |

- What is cut is every part of the chosen surface that lies inside the projected profile within the extent, through the whole thickness, so its place on an inclined face depends on `surface`.
- A projection that meets the sheet in separate places (a channel's two flanges) cuts each one within the extent.
- A place in a bend at the bend angle `phi` lies at `u = phi (r + K t)` in the Flat Pattern whichever surface it was found on, with the rules' K-factor or the effective one of a bend table, an allowance or an equation. An edit of the K-factor moves the flat cutout; the folded cut stays.
- The cut's walls are named by the sketch curves they are projected from, as a developed cut's.

Refused, in words: no extent (`a projected sheet cut needs an extent`); a `stationary`, `second_stationary` or `open_bends`; profiles of several sketches (`a projected sheet cut's profiles lie in one sketch`); a distance not above zero; `surface` in another mode; a profile whose projection meets no sheet within the extent (`a profile's projection does not meet the sheet within the cut's extent: …`); an edge of a profile whose projection runs along the chosen surface, within 1 degree and 0.001 mm (an edge on the surface of a flange parallel to the direction, or on a bend's outline seen along it), as the place it meets that surface is not defined (`an edge of the profile, projected along the sketch's normal, runs along the surface of <the face> instead of crossing it, …`); a sheet with curved faces (a lofted flange, a contour roll, a converted cylinder or cone).

### Flange: a wall that keeps the edge's width

`"keep_width": true` on a `sheet_flange` is for an edge beside a side of the panel that leans outward, such as a chamfered corner: at the setback line the panel is wider than the edge (by the setback for a chamfer of 45 degrees). The trim follows that side as without it, and the bend starts on the panel as wide as the panel is there. The wall, and with it the bend's moving tangent line, keeps the edge's own width; the bend's end runs from the panel's corner on the fixed tangent line to the wall's corner on the moving one, straight in the flat pattern. Without `keep_width` the bend and its wall are both as wide as the panel at the setback line.

It acts at each end of the whole edge on its own, and only at a free end whose side leans outward: a square or narrowing side, an end with an offset, an overhang or a bend relief, an end at a corner with another wall of the flange and an edge flanged At Edge are as without it. It goes with several edges, a corner gap, a run and hems (the first bend's ends).

```json
{"type":"sheet_flange","body":"F3.b0",
 "boundary":{"panel":{"feature":"F3","slot":0},
             "curve":{"type":"sketch","sketch":"F2","segment":"c1[c4,c2]"}},
 "angle":"30 deg","length":{"mode":"outer","value":5},
 "position":"inside","keep_width":true}
```

On an edge of 34 mm beside a 6 mm chamfer, with a thickness and an inside radius of 1 mm, the setback is 0.536 mm: the bend is 34.536 mm wide on the face and 34 mm on the wall. The `.ipt` import sets it on its flanges. The Flange panel does not show it and keeps it when the flange is edited.

## sheet_fold: along a curved line

A sheet of board folds along one smooth line of arcs and straight parts, with one angle all along it. The definition is [`sheet_fold`](../topics/feature-definitions.md#sheet_fold)'s; `chain` names the line's further curves:

```json
{"type":"sheet_fold","body":"F3.b0","panel":{"feature":"F3","slot":0},
 "line":{"sketch":"F4","curve":"c6"},"chain":["c3","c8"],
 "stationary_side":"left","angle":"60 deg"}
```

| Field | Meaning |
|---|---|
| `line` | `{sketch, curve}`: the first curve, a line or an arc. The whole line runs the way this curve does (an arc counter-clockwise), which says what is `left` and `right`. |
| `chain` | The other curves of the same sketch, in any order and direction; left out for one curve. |
| `angle` | The angle between the two sides' planes across the crease, more than 0 and less than 180 degrees, signed as a straight fold's; the same all along the line. |
| `position`, `radius`, `relief`, `allowance` | Not used: a crease has no bend radius and takes no length from the blank. |

A chain whose curves are all on one straight line is an ordinary fold along that line. With an arc in it the fold is a crease:

- **The shape.** Every length on the middle of the sheet is kept. Along a straight part the sides are planes, along an arc of radius R the two sides are cones that meet in an arc of radius R cos(angle / 2), as long as the drawn one. The front and the back are each half the thickness from the middle and meet in a sharp edge, so the solid's volume is the blank's area times its thickness. The walls stand square to the sheet: planes and cones where the blank's edge is straight across the line or parallel to it, otherwise surfaces ruled between the front's and the back's edge.
- **What stays.** The middle of the drawn line and the direction of the fixed side there.
- **Beyond the line's ends** the sheet folds on as the end piece runs: a straight part straight on, an arc on round its circle.
- **Names.** The faces are the panel's: `F3:sheet_front(0)#13`, `F3:sheet_back(0)#12` and `F3:sheet_side0(…)#13`, numbered by the line's curve they lie along (twice the number of its id, one more on the right of the line), so they stay when the angle, the thickness or a size changes. Where an edge of the blank crosses the crease at a slant its two walls end a little apart, and the strips of the joint between them are the fold's, `F5:sheet_crease(0)`.
- **Holes** across the line are drawn in the blank or cut between a [sheet_unfold](../topics/feature-definitions.md#sheet_unfold) and a [sheet_refold](../topics/feature-definitions.md#sheet_refold), both with no `bends`: Unfold with the panel as `stationary` lays the whole sheet flat where the blank was drawn, Refold folds it back.
- **Flat outputs.** The [flat_pattern](../topics/queries.md#flat_pattern) is the drawn blank. Its one bend has `crease`, the line's pieces on the material (`{"type":"arc", "center","radius","start_angle","end_angle"}` and `{"type":"line","start", "end"}`), in place of `centerlines`. The die line, the Flat Pattern's DXF and a cut sheet draw them as arcs and lines on the crease layers (`CREASE`, `CREASE_REVERSE`); the `cut_sheet` query's bend line of an arc has `arc` (`center`, `radius`, `start`, `sweep`), a drawing's Flat Pattern view's `arc` (`center`, `middle`, on the sheet). The bend order and the bend table leave a crease out: they are for a press brake.

**Refused**, in words and where a place says it with the places marked, also when a later edit of the sketch, the angle or the rules brings it about:

| Case | The message says |
|---|---|
| Sheet rules of metal or laser sheet, or without a Process | `A press brake folds along straight lines only: …`; the Process Board is chosen in the [sheet_rules](../topics/feature-definitions.md#sheet_rules) (`"process":"board"`) |
| A corner between two curves, curves that do not join, three at one point | the bend line has a corner; its curves do not join end to end |
| A spline or an ellipse; a closed line; one that crosses itself | what to draw instead |
| A line that ends inside the sheet, or leaves it and comes back | draw it from edge to edge |
| A side wider than the inside of an arc has room for, a side narrower than the joint | which side, and what to change |
| A sheet that would turn 360 degrees round or more, sides that would run into each other | the turn in degrees; the angle, the line or the sides to make smaller |
| An edge of a hole along the line, or crossing it at a slant where an arc ends | move the edge |
| A face with bends, beads or punched forms, a sheet of several faces or pieces, a second fold along a curved line | make the fold on one flat face |
| Any other sheet metal feature or cut on the folded sheet | make it before the fold, or between an Unfold and a Refold |

Splines, closed lines, different angles at the two ends and several curved folds on one sheet are not made.

## sheet_swept_flange

A flange of an open profile carried along connected edges of one flat face of a sheet, joined to it. The edges may be lines, arcs and other curves; a sharp corner between two straight ones is rounded, in the flange and in the face.

```json
{"type":"sheet_swept_flange","body":"F3.b0","sketch":"F4","curves":["c4","c5"],
 "path":[{"panel":{"feature":"F3","slot":0},
          "curve":{"type":"sketch","sketch":"F2","segment":"c7[c12,c8]"}},
         {"panel":{"feature":"F3","slot":0},
          "curve":{"type":"sketch","sketch":"F2","segment":"c8[c7,c9]"}}],
 "tangent_chain":true,"radius":"4 mm","k_factor":0.4,
 "transverse_radius":"6 mm","transverse_k_factor":0.3}
```

- `sketch`, `curves`: the flange profile, sketch lines and arcs joined end to end, in a plane square to the path at one of its ends. It starts on the edge's corner there, on the face's front or back, and is that surface of the sheet carried on. A corner between two lines is a bend. Where the first line leaves the face at an angle the bend starts at the edge.
- `path`: free edges of one flat face that follow each other along its outline, in any order; two ends are needed. `tangent_chain` (default false) goes on along the edges that run on tangent.
- `radius`, `k_factor`: the inside radius and the K-factor of the bends along the flange (longitudinal). `k_factor` lays the profile's arcs flat too.
- `transverse_radius`: the least radius the flange has where a sharp corner of the path is rounded. A picked arc or curve stays as it is. `transverse_k_factor`: the K-factor through the thickness where the path turns.

Each of the four left out is the sheet's rules' (their bend radius, their K-factor). Radii are positive, K-factors from 0 to 1. Rules that develop by a table, an equation or measured allowances give no K-factor, so the flange needs its own.

**The sheet** stays one body and gets the panel `{"feature":F,"slot":0}`, whose chart (`"type":"swept"`) is the blank beside the face in the face's own coordinates. Its boundary references are `{"type":"generated","feature":F, "slot":n}`: 1 across the path's start, 2 across its end, `1000 + i` along the path's run `i`, and `2000 + 4 i + p` on the free edge, `p` 1 for the straight part of a straight run, 0 and 2 for its parts before and after that which a turn is laid flat over, 0 for a curved run. The arcs that round the face are `5001`, `5002`, …. The first free corner is `1` to `2001`.

**The Flat Pattern** keeps the area of the formed neutral surface where the path turns, and the profile's developed length beside straight edges. The latter is exact. A flange that turns cannot be laid flat without stretching, so `flat_pattern` (and a drawing's flat view in `drawing`) then has

```json
"approximation":{"method":"area","transitions":[
 {"bend":{"feature":"F5","slot":1},"turn":-0.5236,"inside_radius":6,
  "formed_area":1217.906,"blank_area":1217.906,
  "formed_edge":42.261,"blank_edge":51.238,"strain":-0.1752}]}
```

one entry for each turn: `turn` in radians (positive about a center on the flange's side), the area of the neutral surface over it and of the blank there, and the free edge's length formed and on the blank; `strain` is how far that edge is stretched (negative: shrunk). The pattern's `bends` are the profile's arcs (slots from 0, along the flange) and then the path's turns (across it), each with its own radius, K-factor and allowance. A bend along a path that turns has `"curved":true`: its center line is a curve drawn as short lines, with one note in a drawing.

**Sheet features on it.** `sheet_cut` on a flat part of the flange or on the sheet's flat faces (also across the edge between them, where the profile starts in the face's plane), `sheet_corner_round`, `sheet_corner_chamfer`, and holes and cuts through the thickness by other features. `sheet_unfold` lays the flange flat whole: `bends` empty or any of its bends, together with other bends of the sheet that are listed; `stationary` a face of the sheet or the flange's panel, with `stationary_at` the point of it that stays. `sheet_refold` forms it again as it was; it is refused if the sheet was changed while the flange lay flat.

**Refused, in words:** a closed path; edges of several faces, or ones that do not follow each other; a sharp corner beside an arc or a curve; radii the path has no room for; a flange that reaches past the center of a turn; a blank that would run over itself or over the face; a profile that stays in the face's plane; a second swept flange on the sheet; other sheet metal features while the flange is formed; a cut across the flange's bends. A free edge stretched by more than 40 % is a warning.
