# 2D drafting

## Model space and paper spaces

### `drafting_add`

```json
{"cmd": "drafting_add", "drawing": "D1",
 "entities": [{"type": "LINE", "start": [0, 0], "end": [100, 0]},
              {"type": "CIRCLE", "layer": "0", "center": [50, 20], "radius": 10}]}
```

- `drawing`: by id or name. `sheet` (from 0): that sheet's paper space; left out, the model space.
- `entities`: each as the design file keeps it, without `handle`; `layer` by name or handle (left out: the current layer); `linetype` one of the tables'.
- One undo step, `Add 2 entities to the model space of Drawing1`.
- Answer: `drawing`, `handles` (in the order given).

### `drafting_modify`

```json
{"cmd": "drafting_modify", "drawing": "D1",
 "entities": [{"handle": "2A", "type": "LINE", "start": [0, 0], "end": [50, 0]}]}
```

- Each entity replaces the one with its `handle` whole (its layer kept when left out), in its place in the draw order. One undo step; refused, with nothing changed, for a handle the space lacks.
- Answer: `drawing`, `handles`.

### `drafting_erase`

```json
{"cmd": "drafting_erase", "drawing": "D1", "sheet": 0, "handles": ["2A", "2B"]}
```

- One undo step; refused, with nothing erased, for a handle the space lacks. Answer: `drawing`, `erased`.

### `drafting_pick`

```json
{"query": "drafting_pick", "drawing": "D1", "at": [10, 0.2], "tolerance": 0.5}
```

- The entity of the space (`sheet` as above) nearest to `at` within `tolerance` (the space's unit): `entity` (null when none) and its `distance`. Through the space's spatial index: only the chunks near the point are looked at.
- `types` (DXF types, `["LINE", "LWPOLYLINE"]`, without case): only the nearest of those. A dimension is found on its own lines, arrowheads and text, not in the box round its points (unless `types` asks for dimensions): "2D drafting: a dimension's pick area" at the end.
- `beside_items` (default false): only what a click on a sheet with no command running selects as drafting, such as a placed symbol: not a line, an arc, a circle or a text the sheet lists as an item of its own (`drawing`'s annotations), nor a view's frame, nor what cannot be selected.
- `window` (two opposite corners) and `pixel` (a length above 0), as in `drafting_selection`: the answer's `highlight` then draws the entity found.

### `drafting_query`

```json
{"query": "drafting_query", "drawing": "D1", "window": [[0, 0], [100, 50]]}
```

- The space's `entities` inside the window (two opposite corners), in draw order; with `"crossing": true` also those the window crosses.
- Filters and pages: `types` (DXF types, `["LINE", "ARC"]`, without case) and `layer` (by name or handle; refused in words for a layer the drawing lacks) keep only those; `offset` (from 0) and `limit` give a page of what matches. With any of them the answer also has `total` (how many match) and `offset`. MCP's `model_query` gives at most 500 entities unless `limit` is given (Drafting by agents and mitcad-cli).

## Drawing units and header variables

### `drafting_units`

```json
{"cmd": "drafting_units", "drawing": "D1", "unit": "inches",
 "length_format": "architectural", "length_precision": 4}
```

- Sets the fields given of the drawing's unit and formats (above); the values stay as they are. A new unit sets the measurement too (metric for a metric unit or none), whose line type set new line types come from. One undo step, `Change the drafting units of Drawing1`; refused for a unit or format that is none and a precision over 8.
- Answer: `drawing`, `units`.

**The header** is saved with the drawing (the saved form's `header`, version 3: versions 1 and 2 load as millimeter drawings, their `CHAIN` line type named `CENTER`) and read from a DXF file's `HEADER` section: the unit and formats above, `measurement` (`$MEASUREMENT`: `metric` or `imperial`; a file without one follows its unit), `ltscale`, `psltscale`, `msltscale`, `celtscale` (`$LTSCALE`, `$PSLTSCALE`, `$MSLTSCALE`, `$CELTSCALE`), `cannoscale` (`$CANNOSCALE`, `"1:1"`), `pdmode`, `pdsize`, `lwdisplay`; every other variable kept in `others` as the file has it (`{"name": "$ACADVER", "groups": [[1, "AC1027"]]}`), `$HANDSEED` in the seed. Fields at their defaults are left out. A new entity drawn by a command takes `celtscale` as its `linetype_scale`.

**Line types follow the measurement:** a metric (or unitless) drawing's come from the ISO set (millimeters: `CENTER`, `HIDDEN`, `DASHED`, `PHANTOM` and ISO 128's `ACAD_ISO02W100` to `ACAD_ISO15W100`), an imperial one's from the imperial set (inches: `CENTER`, `HIDDEN`, `DASHED`, `PHANTOM`, `DOT`, `DASHDOT`, `DIVIDE`, `BORDER`). A DXF file's own line types are kept as they are.

**Line weights** are the 24 standard ones and the three special values only; a DXF file's other weight is read as the nearest standard one.

## The command line as a JSON command

### `drafting_command_line`

```json
{"cmd": "drafting_command_line", "drawing": "D1", "sheet": 0,
 "input": {"input": "text", "text": "l"}}
```

- `drawing`: by id or name. `sheet` (from 0): a command typed now starts in that sheet's paper space; left out, in the drawing's model space. A running command goes on in the space it started in.
- `input`: one input as "The command line" above writes it.
- Each input that changes the drawing is recorded at once; when the command ends (finished, Esc, or another started) its steps are merged into one undo step named after it: `Line in the model space of Drawing1`, `Line in the paper space of Sheet1 of Drawing1`. `U` and `back` take back within the command; Undo afterwards takes back the whole command.
- The command line is the design's: a command runs on one drawing at a time. An input on another drawing ends the running command first (what it did stays); so does anything else that changes the design while it runs (another command, Undo): the next input then starts afresh.
- Answer: the response of "The command line" (`command`, `outer`, `prompt`, `message`, `ended`) with `drawing` and, when a command ended having changed the drawing, `undo`, the label of its step.

### `drafting_aliases`

```json
{"cmd": "drafting_aliases", "text": "ln, line\n"}
```

- Reads the user's alias file into the design's command line: the classic aliases again, then the file's over them (a line `alias, command` each, `;` or `#` comments). Changes nothing in the design (no undo step).
- Answer: `problems` (a line each the file could not give, in words) and `commands` as `drafting_commands` gives them.

### `drafting_commands`

```json
{"query": "drafting_commands"}
```

- `commands`: each command of the command line with its `id`, `name`, `aliases` (sorted) and `transparent`, for completion; `running`: the running command's id (null when none); `last`: the last one started, which Enter repeats.

## Snaps and tracking

### `drafting_snap_settings`

```json
{"cmd": "drafting_snap_settings", "drawing": "D1",
 "running": ["endpoint", "midpoint", "intersection"], "polar_angle": 0.5235987755982988}
```

- `drawing`: by id or name. Each field given replaces the drawing's: `object_snaps` (the running snaps on or off), `running` (the snap names above), `tracking`, `polar`, `polar_angle` (radians, above 0 and at most a turn), `ortho`, `grid_snap`, `grid` (`[x, y]`, above 0). Defaults: object snaps on with `endpoint`, `center`, `intersection`, `extension` and `origin`; a drawing saved with settings of its own keeps its running list; tracking and polar on at 90°; ortho and grid snap off; grid 10 by 10.
- The settings are the drawing's, saved with it (not written to DXF).
- One undo step, `Change the snaps of Drawing1`; refused, with nothing changed, for a polar angle or a grid spacing out of range.
- Answer: `drawing`, `snaps` (all the settings). The `drawing` query gives them too, as `drafting_snaps` (the defaults for a drawing without drafting).

### `drafting_snap`

```json
{"query": "drafting_snap", "drawing": "D1", "sheet": 0, "at": [70.4, 100.4],
 "aperture": 2.5, "time": 12.75}
```

- `drawing`; `sheet` (from 0): that sheet's paper space, left out the model space; `at`: the pointer in the space's unit; `aperture`: how far an object snap reaches, in the space's unit (the view: 10 pixels).
- `time` (seconds, any clock that only goes forward): the pointer's clock; resting on a snap point acquires it for tracking. Left out, nothing is acquired or released.
- `base`, `snap` and `tracking` (the step's base point, an override and temporary tracking points) are read from the command line while a command runs on that drawing and space; given, they replace them.
- `sheet_snaps` (default false; the application sends it on a sheet): the point also snaps to what the sheet's views show of the model, as the sheet's Line does (`drawing_pick` with `"want": "snap"` and `"quadrants": true`), within the aperture: an edge's end (`endpoint`), a straight edge's middle (`midpoint`), a circle's or an arc's `center` and its `quadrant`s, whichever snaps run, while the object snaps are on; with an override the nearest of its kind, though a point of another kind is nearer. The nearer of such a point and the space's own object snap holds; the answer's `view` is the view it is of. Where no object snap holds and the drawing's Snap to Grid is on (`snap_grid`, `grid` of `edit_drawing`), the point lands on the sheet's grid (`guide` `grid`), before polar tracking and tracking; with ortho it slides along its axis onto the grid.
- `free` (default false): placed freely, as with Shift or Alt held: no running snap, no tracking and no grid; ortho and a typed override hold.
- `except`: handles of the space not snapped to (those a drag moves).
- `running_changes` (default none): object snaps turned on or off over the drawing's running ones for this query alone, by name (`{"midpoint": true, "center": false}`): the application's Object snap menu, whose choices are not saved. A kind left out runs as the drawing has it. With `sheet_snaps` a kind turned off is not taken from a view either: the nearest view point of another kind holds. While `object_snaps` is off none of them runs, and an override still holds alone.
- Answer: `point` (where a click lands), `snap` (the object snap that holds) or `guide` (`polar`, `ortho`, `tracking`, `grid`; neither for a free point), `entities` (the handles it is on), `lines` (the guide, extension, parallel, perpendicular and tangent lines, `from` and `to`), `distance` and `angle` from the base point (radians), `hint` (in English, the guide's distance and angle in the drawing's formats: `Polar: 100.5000 < 0°`), `acquired` (the tracking points, `at` and `snap`) and `looked_at` (how many entities were tested).
- Only what is drawn is snapped to: not an invisible entity, one whose layer is off or frozen (in a block too), nor the reference a block is edited in place through. A locked layer's entities are snapped to.
- The acquired points are kept per drawing and space for the session, not saved.

## Layers, line types and the Properties palette

### `drafting_add_layer`

```json
{"cmd": "drafting_add_layer", "drawing": "D1", "name": "Walls", "current": true}
```

- `name` left out: the next free `LayerN`. `current`: make it current.
- One undo step, `Add layer Walls to Drawing1`. Answer: `drawing`, `layer` (its handle), `name`.

### `drafting_edit_layer`

```json
{"cmd": "drafting_edit_layer", "drawing": "D1", "layer": "Walls", "color": 1,
 "linetype": "DASHED", "lineweight": 35, "on": true, "frozen": false,
 "locked": false, "plot": true, "description": "Outer walls", "current": false}
```

- `layer` by name or handle; every other field optional, checked all before any is set: `name` (layer `0` keeps its), `color` (1 to 255 or `"#rrggbb"`), `linetype` (a loaded one by name or handle), `lineweight` (a standard weight or -3, the default), `on`, `frozen`, `locked`, `plot`, `description`, `current`.
- One undo step, `Edit layer Walls of Drawing1`. Answer: `drawing`, `layer`.

### `drafting_current_layer`

```json
{"cmd": "drafting_current_layer", "drawing": "D1", "layer": "Walls"}
{"cmd": "drafting_current_layer", "drawing": "D1", "entity": "2A", "sheet": 0}
```

- The layer by name or handle, or an entity's layer (Make Layer of Selection Current; of `sheet`'s paper space, else the model space). Refused for a frozen layer. Answer: `drawing`, `layer`.

### `drafting_isolate_layers`

```json
{"cmd": "drafting_isolate_layers", "drawing": "D1", "layers": ["Walls"], "handles": ["2A"]}
```

- The layers given and those of the entities given are turned on and thawed, every other layer off; the current layer becomes the first of them unless it is one. A second isolation keeps the first one's states. Answer: `drawing`, `layers` (handles).

### `drafting_unisolate_layers`

```json
{"cmd": "drafting_unisolate_layers", "drawing": "D1"}
```

- Gives the layers the states they had before the first isolation and the current layer back; refused when none are isolated.

### `drafting_layer_previous`

```json
{"cmd": "drafting_layer_previous", "drawing": "D1"}
```

- Gives the layers back their states (on, frozen, locked, plot, color, line type, line weight) and the current layer as they were before the last change of states; names and new layers stay. Answer: `drawing`, `previous` (how many more steps back there are).

### `drafting_match_layer`

```json
{"cmd": "drafting_match_layer", "drawing": "D1", "handles": ["2B", "2C"], "entity": "2A"}
```

- Layer Match: the entities onto a `layer` (by name or handle) or onto another `entity`'s layer, of `sheet`'s paper space or the model space. Answer: `drawing`, `layer`, `handles`.

### `drafting_load_linetype`

```json
{"cmd": "drafting_load_linetype", "drawing": "D1", "names": ["HIDDEN"]}
```

- Loads line types of the drawing's library by name (the ISO set for a metric drawing, the imperial set for inches and feet; `drafting_layers` lists those not loaded); one already loaded stays. Answer: `drawing`, `linetypes` (handles).

### `drafting_line_display`

```json
{"cmd": "drafting_line_display", "drawing": "D1", "ltscale": 2, "celtscale": 1,
 "lineweights_shown": true}
```

- `ltscale` (`$LTSCALE`, every line type's dashes), `celtscale` (`$CELTSCALE`, the scale new entities take), `lineweights_shown` (`$LWDISPLAY`: line weights on the screen; they always plot). Answer: the three.

### `drafting_viewport_layers`

```json
{"cmd": "drafting_viewport_layers", "drawing": "D1", "view": 3,
 "freeze": ["Walls"], "thaw": ["Grid"]}
```

- Freezes and thaws layers (by name or handle) in one model space viewport only: its view's `frozen_layers`. Answer: `drawing`, `view`, `frozen_layers`.

### `drafting_set_properties`

```json
{"cmd": "drafting_set_properties", "drawing": "D1", "handles": ["2A", "2B"],
 "layer": "Walls", "color": 256, "linetype": "DASHED", "lineweight": -1,
 "linetype_scale": 0.5, "transparency": "by_layer"}
{"cmd": "drafting_set_properties", "drawing": "D1", "handles": ["2C"],
 "geometry": {"diameter": "25", "center": "10,20"}}
```

- The Properties palette's change of a selection (of `sheet`'s paper space, else the model space): `layer`, `color` (256 by layer, 0 by block, an index or `"#rrggbb"`), `linetype` (`ByLayer`, `ByBlock` or a loaded one), `lineweight` (-1 by layer, -2 by block, -3 the default or a standard weight), `linetype_scale`, `transparency` (`"by_layer"`, `"by_block"` or `{"alpha": 0…255}`); fields left out stay.
- `geometry` (entities of one type): their own values by key, each typed as the command line reads it (lengths in the drawing's unit, angles in its format, points `x,y`); the keys are those `drafting_properties` marks `editable` (every type's rows, the selection instead of `handles` and `plot_style`: "The Properties palette by entity kind" below).
- Refused for an entity on a locked layer. One undo step, `Change the properties of 2 entities of the model space of Drawing1`. Answer: `drawing`, `handles`.

### `drafting_match_properties`

```json
{"cmd": "drafting_match_properties", "drawing": "D1", "source": "2A",
 "handles": ["2B"], "properties": ["layer", "color"]}
```

- Copies the source's `layer`, `color`, `linetype`, `lineweight`, `linetype_scale`, `transparency` and `plot_style` (those named, else all) onto the entities. Refused for an entity on a locked layer.
- `properties` takes the special properties of the command line's Match Properties too, copied as it copies them, each only between entities of the kinds that have it: `text` (a text's or multiline text's style and height; a text's width factor and oblique angle from a text), `dimension` (its style and overrides, laid out again), `hatch` (pattern, angle, scale and spacing, or the solid or gradient fill; its boundary stays), `polyline` (its width), `viewport` (its scale and frozen layers; its center and size stay), `table` (its style) and `multileader` (its style, leader type, arrow and arrow size, landing, dogleg and landing gap). Left out, `properties` is the general ones only. One undo step. Answer: `drawing`, `handles`; `not_copied` (when there are any) lists the named special properties no entity took, because the source or every entity is of a kind without them.

### `drafting_layers`

```json
{"query": "drafting_layers", "drawing": "D1", "view": 3}
```

- `layers` (layer `0` first, then by name): `handle`, `name`, `color`, `color_name` (`Red` … `White`, `Color 30`, `#rrggbb`), `rgb`, `linetype` (its name), `lineweight`, `lineweight_name` (`0.35 mm`, `Default`), `on`, `frozen`, `locked`, `plot`, `description`, `current`; with `view` (a model space viewport) also `viewport_frozen`.
- `current` (its name), `isolated`, `previous` (Layer Previous steps), `linetypes` (`handle`, `name`, `description`, `pattern`, `elements`: a complex line type's shapes and texts), `library` (the library's names not loaded), `lineweights` (-3 and the 24 standard weights), `ltscale`, `celtscale`, `lineweights_shown`.

### `drafting_properties`

```json
{"query": "drafting_properties", "drawing": "D1", "sheet": 0, "handles": ["2A"]}
```

- `count` (the entities found), `handles` (theirs, the handles not found in the space left out), `type` (their DXF type when they share one), and the properties they share, null where they differ: `layer` (its name), `color` with `color_name`, `linetype` (`ByLayer`, `ByBlock` or its name), `lineweight` with `lineweight_name`, `linetype_scale`, `transparency`; `locked` (one is on a locked layer).
- For one entity also `handle`, `drawn` (`rgb`, `linetype`, `lineweight_name` as drawn, by layer resolved) and `geometry`: rows of `key`, `label`, `kind` (`length`, `angle`, `sweep`, `area`, `number`, `point`, `text`), `value`, `shown` (in the drawing's formats, as it can be typed again) and `editable`. A line has `start`, `end`, `length` (editable along its direction), `angle`, `delta_x`, `delta_y`; a circle `center`, `radius`, `diameter`, `circumference`, `area`; an arc `center`, `radius`, `start_angle`, `end_angle`, `total_angle`, `arc_length`; an ellipse `center` and its radii; a point `at`; a polyline `vertices`, `width`, `length` and, closed, `area`; a construction line or ray `base`, `angle`; a text `text`, `at`, `height`, `rotation` (a multiline text also `width`); a block reference `at`, `rotation`, `scale_x`, `scale_y`.
- `selected`, `types`, `rows` (every type's own rows), `transparency_name` and plot styles: "The Properties palette by entity kind" below.

## The drafting view

### `drafting_view`

```json
{"query": "drafting_view", "drawing": "D1", "window": [[0, 0], [400, 300]],
 "pixel": 0.5, "view_height": 300, "known": ["17", "18"]}
```

- `drawing`: by id or name. `sheet` (from 0) gives that sheet's paper space, left out the model space; `sheet` with `view` (a model space viewport's id on it) gives the model space as that viewport shows it: its window (unless `window` is given), its scale for `$PSLTSCALE` and its frozen layers; drawn faded while a block or an external reference is edited in place in that sheet's paper space.
- `window`: two opposite corners in the space's units; only the chunks it meets are looked at (the space's spatial index), and only what it covers is drawn.
- `pixel`: a pixel's size in the space's units; curves are drawn as segments within half of it, and an entity smaller than it is left out (`culled`), a point never.
- `view_height`: the height a point's size in percent (`$PDSIZE` below 0) is of; left out, the window's.
- `known`: the tokens of the tiles the asker holds; their tiles are left out of the answer.
- Drawn as the drawing's header has it: dash lengths by `$LTSCALE`, the entity's own scale and `$CELTSCALE`, in a viewport by its scale when `$PSLTSCALE` is on, in the model space by the annotation scale (`$CANNOSCALE`) when `$MSLTSCALE` is on; a pattern finer than the pixel drawn as a continuous line; points by `$PDMODE` and `$PDSIZE`; line weights only with `$LWDISPLAY`. Colors, line types and line weights by layer and by block resolved; block references, dimensions (their blocks), hatches (filled, or their pattern lines clipped to their boundary and the window; filled too where the lines lie closer than a pixel and a half), texts (as runs), construction lines clipped to the window. A sheet's own items (the sheet's sketch) are left to the `drawing` query.
- Answer: `drawing`, `units` (the drawing's `DrawingUnits`), `style` (a key of the header and tables the tiles were drawn with: when it changes, every tile is to be asked for again), `chunks` (the tokens of the chunks the window meets, in draw order), `tiles` (those not in `known`: `token`, `position`, `entities` drawn, `groups` by pen: `color` `#rrggbb` or none for the view's ink, `weight` in millimeters with `$LWDISPLAY`, `alpha`, `lines` as flat `[x0, y0, x1, y1, …]` polylines, `fills` as lists of rings (even-odd), `bands`, the areas polylines' widths cover, as lists of overlapping rings (filled by the nonzero rule), `dots`, `texts` with `at`, `height`, `rotation`, `width`, `text`, and `wipeouts`), `shown`, `culled`, `extents` of the whole space; for a viewport `viewport`: `window`, `middle`, `place` on the sheet, `scale` (sheet millimeters per unit) and `rotation` (the view's turn, degrees counter-clockwise): a model point p lies on the sheet at `place + (p - middle) * scale`, turned by `rotation` about `place`; the tiles are the model space's, not turned; `locked`: whether the view's frame `VIEWPORT` has Display Locked, as `drafting_add_viewport` and `drafting_edit_viewport` answer it.

The `drawing` query's `"drafting_drawn": true` leaves the lines of model space viewports out of the sheet's answer (their groups come with no items and `"drafting": true`): the application draws them from `drafting_view`, and a model space edit leaves the sheet's answer as it was.

The drafting command line's **Zoom** (`Z`) and **Pan** (`P`) are transparent: typed during another command (`Z`, `'zoom`) they run and the command goes on. They change no drawing; their last response carries `view`, what the view is to do: `{"change": "window", "min": […], "max": […]}`, `{"change": "extents"}`, `{"change": "scale", "factor": 2}` (Zoom's In; Out 0.5), `{"change": "previous"}` or `{"change": "pan", "by": [dx, dy]}` (what is shown moves by it).

## Selection and grips

### `drafting_select`

```json
{"cmd": "drafting_select", "drawing": "D1", "how": "window",
 "corners": [[0, 0], [100, 50]]}
```

- `drawing`; `sheet` (from 0): that sheet's paper space, left out the model space.
- `how`: `click` (`at`, `tolerance` in the space's unit, the view's 5 pixels; `cycle` from 0 among the entities under it, nearest first, around again; `replacing`: the handle a cycled click takes the place of), `window` (`corners`: where the drag started and ended; `kind` `window` or `crossing`, left out by the drag's direction), `all`, `previous`, `clear`, `set`, `add` and `remove` (`handles`; set and add refuse an entity the space does not have or that cannot be selected).
- `ctrl`, `shift`: the keys held; `rule`: `mitcad` (the default) or `classic`.
- Answer: `drawing`, `count`, `handles` (the first 1000), `previous` (how many), `selecting` (a command asks for a selection on the space now); a click's `picked` (or null) and `under` (how many entities are under it); a window's `kind` and `found`.

### `drafting_selection`

```json
{"query": "drafting_selection", "drawing": "D1",
 "window": [[0, 0], [400, 300]], "pixel": 0.5}
```

- `drawing`, `sheet` as above. What is gone or can no longer be selected leaves the selection once after each change of the design (the selection is walked, not the space).
- Answer: `drawing`, `count`, `handles`, `previous`, `selecting`; `grips` (`handle`, `at`, `kind`: `end`, `mid`, `center`, `quadrant`, `vertex`, `control`, `insertion`, and a dimension's `definition` and `text`) when at most 100 entities are selected; with `window` and `pixel`, the `highlight` of the selected entities the window shows as `drafting_view` draws them (`lines`, `fills`, `bands`, `dots`, `texts`, in one group: the view paints it in its selection color; a wide polyline with the line along its middle too), how many it `drawn` (at most 10 000) and `more` when some were left out.

## Texts, multileaders, tables and text styles

A **text style** (`tables.text_styles`) gives texts their font, a fixed height, a width factor, an oblique angle and mirroring, in their established drafting meaning: height 0 lets each text give its own (the commands ask for it), any other height is every new text's; a single-line text (`TEXT`) copies the width factor, oblique angle and mirroring when it is written and keeps them, a multiline text (`MTEXT`) takes them from its style when it is drawn. `Standard` keeps its name. A style's font is a TrueType or OpenType file or family (drawn by the application through its fonts), empty for the sheets' font, or a shape font (`.shx`, measured with its own widths and drawn as its strokes from the shape font library ("Shape fonts and their substitution"); a name without an extension is a shape font when the library has one of that name).

**Leaders** (`LEADER`) draw their lines and arrowhead (the dimension style's arrow size); **multileaders** (`MULTILEADER`) their leader lines, doglegs, arrowheads and text or block; **tables** (`ACAD_TABLE`) their block when the file brought one, else their cells by the table style's title, header and data cell styles. A DXF file's `MULTILEADER`, `ACAD_TABLE`, `MLEADERSTYLE` and `TABLESTYLE` are read (no longer kept raw); what MitCad does not draw, the annotative scaling's groups among them, is kept with the entity as the file has it.

The command line (`drafting_command_line`) writes and edits them, each command one undo step named after it:

| Command | Alias | Asks |
|---|---|---|
| Text | `DT` | start point (Justify, Style), height (not with a fixed one), rotation, then a `TEXT` per line until an empty line |
| Multiline Text | `T` | two corners (Height, Style), then paragraphs until an empty line |
| Leader | `LE` | points until Enter, then a text the leader points from |
| Multileader | `MLD` | the arrowhead's point, the landing's, the text |
| Table | `TB` | top left corner, columns, rows, each cell's text |
| Text Style | `ST` | a style's name (a new name adds one), then Font, Height, Width factor, Oblique angle, Current until Enter |
| Edit Text | `ED` | one text, multiline text, multileader or table (then a point in the cell), its new text |

A text typed for a multiline text, a multileader or a table cell keeps its formatting codes; its line breaks become paragraphs (`\P`).

### `drafting_add_text_style`

```json
{"cmd": "drafting_add_text_style", "drawing": "D1", "name": "Notes", "current": true}
```

- `name` left out: the next free `StyleN`; refused when empty, with one of `<>/\":;?*|,=` and a backquote, or another style's (without case). A new style is as `Standard` is.
- One undo step, `Add text style Notes to Drawing1`. Answer: `drawing`, `style` (its handle), `name`.

### `drafting_edit_text_style`

```json
{"cmd": "drafting_edit_text_style", "drawing": "D1", "style": "Notes",
 "font": "DejaVu Sans", "height": 3.5, "width_factor": 0.8, "oblique": 0.26}
```

- `style` by name or handle; `name`, `font`, `big_font`, `height` (0 or more), `width_factor` (above 0, at most 100), `oblique` (radians, at most 85° either way), `backwards`, `upside_down`, `current`: those given, checked all first.
- One undo step, `Edit text style Notes of Drawing1`. Answer: `drawing`, `style`.

### `drafting_text_styles`

```json
{"query": "drafting_text_styles", "drawing": "D1"}
```

- `styles` (`Standard` first, then by name): `handle`, `name`, `font`, `font_kind` (`sheet`, `true_type`, `shape`, `named`), `big_font`, `height`, `width_factor`, `oblique`, `backwards`, `upside_down`.
- `current`: the current style's name.

## Blocks

### `drafting_define_block`

```json
{"cmd": "drafting_define_block", "drawing": "D1", "name": "Door",
 "base": [0, 0], "handles": ["2A", "2B"], "originals": "convert"}
```

- `drawing`; `sheet` (from 0): that sheet's paper space, left out the model space; `name`: unique in any case, at most 255 letters, none of `< > / \ " : ; ? * | , =` and the backquote, not starting with `*`; `base`: the point references are placed by; `handles`: the entities, taken in their draw order; `originals`: `convert` (the default: a reference of the new block at `base` where they were, with the attributes' defaults), `keep` (they stay, the block gets copies) or `delete`; `description`.
- Refused for entities on a locked layer unless they are kept.
- One undo step, `Define the block Door in Drawing1`. Answer: `drawing`, `block` (its handle), `reference` (`convert`'s; else null).

### `drafting_insert_block`

```json
{"cmd": "drafting_insert_block", "drawing": "D1", "block": "Door",
 "at": [100, 0], "scale": 2, "rotation": 1.5707963267948966,
 "values": {"NUMBER": "D7"}}
```

- `block`: by name or handle; `at`; `scale`: one number or `[x, y]`, not 0, 1 by default; `rotation` (radians); `columns`, `rows` (from 1) and `column_spacing`, `row_spacing`; `values`: attribute values by tag in any case (an unknown tag is refused; those left out take their defaults); `layer` by name or handle (left out, the current one).
- On top of the space's draw order. One undo step. Answer: `drawing`, `handle`.
- `file`, `base` and `file_drawing` take the block from a `.dxf`, `.dwg` or `.mitcad` file: "2D drafting: a block from a list or a file" below.

### `drafting_set_attributes`

```json
{"cmd": "drafting_set_attributes", "drawing": "D1", "handle": "2C",
 "values": {"NUMBER": "D8"}}
```

- The values of a block reference's attributes by tag; refused for a tag it does not have or a reference on a locked layer. One undo step. Answer: `drawing`, `handle`.

### `drafting_explode`

```json
{"cmd": "drafting_explode", "drawing": "D1", "handles": ["2C"]}
```

- Block references become their blocks' entities, placed where they show them, every copy of an array (at most 10 000 copies), in the reference's place in the draw order with new handles, keeping the look: an entity on layer `0` goes onto the reference's layer, by-block properties become the reference's. The attributes' visible values and constant attribute definitions become texts; the other attribute definitions are left out. A nested reference stays a reference (explode it again).
- Refused for an entity that is no block reference, a reference on a locked layer, or one scaled unequally whose block has shapes it cannot keep. One undo step. Answer: `drawing`, `handles` (the new entities).

### `drafting_edit_block`

```json
{"cmd": "drafting_edit_block", "drawing": "D1", "reference": "2C"}
```

- `reference`: a block reference of the space, its block opened where it shows it; or `block` (by name or handle), opened at the block's own coordinates. Refused while another block is being edited.
- One undo step, `Edit the block Door in place`. Answer: `drawing`, `editing` (`block`, `paper`, `reference`, `placement` as `[a, b, c, d, e, f]` (x' = a x + c y + e, y' = b x + d y + f), `working`: the copies' handles, `first_new`: entities from this handle on drawn since belong to the block).

### `drafting_close_block`

```json
{"cmd": "drafting_close_block", "drawing": "D1", "save": true}
```

- `save` (the default) puts the working entities into the block, mapped back, and every reference follows; refused, with the edit still open, for a reference of the block itself among them (directly or through another block). `"save": false` discards them.
- One undo step. Answer: `drawing`, `block`, `saved`.

### `drafting_blocks`

```json
{"query": "drafting_blocks", "drawing": "D1"}
```

- Each block (anonymous ones, such as dimensions' blocks, with `"anonymous": true`): `name`, `handle`, `base`, `description`, `entities` (how many), `attributes` (`tag`, `prompt`, `default`, `invisible`, `constant`), `values` (how many values its references carry), `blocks` (the names of the blocks it holds references of), `xref`, `insertable` (offered by Insert's chooser: neither anonymous nor an external reference's); `editing`: the block edited in place (`block`, `name`, `reference`, `working`), or null.

## Measure, inquiry and the clipboard

The drafting command line's measures and List report without changing the drawing (no undo step); its CopyClip, CopyBase and PasteClip copy entities with what they need of their drawing to a clip that any drawing of any design pastes. Every value is shown in the drawing's units and formats (`drafting_units`: decimal, engineering, architectural, fractional or scientific lengths; degrees, gradians, radians, surveyor's units or degrees, minutes and seconds), a sheet's paper space in its millimeters.

- **Distance** (`DI`): two points; reports `distance` (the main value), `angle` (in the XY plane, from the drawing's angle base and direction), `delta_x` and `delta_y`.
- **Measure** (`MEA`): options Distance (the default), Radius, Angle and Area; it measures again until Enter or Esc. Radius: an arc, a circle or a polyline whose arcs are all of one radius gives `radius` and `diameter`. Angle: two lines (a line, a construction line, a ray or a straight polyline segment; their crossing is the vertex), an arc (its swept angle), a circle and a point on it with a second point, or Enter and three points (vertex, then the ends); `angle`. Area: corners until Enter (at least three), or Object: a circle, an ellipse, a polyline (closed by its chord when open), a spline or a hatch (its outer boundaries less its holes); `area` with `perimeter`, or `length` for an open polyline.
- **Area** (`AA`): Measure's Area alone.
- **List** (`LI`, `LS`): entities until Enter; for each a group titled by its kind and layer (`Line on layer Walls`, the handle beside it for agents): `layer`, `color`, `linetype`, `lineweight`, the Properties palette's geometry rows and, where it has them, `length`, `area`, the hatch's `pattern` or the reference's `block`.
- **CopyClip**: entities until Enter, copied with the lower left corner of their extents as the base point. **CopyBase**: a base point first. The clip holds the entities in draw order, the layers, line types, text, dimension, multiline, multileader and table styles, image definitions and blocks (nested ones too) they use, the space's unit and `left_out`: how many were not copied (regions, viewports, entities MitCad does not read).
- **PasteClip**: an insertion point, where the clip's base point goes. Every entity gets a new handle; their references to each other (a hatch's boundaries, a leader's annotation) and to the tables follow. A layer, style or block the drawing has by that name is the drawing's (its own wins); one it lacks is copied in; an anonymous block (a dimension's) is copied under a free `*D` name. Between spaces of different units the clip is scaled by their ratio (an inch clip in a millimeter drawing 25.4 times larger); a unitless space takes it as it is. Refused when the clipboard holds no clip; recorded as one undo step (`PasteClip in the model space of Drawing2`).

The command line's response carries, besides "The command line"'s fields, `report` when a measure or List reports: `kind` (`distance`, `radius`, `angle`, `area`, `list`), `rows` (each `key`, `name`, `shown` in the drawing's formats, `value`: a number in the space's unit, an angle in radians, an area in square units, or a point or a text, and `main` for the main one) and for List `groups` (`title`, `handle`, `rows`); and `clipboard`, the clip, when CopyClip or CopyBase ends. The clipboard is the design's command line's: a copy in one drawing pastes in another of the same design; another design's command line is given a clip with `drafting_command_line`'s `clipboard`. A clip's `source` is `drafting`, or `sketch` for a sketch's curves made into entities, which paste alike ("Sketch interop").

## The command line's clipboard

### `drafting_copy`

```json
{"query": "drafting_copy", "drawing": "D1", "sheet": 0,
 "handles": ["2A", "2B"], "base": [0, 0]}
```

- `drawing`: by id or name; `sheet` (from 0) its paper space, left out the model space. `handles`: the entities to copy, each in that space. `base`: the base point; left out, the lower left corner of their extents.
- Answer: `drawing`, `clip` (as above) and `left_out`.

### `drafting_paste`

```json
{"cmd": "drafting_paste", "drawing": "D2", "at": [100, 50],
 "clip": {"version": 1, "base": [0, 0],
          "entities": [{"type": "LINE", "start": [0, 0], "end": [10, 0]}]}}
```

- `drawing`, `sheet`: the space pasted into, as `drafting_copy`'s. `clip`: a clip. `at`: where its base point goes; left out, at the base point itself.
- One undo step (`Paste 2 entities into the model space of Drawing2`).
- Answer: `drawing` and `handles`, the pasted entities in draw order.

## Annotation scaling

### `drafting_annotation_scale`

```json
{"cmd": "drafting_annotation_scale", "drawing": "D1", "scale": "1:50"}
```

- Sets `$CANNOSCALE` to a scale of the list, by name or ratio; refused for one the list lacks. One undo step. Answer: `drawing`, `scales`, `current`, `own_list` (as `drafting_scales`).

### `drafting_scale_list`

```json
{"cmd": "drafting_scale_list", "drawing": "D1", "add": ["1:25"], "remove": ["1:20"]}
```

- `reset`: the standard list of the drawing's measurement back first (a file's scale of the same name keeps its `SCALE` object; the others' go); `add`: scales typed `1:25` or `3/8" = 1'-0"`, refused for a name the list has; `remove`: scales by name, refused for the current scale and the last one. Objects keep their representations of a scale taken out. One undo step. Answer as `drafting_annotation_scale`.

### `drafting_object_scales`

```json
{"cmd": "drafting_object_scales", "drawing": "D1", "handles": ["2A"],
 "add": ["1:5", "1:10"], "remove": ["1:20"]}
```

- `sheet` (from 0): that sheet's paper space, else the model space. In order: `annotative` true makes the entities annotative at the current scale (kinds that cannot be are passed over), false makes them not (their default representation stays); `add` adds scales of the list; `remove` takes scales (each keeps at least one; when its default goes, the next is the default and the entity's fields become it); `reset_positions` puts every representation back at the default's place. Refused when it asks for no change or names an entity not in the space. One undo step. Answer: `drawing`, `changed`, `skipped`, `entities` (`handle`, `annotative`, `scales` by name).

### `drafting_scales`

```json
{"query": "drafting_scales", "drawing": "D1"}
```

- `scales` (the list: `name`, `paper`, `drawing`, `factor`), `current` (the current annotation scale, the same fields), `own_list` (the drawing has a list of its own).

## Shape fonts and their substitution

### `drafting_fonts`

```json
{"query": "drafting_fonts", "drawing": "D1"}
```

- Each shape font the drawing's text styles name (fonts and big fonts) and each shape file of its style table, once per file and role, in `fonts`: `font` (as the first style naming it gives it), `file_name` (its file name in lower case), `role` (`text`, `big` or `shapes`), `by` (`found`, `map`, `table`, `default` or `missing`), `used` (the file drawn with, `MitCad Lines` for MitCad's own; null when missing), `file` (the file read; null for MitCad's own), `kind` (`shapes`, `unicode` or `big`), `substituted` (anything but `found`), `unreadable` (why a file of its name in the folders could not be read, when one could not) and `styles` (the text styles naming it).
- `substitutions`: the entries substituted; `substituted` their count, `missing` how many of them are missing; `folders`, `default` (`simplex.shx`), `builtin` (`MitCad Lines`), `codepage` (`$DWGCODEPAGE`) and `encoding` (`shift_jis`, `gbk`, `big5` or `euc_kr` for an Asian code page, which a big font's codes are read in; null otherwise).

A multiline text's `\f` naming a shape font draws its run in that font. Setting up the library (`drafting_font_setup`) changes the tiles' style key, so open views draw again with the new fonts. Picking and extents still box a text in the sheets' font.

## The user's hatch pattern file

### `drafting_hatch_patterns`

```json
{"cmd": "drafting_hatch_patterns", "text": "*BRICKS, my bricks\n0, 0,0, 0,6\n90, 0,0, 6,6, 6,-6\n"}
```

- `text`: the file's text. A pattern starts with a line `*NAME, description`; each of its lines is `angle, x, y, dx, dy` and then its dashes (a positive length drawn, a negative one a gap, 0 a dot), in millimeters and degrees; `;` starts a comment. On a drawing in another unit the lengths are scaled to it, as MitCad's own patterns are.
- The file replaces the one read before (an empty text drops the user's patterns). The patterns are the application's, for every design; nothing in the design changes (no undo step).
- A line that cannot be read is left out and said in `problems`, in words: `Line 3 of the pattern file is no “angle, x, y, dx, dy” line.`, a line before the first pattern's name, a pattern without a name or without lines, lines no distance apart. The rest of the file is read.
- Answer: `problems`, `user` (the names of the file's patterns) and `patterns` (every pattern name there is now: `SOLID`, `_USER`, MitCad's own, then the user's that are not MitCad's).

## Plotting

### `drafting_page_setup`

```json
{"cmd": "drafting_page_setup", "drawing": "D1", "sheet": 0, "style_table": "monochrome.ctb",
 "paper": "A4", "orientation": "portrait", "fit": true, "quarter_turns": 1}
```

- In order: `reset` puts the defaults back (no table, line weights plotted, the sheet's size at 1:1); `from` takes a page setup of the drawing's file by name (case aside); then the fields given: `style_table` (empty for none; refused for a table the drawing lacks: load it first), `plot_styles`, `lineweights`, `scale_lineweights`, `paper` (a named size or `{"width", "height"}` in millimeters, as `add_drawing`'s `size`; `orientation`, landscape by default, for a named one), `fit`, `quarter_turns`. One undo step.
- A table whose kind does not fit the drawing's plot style mode is a warning in words.
- Answer: `drawing`, `sheet`, `settings` (`style_table`, `plot_styles`, `lineweights`, `scale_lineweights`, `paper` with `name`, `width` and `height` or null, `fit`, `quarter_turns`, `page_setup`: the page setup it was taken from), `warnings`.

### `drafting_plot_style_table`

```json
{"cmd": "drafting_plot_style_table", "drawing": "D1", "path": "/plot styles/pens.ctb"}
```

- `path`: a `.ctb` or `.stb` file, compressed as written by other programs or as plain text, loaded into the drawing (a table of its file name is replaced); refused in words for a file that cannot be read as one. `remove`: a table of the drawing's own taken out, by file name. One undo step. Answer: `drawing`, `loaded` (`name`, `kind`: `color` or `named`, `description`, `styles`, `builtin`), `removed`, `tables` (as `drafting_plot_setup`).

### `drafting_plot_setup`

```json
{"query": "drafting_plot_setup", "drawing": "D1", "sheet": 0}
```

- `sheet` (from 0): that sheet, else every sheet. Answer: `drawing`, `sheets` (each `sheet`, `settings` as `drafting_page_setup` answers them, `page`: the paper's `width` and `height` and the `scale` the sheet is plotted at), `page_setups` (the file's: `name`, `source`: `named` or `layout`, `device`, `paper`, `margins`, `style_table`, `plot_styles`, `lineweights`, `scale_lineweights`, `fit`, `quarter_turns`), `tables` (the drawing's own, then MitCad's), and `color_dependent` (the drawing's plot style mode).

## A dimension style's own variables

### `drafting_edit_dim_style`

```json
{"cmd": "drafting_edit_dim_style", "drawing": "D1", "style": "Standard",
 "set": {"DIMTXT": 3.5, "DIMTOL": 1, "DIMTP": 0.1, "DIMTM": 0.05}}
```

- `style` by name (without case) or handle; left out, the current one. `set`: at least one variable by its DXF name (any case) with its value, a number, or a text (DIMPOST's, DIMDSEP's character; a number typed as a text is read as one); all checked before anything changes.
- One undo step, `Edit dimension style Standard of Drawing1`. Answer: `drawing`, `style` (its handle), `name`, `variables` (as `drafting_dim_styles` gives them), `redrawn` (how many dimensions lost their file's block).

### `drafting_dim_styles`

```json
{"query": "drafting_dim_styles", "drawing": "D1"}
```

- `styles` (`Standard` first, then by name): `handle`, `name`, `variables`: every variable above by its DXF name with the value the style's dimensions are drawn with (its default where the style has none of its own): a number, DIMPOST's text, DIMDSEP's character.
- `current`: the current style's name. A drawing without drafting shows a new one's `Standard`.

## Drafting constraints

### `drafting_add_constraint`

```json
{"cmd": "drafting_add_constraint", "drawing": "D1", "kind": "aligned",
 "refs": [{"entity": "2A", "part": "start"}, {"entity": "2B", "part": "end"}],
 "expression": "width/2"}
```

- `sheet` (from 0): its paper space; else the model space. `expression`, `name`, `form`, `style` (an annotational one's dimension style, by name or handle), `text_at`: a dimensional one's.
- The `expression` follows the design's parameters, and the tables it looks values up in itself (`INDEX(Sizes.Value; 1)`): an edit of a cell or an import of the table's CSV gives the constraint its new value and solves its group again, in the edit's undo step.
- One undo step, `Add Aligned constraint to Drawing1`. Answer: `drawing`, `constraint` (`handle`, `kind`, `refs`, `dimensional` with `name`, `expression`, `value`: drawing unit or radians, `form`), `groups` (as `drafting_constraints`).

### `drafting_edit_constraint`

```json
{"cmd": "drafting_edit_constraint", "drawing": "D1", "constraint": "d1",
 "expression": "40"}
```

- `constraint` by handle or name. `expression` (its group solved again; refused when the geometry cannot reach it), `name` (the expressions that use it follow), `form`, `style`, `text_at`: at least one.

### `drafting_delete_constraints`

```json
{"cmd": "drafting_delete_constraints", "drawing": "D1", "entities": ["2A"]}
```

- `constraints` by handle or name, and every constraint on the `entities`; the entities stay. Answer: `removed` (how many).

### `drafting_convert_dimensions`

```json
{"cmd": "drafting_convert_dimensions", "drawing": "D1", "dimensions": ["3C"]}
```

- Each associative dimension tied to what it measures (aligned, a horizontal or vertical linear, radius, diameter, a two-line angular) becomes an annotational dimensional constraint of its value, style and text place; the dimension goes. Answer: `constraints`.

### `drafting_constraints`

```json
{"query": "drafting_constraints", "drawing": "D1", "entities": ["2A"]}
```

- The constraints of the space (`sheet`), or of the groups of the `entities` given, and `groups`: `entities`, `constraints`, `dof`, `fully_constrained` (entities), `redundant` and `conflicting` (constraints), `solved`.

## Sketch interop

### `drafting_from_sketch`

A sketch's curves, points and texts into a drawing's space.

```json
{"cmd": "drafting_from_sketch", "drawing": "D1", "sketch": "F1"}
```

```json
{"cmd": "drafting_from_sketch", "drawing": "D1", "sheet": 0, "sketch": "F1",
 "items": ["c4", "c7", "t2"], "at": [100, 50]}
```

- `drawing`, `sheet` (optional): the space, as `drafting_paste` takes it.
- `sketch`: a 2D sketch; a 3D sketch is refused in words.
- `items` (optional): its points, curves and texts as `sketch_fragment` takes them, the base point the first one's first point. Left out: every curve, point and text but the axes and the origin, the base point the sketch's origin.
- `at` (optional): where the base point goes; at the base point itself when left out, so a whole sketch keeps its coordinates.
- One undo step, `Copy Sketch1 into the model space of Drawing1`. Answer: `drawing`, `handles` (the new entities in draw order) and `left_out` (curves no entity holds, as a spline whose knots do not fit).

### `drafting_to_sketch`

A drafting clip into a 2D sketch.

```json
{"cmd": "drafting_to_sketch", "sketch": "F1", "clip": {"version": 1, "base": [0, 0],
 "entities": [{"type": "LINE", "start": [0, 0], "end": [10, 0]}]}, "at": [20, 5]}
```

- `clip`: as `drafting_copy`, the command line's `clipboard` or a `sketch_fragment`'s `clip` gives it.
- `at` (optional): where its base point goes, in millimeters of the sketch; at the base point itself when left out.
- Refused in words when nothing of the clip is left for a sketch.
- One undo step, `Paste into Sketch1`. Answer: the sketch edit's report (`entities`, `texts`, `status`, …) with `made` (its new curves, points and texts, to select), `curves`, `points`, `text_count`, of them `construction` (curves), `center_lines` and `construction_points`, `left_out`, `skipped` (what the import skipped, each with its entity's place) and, when it skipped any, a warning that counts them in words (`warnings`, with `warning_messages` as a sketch command's).

### `drafting_clip_outline`

What a sketch takes of a clip, in millimeters, for the sketch's Paste preview.

```json
{"query": "drafting_clip_outline", "clip": {"version": 1, "base": [0, 0],
 "entities": [{"type": "CIRCLE", "center": [5, 5], "radius": 2.5}]}}
```

Answer: `base`, `outline` (polylines: curves sampled, a text as its box) and `points` of what comes as profile geometry, `construction` and `construction_points` the same of what comes as construction geometry and center lines, `entities` (how many the sketch would get) and `left_out`.

## Dynamic blocks and external references

### `drafting_detach_xref`

```json
{"cmd": "drafting_detach_xref", "drawing": "D1", "xref": "site"}
```

Takes the reference out: its block, every reference of it in the spaces and the blocks, and the entries it brought that nothing else uses. Answer: `drawing`, `xref`, `references` (how many went).

### `drafting_dynamic_blocks`

```json
{"query": "drafting_dynamic_blocks", "drawing": "D1", "references": ["2A0"]}
```

- `blocks`: each dynamic block (its block record's extension dictionary has `ACAD_ENHANCEDBLOCK`, an `ACAD_EVALUATION_GRAPH`): `block`, `name` (its `AcDbDynamicBlockTrueName`, else the block's), `guid`, `graph`, `read` (false: the nodes known by class only, for a DXF file or a drawing before R2010, whose layout no sample shows), `nodes` (the graph's, in its order: `handle`, `class`, `kind` `parameter`, `action`, `grip` or `other` by the class's ending, `name` (the first string), `strings`, the block's `entities` and the graph's other `nodes` it names), `visibility` (its visibility parameter: `node`, `name`, `label`, `description`, the `entities` it governs and its `states`, each with its `name`, `entities` and `nodes`), `parameters` and `actions` (those decoded: "Dynamic block values"), `kept` (the classes whose own data stays as stored, with counts).
- `references` (in the model space, or `sheet`'s paper space): for each handle given that is a dynamic block's reference, `reference`, `block` (the dynamic block), `name`, `representation` (the anonymous `*U` block it shows it as, tagged `AcDbBlockRepBTag`), `visibility_state` (from its `AcDbBlockRepresentation` records) and `values`.

The query looks at the drawing's objects, never at every entity.

### `drafting_set_visibility_state`

```json
{"cmd": "drafting_set_visibility_state", "drawing": "D1", "reference": "2A0",
 "state": "Open"}
```

Sets the visibility state a dynamic block's reference (in the model space, or `sheet`'s paper space) shows, one undo step: the reference then shows a new anonymous block (`*U…`, tagged `AcDbBlockRepBTag`) of the dynamic block's entities that the visibility parameter does not govern or the state shows. The state's name is written into the reference's `ACAD_ENHANCEDBLOCKDATA` record that named its former state; a reference without one gets MitCad's extended data `MITCAD_VISIBILITY_STATE` (1000, the name). Its other dynamic values (a stretched length, a flip) are kept, built again with the new state. Answer: `drawing`, `reference`, `state`, `representation`, `record` (the drawing's own record written), `reset` (a value MitCad cannot build gave way to the block's own). Refused in words for another entity, a block without visibility states MitCad reads, and a name the block has no state of.

The external reference commands read files only when the input carries `base`, the design's folder (empty: none, absolute paths only); `drafting_command_line` with `base` is file IO, which the app gives and MCP refuses.

## Purge, audit and overkill

### `drafting_purge`

```json
{"cmd": "drafting_purge", "drawing": "D1", "kinds": ["layers", "blocks"], "names": ["Old*"]}
```

- Removes what nothing in the drawing uses, round after round until nothing more goes: a block only an unused block held goes, then the layers, line types and styles its entities used.
- `kinds` (optional): `layers`, `linetypes`, `text_styles`, `dim_styles`, `blocks`, `mline_styles`, `mleader_styles`, `table_styles`, `groups` (a group none of whose entities is left), `zero_length` (lines, polylines, circles, arcs, ellipses and splines without extent) and `empty_texts` (texts and multiline texts with nothing to show); the last two only from the spaces, never from blocks. Left out: every named kind, not the last two. An empty list is refused.
- `names` (optional): the names to purge, `*` and `?` wildcards, in any case; left out (or `*`): every name. Entities have no name: the names leave `zero_length` and `empty_texts` alone.
- An entry is used when an entity of a space or a block names it, when an entry that stays names it (a layer's line type, a style's text style or arrow block), when it is current, when data kept as the file has it points at it (objects and entities not read, other programs' extended data, header and dictionary variables) or when a sheet's model space view freezes the layer. A dimension style's child (`ISO-25$2`) goes and stays with its parent.
- Never purged: layer 0 and `Defpoints`, `Continuous`, `ByLayer` and `ByBlock`, the styles named `Standard`, the model and paper space blocks, external references, the block being edited.
- Constraints on the entities erased go with them. Answer: `drawing`, `count`, `removed` (by kind, each entry's `handle` and `name`; an entity's name is empty). Undo label `Purge Drawing1`.

### `drafting_purgeable`

```json
{"query": "drafting_purgeable", "drawing": "D1"}
```

- What `drafting_purge` of every kind (zero-length geometry and empty texts too) would remove, the drawing left as it is: `drawing`, `count`, `removed` as above.

### `drafting_audit`

```json
{"cmd": "drafting_audit", "drawing": "D1", "fix": false}
```

- Finds what is wrong in the drawing and, with `fix` (true when left out), fixes it; `fix: false` changes nothing. What it finds, by its id in `found`, and how it fixes it:
  - `handle_seed`: the next handle already given out; moved past every handle;
  - `missing_layer_zero`: layer 0 made again;
  - `missing_current`: a current layer, text style or dimension style that does not exist; layer 0 and the `Standard` styles (made when missing) become current;
  - `self_holding_block`: blocks holding themselves, through others or directly; the references closing the circle are erased;
  - `invalid_geometry`: a coordinate that is no number, a negative radius, a polyline without vertices, a line through no direction, a reference scaled by zero; erased;
  - `missing_block`, `missing_image`: references to a block, images to a definition that does not exist; erased (a dimension's, table's or multileader's block dropped and drawn from its definition);
  - `missing_layer`: moved to layer 0; `missing_linetype`: by layer; `missing_text_style`, `missing_dim_style`: the current one; `missing_style` (multilines, multileaders, tables): the `Standard` one or the first, left when there is none;
  - `missing_entry_of_entry`: layers and styles naming an entry that does not exist; `Continuous`, the current text style, by layer, no block;
  - `missing_entity`: references to entities that do not exist (a group's members, a hatch's boundary objects, a leader's annotation); dropped; `lost_constraint`: constraints on them, deleted.
- Answer: `drawing`, `count`, `fixed`, `found` (per defect: `count`, `name` in words, as the command line's report shows it, `handles` of what has it, at most 100, `left` unfixed), `message` (`Audit found 2 defects and fixed them.`). Undo label `Audit Drawing1`.

### `drafting_overkill`

```json
{"cmd": "drafting_overkill", "drawing": "D1", "sheet": 0, "handles": ["2A", "2B"],
 "tolerance": 0.01, "ignore": ["layer"], "end_to_end": true}
```

- Compares the entities given (`handles`; every entity of the space when left out; `sheet` from 0 for a sheet's paper space, else the model space):
  - duplicates, of one kind and agreeing within `tolerance` (0.000001 when left out; a negative one is refused) and in their properties (`ignore`: `color`, `layer`, `linetype`, `linetype_scale`, `lineweight`, `transparency`, `plot_style`), a line drawn the other way round too: the first in draw order stays;
  - collinear lines and arcs of one circle: one within another is erased; partly overlapping ones are combined (`overlaps`, true when left out), and ones meeting end to end too (`end_to_end`, false when left out); the longest is made to reach over the others; arcs closing the circle become a circle.
- An entity bound to others (a hatch's boundary, a dimension's measured entity, an entity under a constraint) is never erased or changed: of two duplicates it stays.
- Answer: `drawing`, `duplicates`, `combined` (erased), `changed` (grown), `message`. Undo label `Overkill in the model space of Drawing1`.

On the command line: **Purge** asks `Unused entries to purge` (All, Layers, Line Types, Text Styles, Dimension Styles, Blocks, Multiline Styles, Multileader Styles, Table Styles, Groups, Zero-Length Geometry, Empty Texts; All by Enter, the named kinds), then for table entries `Names to purge (* for all)`, several separated by commas; the report: `Purged` and a row per kind. **Audit** asks `Fix the defects found?` (No by Enter: the check alone); the report: `Defects found` and a row per defect found, `1 found`, `1 fixed`. **Overkill** asks `Select entities to remove duplicates from`, then `Press Enter to remove the duplicates, or change a setting` (Tolerance, Ignore, Overlaps, End to End; Ignore lists the properties ignored and switches the one picked); the report: `Entities erased`, `Duplicates`, `Overlaps combined`. Purge keeps the layers the sheets' model space views freeze.

## Dynamic block values

### `drafting_set_dynamic_value`

```json
{"cmd": "drafting_set_dynamic_value", "drawing": "D1", "reference": "2A0",
 "parameter": "Door Size", "value": 36}
```

Sets a dynamic block reference's (in the model space, or `sheet`'s paper space) value of a parameter, by its name or label in any case: `value` a number for a linear parameter, `[horizontal, vertical]` for an XY parameter, a flip's state by its name (or 0, 1), a visibility state by its name, a lookup row by its cell of the lookup parameter's column (the table's other columns then set their parameters). One undo step (`Set Width to 36`): the reference shows a new anonymous block (`*U…`, tagged `AcDbBlockRepBTag`) of the entities its visibility state shows, with the actions of every parameter whose value is not the block's own applied in the graph's order (move, stretch, flip, uniform scale), the nodes they depend on moving with them, and a base point parameter taking the block back to its base. The value goes into the reference's record of the parameter, else MitCad's extended data `MITCAD_DYNAMIC_VALUES` (per parameter 1071 its id, then 1040 a distance, two 1040, or 1000 a text); the reference's other values and its visibility state are kept.

Refused in words, nothing changed: another entity, a parameter the block has not, a value outside the parameter's list (its block's own value is always taken) or not more than zero, a constraint parameter whose block's constraint group MitCad does not read or solve (`The block's constraints drive “W”: MitCad does not set it.`; one it solves is set, below), a row or state the parameter has not, and a parameter with an action MitCad does not apply (a block with an action not decoded). Answer: `drawing`, `reference`, `parameter` (its name), `value` (as set), `representation`, `record` (the drawing's own records took it), `reset` (a value MitCad cannot build gave way to the block's own).

**On the command line** (`drafting_command_line`): **Dynamic Value** (`dynamic_value`) asks `Select a dynamic block reference`, then `Parameter` (the reference's settable parameters by their labels, the first offered), then the value: a distance's listed values as options (the one it holds offered), or a distance typed or measured; an XY parameter's horizontal, then its vertical distance; a flip's states, the visibility states or the lookup rows as options.

## Command line history, Undo and variables

No new JSON command: these are the command line's own, run through `drafting_command_line` ("The command line as a JSON command").

**The command history.** Each `drafting_command_line` response gives `history`: the lines the input added, the prompt it answered as the line showed it, with its options in `[…]` and its default in `<…>`, then the answer (`Command: c`, `Center point [3P/2P/Ttr]: 20,20`, `Radius: 5`; a point as `x,y` in the drawing's formats, an option by its name, Enter empty, Esc `*Cancel*`, Back `*Back*`, a selection as `2 selected`), then the line's refusal or note and a report's rows (`name: value`). The query `drafting_commands` gives the session's `history` too: its last 1 000 lines, oldest first. The history is the design's command line's, kept for the session, not saved.

**U, Undo and Redo typed** with no command running ask the caller's undo stack and change nothing themselves: the response's `undo_request` is `{"action": "undo", "steps": n}` (run `undo` n times) or `{"action": "redo"}` (run `redo` once); the app runs its Undo and Redo, an MCP or CLI client the commands. Before each input the command line is told the design's undo depth and whether Redo has a step.

- **U** (`u`): one step back; `Nothing to undo.` when there is none.
- **Undo** (`undo`): *Number of commands to undo* <1> (at most the steps there are; a number below 1 or not whole is refused), with the options *Mark* (keeps the undo depth now as a mark, for this session) and *Back* (back to the last mark, which goes; with no mark, *No mark is set: undo everything?* Yes or No). A mark deeper than the stack is later goes.
- **Redo** (`redo`): the step taken back last; `Nothing to redo.` when there is none.

Inside a running command `U` stays Back (its last value taken back).

**Line Type** (`linetype`, `LT`; transparent): *Line type option* with *?* (*Line types to list* <*>: the drawing's line types matching comma-separated wildcards, as a report of name and description), *Load* (*Line types to load*: names or wildcards of MitCad's line type library for the drawing's measurement; one the library has not is refused) and *Set* (*Line type to make current* <the current one>: `ByLayer`, `ByBlock`, a line type of the drawing or of the library, which is loaded; kept as `$CELTYPE`, which a new entity takes, by layer when the drawing has no line type of that name); Enter ends. The command line's `load` does what `drafting_load_linetype` does.

**Match Properties** (`match_properties`, `MA`): *Source object* (picked, or a point typed), then *Destination objects* until Enter or Esc, each selection taking the source's properties (the source itself and objects on locked layers left as they are; the line says how many took them). *Settings* turns properties on or off for this run, one option each: *Layer*, *Color*, *Line Type*, *Line Weight*, *Line Type Scale*, *Transparency*, *Plot Style* (the general ones, those `drafting_match_properties` copies when told nothing) and *Text* (a text's or multiline text's style and height; a text's width factor and oblique angle from a text), *Dimension* (its style and overrides, laid out again), *Hatch* (pattern, angle, scale and spacing, or the fill), *Polyline* (its width), *Viewport* (its scale and frozen layers), *Table* (its style) and *Multileader* (its style, leader type, arrow, landing, dogleg and gap), each copied only between objects of the kinds that have it; Enter closes Settings. Every one is on at first.

**Units** (`units`, `UN`; transparent): *Length format* (*Scientific*, *Decimal*, *Engineering*, *Architectural*, *Fractional*), *Length precision (decimal places)* (0 to 8), *Angle format* (*Decimal Degrees*, *Deg/Min/Sec*, *Grads*, *Radians*, *Surveyor's Units*), *Angle precision (decimal places)*, *Direction of angle 0* (an angle counter-clockwise from the x axis), *Angles measured* (*Counterclockwise*, *Clockwise*) and *Insertion unit* (a unit's name as `drafting_units` takes it; the drawing's measurement follows it), each with the drawing's own as its default and applied at once, as `drafting_units` sets them.

**Variable** (`setvar`, `SET`; transparent), or a variable's name typed alone where no command has that name: *Variable name* (option *?*), then *New value for LTSCALE* with the value as the default, checked as the variable's own command checks it (a refusal says what the variable takes and the step stays); Enter keeps it. The variables MitCad uses: `ANGBASE`, `ANGDIR`, `AUNITS`, `AUPREC`, `CANNOSCALE`, `CECOLOR`, `CELTSCALE`, `CELTYPE`, `CELWEIGHT`, `CETRANSPARENCY` (see the section of its own), `CHAMFERA`, `CHAMFERB`, `CLAYER`, `CPLOTSTYLE`, `DIMSTYLE`, `FILLETRAD`, `INSUNITS`, `LTSCALE`, `LUNITS`, `LUPREC`, `LWDISPLAY`, `MEASUREMENT`, `MIRRTEXT`, `MSLTSCALE`, `OFFSETDIST`, `PDMODE`, `PDSIZE`, `PSLTSCALE`, `SPLINESEGS`, `SPLINETYPE` (see the section of its own), `TEXTSIZE`, `TEXTSTYLE` (named without `$`, in any case). A variable a file brought that MitCad keeps but does not use is shown read only (its value and `shown only`); a name that is none of them is refused in words. *?* lists them, with their values, by comma-separated wildcards (*Variables to list* <*>), as a report.

Each of these commands that changed the drawing is one undo step named after it (`Variable in the model space of Drawing1`, `Match Properties in …`, `Units in …`, `Line Type in …`).

## Layer delete, merge and states

### `drafting_delete_layers`

```json
{"cmd": "drafting_delete_layers", "drawing": "D1", "layers": ["Old"],
 "entities": "move", "to": "Walls"}
```

Deletes `layers`. Layers without entities go at once; layers with entities (in any space or block) only with `entities`: `move` (to the layer `to`, layer `0` when left out) or `erase` (erased with them), else refused in words with their number (`The layer has 2 entities: move them to another layer or erase them with it.`). Refused too, nothing changed: layer `0`, `Defpoints`, the current layer, a layer an external reference brings (`site|Walls`), `to` among the layers deleted. The model space viewports' frozen layers, Unisolate, Layer Previous and the saved layer states forget a deleted layer. Answer: `drawing`, `layers` (the names deleted), `entities` (how many moved or erased), `message` (in words: `Deleted layer “Old” and moved 2 entities to layer “Walls”.`). Undo label `Delete layer Old of Drawing1`.

### `drafting_merge_layers`

```json
{"cmd": "drafting_merge_layers", "drawing": "D1",
 "layers": ["Walls-old", "Walls-new"], "into": "Walls"}
```

Moves the entities of `layers` (in every space and block) to the layer `into` and deletes `layers`, as a delete above forgets them; a merged current layer makes `into` current (refused when `into` is frozen). Refused: layer `0`, `Defpoints`, a reference's layer, `into` among `layers`. Answer: `drawing`, `layers`, `into`, `entities`, `current` (`into` became current), `message`. Undo label `Merge layers into Walls of Drawing1`.

### `drafting_layer_state`

```json
{"cmd": "drafting_layer_state", "drawing": "D1", "operation": "restore",
 "name": "Plan", "properties": ["on", "frozen", "color"], "view": 1}
```

A drawing's saved layer states, by `operation`:

- `save`: every layer's on, frozen, locked, plot, color, line type, line weight, transparency and plot style, and the current layer, as the state `name` (refused when the drawing has a state of that name in any case, or for a name empty, with a space at either end, starting with `*` or longer than 255 letters) with `description`; with `view` (a model space viewport's view id) the layers frozen there as its **VP Freeze**. MitCad has no "frozen in new viewports" setting: a state's VP Freeze is the viewport's it was saved in.
- `restore`: on each of the state's layers the drawing has, the `properties` given (`on`, `frozen`, `locked`, `plot`, `vp_freeze`, `color`, `linetype`, `lineweight`, `transparency`, `plot_style`), or those it was saved with; the state's current layer made current when the drawing has it and it is not frozen; the current layer never frozen. `turn_off_others`: the layers the state does not have turned off, else left as they are. With `view`, its VP Freeze frozen and thawed in that viewport. One change `drafting_layer_previous` gives back. Answer: `state`, `layers` (how many it set), `turned_off`, `message`.
- `rename` (`new_name`), `describe` (`description`), `delete`.
- `import`: the states of another drawing file (`path`, `.dxf` or `.dwg`, relative to `base`, the design's folder), `names` of them or all: each layer matched by name (those this drawing lacks left out), its line type by name; a state of a name the drawing has replaces it. Answer: `states`, `replaced`, `layers_left_out`, `message`. File IO: the app gives it, an external client (MCP) cannot.

The states are kept in DXF's own form, as a file has them: the LAYER table's extension dictionary holds `ACAD_LAYERSTATES`, a dictionary of one `XRECORD` per state (the properties' mask in 91: 1 on, 2 frozen, 4 locked, 8 plot, 16 VP Freeze, 32 color, 64 line type, 128 line weight, 256 plot style, 1024 transparency; the description in 301, the current layer in 302, then per layer its handle in 330, flags in 90, color index in 62 and a true color in 92, line weight in 370, line type in 331, plot style in 1 or 390, transparency in 440). A file's own states are read so and written back as they were; a state saved or changed in MitCad is written in the same form. The same holds for a `.dwg` file: the LAYER table's control object keeps its extension dictionary when the DWG writer writes it and the DWG reader reads it, so a `.dwg` file's own states are the opened drawing's (`drafting_import_dwg`) and import from it, and a drawing's states are saved in the `.dwg` it is written to. Undo labels `Save layer state Plan of Drawing1`, `Restore layer state …`, `Rename …`, `Describe …`, `Delete …`, `Import layer states into Drawing1`.

### `drafting_all_layers`

```json
{"cmd": "drafting_all_layers", "drawing": "D1", "operation": "thaw"}
```

Thaws (`thaw`), turns on (`on`) or unlocks (`unlock`) every layer: one change `drafting_layer_previous` gives back (none when every layer is so already). Answer: `drawing`, `layers` (the handles changed). Undo labels `Thaw all layers of Drawing1`, `Turn all layers on of Drawing1`, `Unlock all layers of Drawing1`.

**Thaw All Layers** (`laythw`) and **Turn All Layers On** (`layon`) run as they start. Of the selected entities' layers: **Layer Off** (`layoff`), **Layer Freeze** (`layfrz`; in a model space viewport frozen in that viewport only), **Layer Lock** (`laylck`), **Layer Unlock** (`layulk`, an entity of a locked layer picked), **Layer Delete** (`laydel`, erasing their entities after Yes), **Layer Merge** (`laymrg`, into the layer of an entity picked, after Yes) and **Change to Current Layer** (`laycur`). Each change of the layers' states is one change Layer Previous gives back. A state saved through the command line in a model space viewport keeps that viewport's frozen layers, and one restored there gives them back to it; the response's `viewport_layers` (`freeze`, `thaw`) says what a command froze and thawed in its viewport.

## Drafting regions

### `drafting_boundary`

```json
{"cmd": "drafting_boundary", "drawing": "D1", "points": [[50, 30]],
 "object_type": "region"}
```

For each point (in the model space, or `sheet`'s paper space) the smallest area closed by lines, arcs, circles, polylines, ellipses, splines and regions that holds it, as Hatch finds it, and with `islands` (true by default) the islands bordering it: each loop becomes a closed polyline (`object_type` `polyline`, the default: arcs as bulges, a whole circle as two, elliptical and spline pieces as arcs no farther than 0.01 mm) or a region of its own (`region`), counter-clockwise, on the current layer with the current properties. One undo step (`Boundary in Drawing1`). Refused, nothing changed: no point, a point outside every closed area (Hatch's words). Answer: `drawing`, `handles`.

### `drafting_region`

```json
{"cmd": "drafting_region", "drawing": "D1", "handles": ["2A", "2B"]}
```

Each closed polyline (or one whose ends meet), circle, full ellipse and closed spline among `handles`, and each chain of lines, arcs, open polylines, elliptical arcs and open splines meeting end to end that closes, becomes a region on the current layer; the objects used are erased. One undo step (`Region in Drawing1`). Refused when nothing closes (`The selected objects form no closed loop.`). Answer: `drawing`, `handles` (the regions), `erased`, `not_closed` (the objects that form no closed loop).

### `drafting_region_boolean`

```json
{"cmd": "drafting_region_boolean", "drawing": "D1", "operation": "subtract",
 "handles": ["2A"], "subtract": ["2B"]}
```

`union` (two regions or more in `handles`), `intersect` (likewise) or `subtract` (`handles` the regions to subtract from, `subtract` those to take away). The regions' curves are cut where they meet into a graph of pieces (the hatch boundary's, pieces lying on each other made one); each half piece is told whether the result lies on its left (a region's own edge by its direction, any other piece by whether its middle lies in the region), and the half pieces with the result on their left only make the result's loops, pieces of one curve joined again. Regions touching or overlapping along edges combine so. The result goes into the first region of `handles` (its handle, properties and place in the draw order); the others are erased. One undo step (`Subtract in Drawing1`). Refused in words, nothing changed: another entity (`Only regions can be combined.`), a region whose body was not read, an empty result (`The regions have no area in common: nothing is left.`, `Nothing is left: the regions taken away cover the regions to subtract from.`). Answer: `drawing`, `handle`, `area`.

**On the command line** (`drafting_command_line`): **Boundary** (`boundary`, `BO`) asks `Pick an internal point` with the options `Object type` (`Polyline`, `Region`) and `Islands` (`Island detection`: `Detect`, `Ignore`), a point each run's objects, Enter ends, the note `Boundary made 2 regions.`; **Region** (`region`, `REG`) asks `Select objects`, the note `2 regions made. 1 object forms no closed loop.`; **Union** (`union`, `UNI`) and **Intersect** (`intersect`, `IN`) ask `Select regions`; **Subtract** (`subtract`, `SU`) asks `Select regions to subtract from`, then `Select regions to subtract`. Explode takes regions; Area's Object asks `Select a circle, an ellipse, a polyline, a spline, a hatch or a region`.

## Images and PDF underlays

### `drafting_clip_image`

```json
{"cmd": "drafting_clip_image", "drawing": "D1", "handle": "2A", "op": "new", "points": [[10, 60], [35, 85]]}
```

- `op`: `new` with `points` (two opposite corners of a rectangle, or a polygon of three points or more, in the space; `inverted` keeps what is outside it), `on`, `off` (the boundary kept, not applied), `delete`, `invert`. An image or a PDF underlay; `sheet` as above.

### `drafting_adjust_image`

```json
{"cmd": "drafting_adjust_image", "drawing": "D1", "handles": ["2A"], "brightness": 60, "contrast": 50, "fade": 30, "transparent": true}
```

- An image's `brightness`, `contrast` and `fade` are 0 to 100 (50, 50 and 0 as attached); `transparent` leaves its background pixels out (`TRANSPARENCY`). An underlay's `contrast` is 20 to 100, its `fade` 0 to 80, `monochrome` draws it in its pen's color. What is left out is kept; other entities among `handles` are left as they are. Result: `adjusted` (how many).

### `drafting_underlay_layer`, `drafting_detach_image`, `drafting_image_settings`

```json
{"cmd": "drafting_underlay_layer", "drawing": "D1", "handle": "2B", "layer": "Notes", "on": false}
{"cmd": "drafting_detach_image", "drawing": "D1", "image": "site"}
{"cmd": "drafting_image_settings", "drawing": "D1", "image_frame": 2, "underlay_snaps": true}
```

- `drafting_underlay_layer` turns a layer of an underlay's page off or on for that underlay (`ULAYERS`; kept in the underlay's `MITCAD` extended data, 1000 `ULAYERS` then the layers changed).
- `drafting_detach_image` takes an image file or PDF page out, by its name or its definition's handle, with every image or underlay of it.
- `drafting_image_settings`: `image_frame` (`IMAGEFRAME`: 0 no frames, 1 shown and plotted, 2 shown and not plotted), `underlay_snaps` (`PDFOSNAP`: the object snaps find the underlays' end points, mid points, centers and nearest points).

### `drafting_convert_pdf`, `drafting_pdf_conversion`

```json
{"cmd": "drafting_convert_pdf", "drawing": "D1", "handle": "2B"}
{"query": "drafting_pdf_conversion", "drawing": "D1", "handle": "2B"}
```

- Replaces one PDF underlay with what it shows of its page, one undo step (`Convert a PDF`); `sheet` as above. The entities take its place in the draw order, on its layer, at its position, scale and rotation, in the drawing's unit. Other underlays of the page stay, and the PDF file is not touched; the page's definition goes with its last underlay.
- Strokes become `LINE`s and `LWPOLYLINE`s (a closed one stays closed) with the page's color and the nearest standard line weight, fills solid `HATCH`es with their holes, texts `TEXT`s at their place, height and width in a text style of their font's family. The letters a text was drawn with are then left out.
- Only what is visible: the layers the underlay shows, inside the page, its clipping paths and the underlay's clip boundary, cut there. A white background of the whole page is left out. The underlay's fade and contrast are not kept; a monochrome one's entities have its own color.
- Limits: curves are the polylines the reader makes of them (0.05 mm on the page), each dash of a dashed line is a line, bold and italic are not kept, and at most 200,000 entities are made. Images, shadings and patterns MitCad does not draw, and texts in a font that is not embedded and not read or that a clip cuts, are left out. A text whose letters the file does not name, or drawn with outlines that a clip cuts, stays as outlines, and so does an outlined text of a page attached before this conversion was there: attach the page again.
- Result: `drawing`, `handles`, `lines`, `polylines`, `closed` (of the polylines), `fills`, `texts`, `texts_as_outlines`, `left_out` (`images`, `texts`, `shadings`), `truncated` and `notes` (what is left out, in sentences). The query gives the same without `handles` and changes nothing.
- Refused, with nothing changed: another entity, one on a locked layer, a page that was not read, and a page with nothing to convert (`The PDF page is an image, with no lines or texts to convert. The PDF is unchanged.`).

## Edit Spline

### `drafting_edit_spline`

```json
{"cmd": "drafting_edit_spline", "drawing": "D1", "spline": "2A",
 "edit": "move_fit", "index": 1, "at": [10, 12]}
```

Makes one change of the spline `spline` (in the model space, or `sheet`'s paper space), one undo step named by it (`Edit Spline: Move fit point`). `edit` and its fields:

| `edit` | Fields | What it does |
|---|---|---|
| `close`, `open` |  | A fit spline fitted again closed or open; a spline of control points closed periodic of them (its first `degree` points wrapped round, uniform knots), opened to the clamped spline of them again (a closed clamped one loses the span that closes it). |
| `join` | `objects` | Lines, arcs, open polylines and open splines meeting its ends (within 0.000 001 of the size) become part of it, one spline of their highest degree with a corner at each joint, and are erased; its fit data goes. |
| `add_fit` | `index`, `at`, `before` | A fit point after the fit point `index` (before it with `before`). |
| `delete_fit` | `index` | A fit point deleted (two stay, three on a closed spline). |
| `kink` | `at` | A corner at the spline's point nearest `at`: that fit point, or a new one there. |
| `move_fit` | `index`, `at` | A fit point moved. |
| `purge_fit` |  | The fit data dropped, the control points kept: the shape stays. |
| `tangents` | `start_tangent`, `end_tangent` | The directions at the ends (a closed spline's at its first point); one left out: free of bend. |
| `tolerance` | `value` | The fit tolerance (0: through the fit points). |
| `to_fit` |  | A spline of control points given fit points at its knots, its corners as kinks and its end directions, its control points kept: the shape stays. |
| `add_control` | `at` | A control point at the spline's point nearest `at` (a knot inserted): the shape stays. |
| `delete_control` | `index` | A control point and a knot removed (`degree + 1` stay). |
| `elevate_order` | `value` | The order (degree + 1) raised to `value`, 26 at most: the shape stays. |
| `move_control` | `index`, `at` | A control point moved (a closed spline's twin with it). |
| `weight` | `index`, `value` | A control point's weight, above 0 (all 1: none kept). |
| `reverse` |  | The spline run the other way: the same shape; its fit points, kinks and tangents reversed. |
| `to_polyline` | `value` | The spline replaced by an `LWPOLYLINE` through points along it, each knot span divided into `value` (0 to 99; 0 as 1) steps, closed when the spline is; it keeps the spline's handle and properties. |

The fit data edits (`add_fit`, `delete_fit`, `kink`, `move_fit`, `purge_fit`, `tangents`, `tolerance`) need fit points; `to_fit` a spline without them. Refused in words, nothing changed: no such spline or point, too few points left, a tolerance below 0, a weight not above 0, an order not above the spline's, objects that do not meet its ends, a direction of no length. Answer: `drawing`, `handle`, `type` (`SPLINE`, or `LWPOLYLINE` after `to_polyline`), `joined` (the handles `join` erased), `edit`.

**DXF.** A spline is written with its fit points, `fit_tolerance` (44, when above 0) and tangents (12 and 13) besides its control data, and read back the same; its kinks are read from its knots.

**On the command line** (`drafting_command_line`): **Edit Spline** (`splinedit`, alias `SPE`) asks `Select a spline` (a spline selected before it is taken), then `Spline option` with Close or Open, Join, Fit data (a spline with fit points), Edit vertex, Method (Fit or CV: the spline given fit points at its knots or its fit data purged, its shape kept), Convert to polyline (`Precision (0 to 99)`, 10 by Enter; the command ends), Reverse, Undo (the command's last edit taken back) and Exit (Enter). Fit data's options: Add, Close or Open, Delete, Kink, Move, Purge, Tangents, Tolerance, Exit; Edit vertex's: Add, Delete, Elevate order, Move, Weight, Exit. The whole command is one undo step (`Edit Spline in the model space of Drawing1`).

## Edit Polyline

### `drafting_edit_polyline`

```json
{"cmd": "drafting_edit_polyline", "drawing": "D1", "handles": ["2A"],
 "operation": "insert_vertex", "vertex": 1, "at": [50, 20]}
```

Edits the polylines of `handles` in the model space (or `sheet`'s paper space) as one undo step (`Edit Polyline (Insert) in the model space of Drawing1`). A line or an arc among them becomes a polyline first (an arc's bulge from its sweep) unless `convert` is false, which refuses them. `operation`:

- `close` (a segment from the last vertex back to the first), `open`, `reverse` (the vertices the other way round, a fitted polyline's frame with them, each tangent turned half a turn), `fit`, `decurve` (a fitted polyline's frame back, every segment straight; tangents kept), `width` (`width`: every segment's, the vertices' own widths cleared), `ltype_gen` (`on`), `spline` (`spline_type` `quadratic` or `cubic` and `segments`, points to a frame segment: both kept as the drawing's `$SPLINETYPE` 5 or 6 and `$SPLINESEGS`; left out, the drawing's, cubic and 8 by default): on every polyline given.
- `join`: one polyline (open) grown by `objects` (lines, arcs and open polylines) whose ends meet its ends, each time the nearest, within `fuzz` (0: within a millionth of the drawing's size); several polylines given are joined among themselves and with `objects` into chains, each kept in the first of its chain. A gap is closed by `join_type`: `extend` (the two end segments run on, or are cut back, to where their lines meet; straight ends only, else a segment is added), `add` (a straight segment between the ends) or `both`. The result is closed when its ends meet; the others are erased; a fit is taken off. Refused when nothing joins.
- Of one polyline, by vertex number from 0 (a fitted polyline's frame vertices; the frame is fitted again): `insert_vertex` (`at` after `vertex`, its segment split into two straight ones), `move_vertex` (`vertex` to `at`), `remove_vertex` (the segment before it runs straight to the next; two vertices stay at least), `straighten` (`vertex` to `to_vertex` one straight segment, the vertices between taken away; one vertex: the segment after it straight; the fit taken off), `break` (the segments from `vertex` to `to_vertex` taken away, a closed polyline opened there; one vertex splits the polyline there; each piece a polyline of its own with the first's properties, the first keeping its handle), `tangent` (`angle`, radians, the direction a curve fit leaves `vertex` in), `vertex_width` (`start_width` and `end_width`, default the start, of the segment after `vertex`; a constant width goes to every segment first), `add_vertex` (`at` after `vertex`, which splits the segment after it, or after an open polyline's last vertex runs the polyline on to it; or in `segment`: an arc split into two arcs of its circle) and `convert_segment` (the `segment` an arc through `at`, or straight without `at`).

Refused in words, nothing changed: an object that is no polyline, line or arc, a vertex or segment the polyline has not, a value the operation needs left out (`The operation needs a vertex.`), a negative width, a vertex edit of several polylines, an arc's point on the segment's line. Answer: `drawing`, `polylines` (those edited, a break's pieces with them), `converted`, `erased`, `added`.

**On the command line** (`drafting_command_line`): **Edit Polyline** (`pedit`, `PE`) asks `Select a polyline` (option Multiple); a line or an arc picked asks `The object is not a polyline. Turn it into one?` (Yes, the default, or No). Then `Enter an option`, each edit at once, until Enter: Close or Open, Join (one polyline: `Objects to join`; Multiple: `Fuzz distance` <0> or Jointype, `Join type` Extend, Add or Both), Width (`New width for all segments`), Edit vertex, Fit, Spline (the drawing's `$SPLINETYPE` and `$SPLINESEGS`), Decurve, Ltype gen (`Line type pattern over the vertices` ON or OFF), Reverse and Undo (the last edit of this run back). Edit vertex marks the current vertex in the drawing area (the prompt's `mark`, painted in the hover color) and asks `Enter a vertex editing option` <Next>: Next, Previous, Break and Straighten (the vertex they go to marked, Next, Previous, Go or eXit), Insert (`Location of the new vertex`), Move (`New location of the marked vertex`), Regen, Tangent (`Direction of the vertex tangent`), Width (`Starting width for the next segment`, `Ending width for the next segment`) and eXit. The whole command is one undo step.

**Grips**: a polyline's grips are its vertices (a fitted one's frame) and the middle of each segment (not of a fitted one's). Dragging a vertex grip moves the vertex; a straight segment's middle moves the segment, an arc's middle makes the arc run through the point. With a grip of a polyline hot, Grip Edit's prompt offers besides its modes Add Vertex (`Point of the new vertex`) and Remove Vertex on a vertex grip, Add Vertex and Convert to Arc (`Point the arc runs through`) or Convert to Line on a middle grip.

## Rich multiline texts

### `drafting_mtext_format`

```json
{"query": "drafting_mtext_format", "text": "{\\pxi-3,l3,t3;1.^IOne\n2.^ITwo}\n\\S1#2;"}
```

A multiline text's codes (as a command asks them: a line break a new paragraph) as the editor's paragraphs: `{"paragraphs": [...]}`, each with `spans` and, where set, `align` (`left`, `center`, `right`), `first`, `left`, `right`, `before`, `after` (in heights of the text), `tabs` (`at`, `kind`: `left`, `center`, `right`, `decimal`), `spacing` (`style`, `factor`) and `column_break`. A span has `text` (a tab as a tab, a backslash and braces as their codes, a stack as its parts and separator) and, where set, `font`, `bold`, `italic`, `height` (over the text's), `absolute_height`, `width_factor`, `oblique` (radians), `tracking`, `color` with `rgb` (`#rrggbb`, for showing), `underline`, `overline`, `strike`, `valign` and `stack` (`top`, `bottom`, `kind`: `bar`, `diagonal`, `tolerance`). It reads no drawing.

### `drafting_mtext_codes`

```json
{"query": "drafting_mtext_codes", "paragraphs": [
  {"spans": [{"text": "Plain "}, {"text": "bold", "bold": true, "font": "Arial"}],
   "align": "center"}]}
```

Such paragraphs as codes again: `{"text": "{\\pxqc;Plain {\\fArial|b1|i0;bold}}"}`: each paragraph after `\P` (`\N` when it starts a column), its properties in braces of its own, each span's format in braces of its own; a span's text as typed (codes typed stay codes), a tab as `^I`.

## Plot style tables and named plot styles

### `drafting_plot_style_mode`

```json
{"cmd": "drafting_plot_style_mode", "drawing": "D1", "mode": "named", "table": "monochrome.ctb"}
```

- `mode` `named`: through the color-dependent table `table` (required), whose colors become named styles in a named table of its name's stem (`monochrome.stb`) that the drawing gets; each layer and each entity of a color of its own (a true color by its nearest index) takes the style of its color, and the sheets plotting with a color-dependent table take the named one.
- `mode` `color`: every layer's and entity's named style dropped (by layer again), the current plot style by layer, and the sheets plotting with a named table take `table` (a `.ctb`; none when left out).
- Refused, in words, for a drawing in the mode already. One undo step. Answer: `drawing`, `color_dependent`, `table` (the named table made), `layers`, `entities`, `sheets` (how many changed), `tables`.

### `drafting_current_plot_style`

```json
{"cmd": "drafting_current_plot_style", "drawing": "D1", "style": "Thick"}
```

- `style`: `ByLayer`, `ByBlock` or a named style (added to the drawing's names when it lacks it), the style new entities take. Refused in a color-dependent drawing. One undo step. Answer: `drawing`, `style`.

## References clipped, opened and edited

### `drafting_clip_xref`

```json
{"cmd": "drafting_clip_xref", "drawing": "D1", "reference": "2A0", "boundary": [[0, 0], [40, 30]]}
{"cmd": "drafting_clip_xref", "drawing": "D1", "reference": "2A0", "boundary": [[0, 0], [50, 0], [25, 30]], "invert": true}
{"cmd": "drafting_clip_xref", "drawing": "D1", "reference": "2A0", "on": false}
{"cmd": "drafting_clip_xref", "drawing": "D1", "reference": "2A0", "delete": true}
```

`reference`: a block reference or an external reference by its handle, in the model space or a sheet's paper space (`sheet`). `boundary`, in the space's coordinates: two points are a rectangle's corners, three or more a polygon; it replaces an old boundary; `invert` keeps what lies outside it. Without a boundary: `on` turns clipping on or off, `invert` inverts the reference's own boundary, `delete` takes it out, `generate_polyline` draws it as a closed polyline on the current layer (its handle is `polyline`). Refused in words: a boundary enclosing nothing or whose sides cross (`The clip boundary's sides cross each other.`), a reference without a boundary for `on`, `invert` and `generate_polyline` (`The reference has no clip boundary.`), an entity that is no block reference. One undo step. Result: `drawing`, `reference`, `clip` (`boundary` in the block's coordinates, `inverted`, `on`, the kept `front` and `back`; null without one), `polyline`.

### `drafting_set_clip_frame`

```json
{"cmd": "drafting_set_clip_frame", "drawing": "D1", "frame": "plotted"}
```

The drawing's clip frame (`hidden`, `plotted` or `shown`), one undo step. The command line's Clip Frame (`XCLIPFRAME`) sets it by its number.

**Open Reference.** The command line's Open Reference (`XOPEN`, and External References › Open by name) answers `open`: the absolute path of the reference's file (a nested reference's own file, picked as Edit Reference picks one), which the app opens in a tab of its own as File › Open opens a `.dxf` or `.dwg` file (a tab opened from it already comes forward). Refused in words when the file is not found (`The drawing file of site, plans/site.dxf, is not found.`) or is no drawing file.

### `drafting_edit_xref`

```json
{"cmd": "drafting_edit_xref", "drawing": "D1", "reference": "2A0", "base": "C:/projects/house"}
{"cmd": "drafting_edit_xref", "drawing": "D1", "reference": "2A0", "nested": ["2B4"], "base": "C:/projects/house"}
```

Opens the external reference `reference` (or the last of `nested` under it) for editing in place, one undo step. With `base` (file IO) its file is checked first as above and the file's handles are paired with the working set; without it (as MCP opens it) nothing is read and the file is checked when it is saved. `unsaved`: drawing files open in the app with changes not saved. Result: `drawing`, `editing` (`block`, `name`, `path`, `reference`, `working`). `drafting_xrefs` and `drafting_blocks` (`editing.xref`, the path) give a running reference edit.

### `drafting_close_xref_edit`

```json
{"cmd": "drafting_close_xref_edit", "drawing": "D1", "base": "C:/projects/house"}
{"cmd": "drafting_close_xref_edit", "drawing": "D1", "save": false}
{"cmd": "drafting_close_xref_edit", "drawing": "D1", "base": "C:/projects/house", "leave_out_bodies": true}
```

Closes the reference edited in place, one undo step: `save` (the default; file IO, `base` needed) writes it back as above, `false` discards it. Refused in words when no reference is edited, or when the file cannot be written (the edit stays open). Result: `drawing`, `saved` (null when discarded; else `name`, `file`, `backup`, `changed`, `added`, `erased`, `reloaded`, and `bodies_left_out` when any were). The 3D bodies of a `.dwg` go back into it unchanged; when one cannot, Save is refused, nothing is written and the message names them, unless `leave_out_bodies` (default false) says to save without them.

`drafting_xrefs` adds, for each external reference, `writable` (its file and folder) and `references` (each reference of it in the spaces: `handle`, `paper` (a paper space's key, null for the model space), `clip`), and for the drawing `clip_frame` and `editing` (as above, null when no reference is edited). The command line's `drafting_command_line` takes `unsaved` too, for Edit Reference.

**MCP and the CLI.** MCP may clip, set the clip frame and open and discard an edit (without `base`); Save, an edit opened with `base` and `drafting_xref_file` read or write files, which MCP refuses by their class (`command_class_with`). The app does them, and so does `mitcad-cli run --open design.mitcad --save …` with a command script whose lines give `base`.

## Drafting named views

### `drafting_named_view`

- `drafting_named_view` `{drawing, name, sheet?, center?, height?, width?, window?, twist?, category?, description?, layer_state?, rename?, delete?}`, one undo step: with `center` and `height` (`width` the height when left out) or `window` (two opposite corners) it saves that window under the name, of the model space, or with `sheet` (from 0) of that sheet's paper space; a view of that name (any case) is saved again, keeping its handle, its details, its UCS and the groups it was read with (its twist too unless `twist` is given). Without a window it changes the view of that name: `rename`, `category`, `description`, `layer_state`; `delete` removes it. Answers the view as the query does (`deleted` with its name for a deletion). Refused in words: a name DXF's tables do not take (empty, over 255 letters, one of `< > / \ " : ; ? * | , =` or backquote), a name another view has, the name of a 3D view the file keeps, both a window and a middle, a window of no size, a detail over 255 letters or of more than one line, a view that is not there.

### `drafting_named_views`

- The query `drafting_named_views` `{drawing}` answers `views` (each `name`, `handle`, `space` `model` or `paper`, `sheet` of a paper space view, `center`, `height`, `width`, `window` as its two corners, `twist` in radians, `ucs` with `origin` and `angle`, and `category`, `description` and `layer_state` where set) and `active` (the active view's window as a view's, `null` for the extents). For example `{"query": "drafting_named_views", "drawing": "D1"}`.
- **Restoring** a view is the application's: it shows the window the query gives on the view's own space. The command line's **View** (`view`, alias `V`) asks for *?* (a report of the views, a group each), *Delete*, *Restore*, *Save* or *Window*, the names offered from the drawing's views: *Save* saves the window shown (`drafting_command_line` takes it as `shown`, two corners in the space's coordinates; without it *Save* is refused with a hint to use *Window*), *Window* a name and two corners, both with the place's UCS and refused in a viewport; *Restore* changes nothing in the drawing and answers the view change `{"change": "restore", "name", "paper"?, "min", "max", "sheet"?}` (`sheet` the paper space's sheet), which the application shows as Zoom's window, switching to the view's Model tab or sheet; Zoom Previous gives the view before it back.
- `drafting_export_dxf` takes `active_view` (two corners in the model space): written as the file's active view, the drawing unchanged.

**DXF and DWG.** A `VIEW` record is read as a named view when it looks straight down the z axis (11 to 31), is not a perspective view (71's bit 1) and its UCS, where it has one (72, 110 to 132), lies in the drawing's plane: its middle (10, 20) is in display coordinates from its target (12, 22), turned by its twist (50); 70's bit 1 marks a paper space view, whose numbers are in the drawing's unit. Another view (a 3D one) is kept as the file has it. The record's other groups are kept and written back in its order; which sheet a paper space view is of (by its layout's name), its category, description and layer state are MitCad's extended data `MITCAD_VIEW` (`SHEET`, `CATEGORY`, `DESCRIPTION`, `LAYER_STATE`); a paper space view without it is the active layout's. The views are written in every DXF version the writer writes, the groups R2007 brought left out of an older version. The active view is read from the first `*ACTIVE` viewport (12, 22 from 17, 27 turned by 51; 40 its height, 41 its aspect) and written over it. A `.dwg` file's views come through the same reader: `mitcad-dwg` decodes the view records (from R2000 with their UCS, from R2007 their lighting, background, visual style and sun) into these groups; a record whose data it does not know is left out as before. Writing the view table into a `.dwg` is the DWG writer's.

Saved form: `tables.views` (each `handle`, `name`, `paper` for a paper space view, `window` with `center`, `height`, `width`, `twist`, `ucs`, `layer_state`, `category`, `description`, `groups` as read) and `tables.active_view`, both left out while empty: an older drawing loads as it was.
