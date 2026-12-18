# Circuit boards

A printed circuit board's `.kicad_pcb` file comes in as a linked component: the board with its holes, and each footprint of its bill of materials a component placed on it where the file places it, made of the footprint's 3D model. The board shows the clearance its parts take in an enclosure, and the markings an enclosure is checked against.

| Command | Fields | Result |
|---|---|---|
| `insert_board` | `path` (a `.kicad_pcb` file), `holes` (`all`, the default: every pad's and via's hole; `mounting`: the holes without copper and those of mounting hole footprints; `none`), `copper` (default false: the outer copper as thin bodies), `silkscreen` (default false: the silkscreen and the solder mask's artwork as thin bodies), `stand_ins` (default true: a stand-in for each footprint without a 3D model that can be read), `bom_excluded` (default false: the footprints left out of the bill of materials, with their models; both: [Board stand-ins and parts left out of the BOM](../topics/circuit-boards.md#board-stand-ins-and-parts-left-out-of-the-bom)), `transform`, `name` (the file's name by default), `base` (the folder of a relative path; the design file's), `model_folders` (only 3D models inside these folders are read: an agent's connection; left out: wherever they are) | `component`, `occurrence`, `name`, `bodies` (the board's own), `components` (`component`, `occurrence`, `name` of each footprint's), `boxes` (how many footprints a stand-in stands for), `holes` (drilled), `options` (`holes`, `copper`, `silkscreen`, `stand_ins`, `bom_excluded`), `messages` (a line for each footprint without a 3D model that could be read, and for what else did not come in as the file has it), `layers_left_out` (the keys of the layers that could not be built: `copper_top`, `copper_bottom`, `silkscreen_top`, `silkscreen_bottom`, `mask_top`, `mask_bottom`; empty when all were built). One undo step, `Insert <file>` (`Insert controller.kicad_pcb`); undo takes the board and its components out again |
| `set_board_options` | `component` (a linked board: uid or name), and what changes: `holes`, `copper`, `silkscreen`, `stand_ins`, `bom_excluded` (each left out stays as it is); `base` (as `update_link`'s) | `component`, `changed` (false: read with these options already, no undo step), `options`, `messages`, `layers_left_out` (the keys of the board's layers left out, as `insert_board` gives them; empty when none). Reads the board again with the options in one undo step, `Board Options of <name>`. Refused: a component that is not a linked board (`<name> is not a linked circuit board; only a board inserted from its file has board options`); a design not saved yet, whose board's file is followed from the design's folder as `update_link` follows it (`the design is not saved yet, so the link is not followed; save the design, then Update Link`); a board whose file cannot be taken (the line saying why) |

| Query | Fields | Result |
|---|---|---|
| `board_options` | `component` | `component`, `holes`, `copper`, `silkscreen`, `stand_ins`, `bom_excluded`, `path` (the link's), `file` (its name). Refused for a component that is not a linked board (`<name> is not a linked circuit board`) |

```json
{"cmd": "insert_board", "path": "boards/controller.kicad_pcb", "base": "/projects/enclosure",
 "holes": "mounting"}
```

The `components` query gives a linked board's options as `board` (`{"holes": "all", "copper": false, "silkscreen": true, "stand_ins": true, "bom_excluded": false}`; absent for other components). A linked board read again by `update_link` or `update_links` lists its layers left out as Linked boards read again says.

**Refused, in words:** a path without the `.kicad_pcb` extension (`Insert Board takes a circuit board's file (.kicad_pcb)`); a file that is not a board, or is damaged (`the board file cannot be read: a list is not closed`); a board whose outline layer has no closed loop. Curves of the outline that close no loop are left out with a line saying how many.

**In the application:** Insert › Insert Board…, File › Import, File › Open and a drop ask **Insert Board** for the options; **Board Options…** on the board's Browser row reads them and changes them by `set_board_options`, and asks to save a design not saved yet first ("Circuit boards"). MCP's `model_insert_board` runs in the application, reads a board in an allowed folder and its 3D models only there (`model_folders`).

## Board layers

**The board.** The component, named after the file, holds the board's body: the outline layer's (`Edge.Cuts`) curves joined into loops (a loop inside another is a cutout), extruded by the board's thickness (the file's, else 1.6 mm) from z 0 up, in the file's coordinates with y up (the file's y points down), from the board's place origin when the file sets one. The holes chosen (`holes`) are drilled through the board. The board shows the library's green paint.

**The thin bodies**, each one body on its face with its look, named after its layer (not `Body<n>`):

| Layer | Option | Body | Where | Look |
|---|---|---|---|---|
| Outer copper: pads, tracks, vias, drawn copper, texts and zone fills | `copper` | `Copper top`, `Copper bottom` | 0.035 mm thick on the board's face | copper |
| Silkscreen: lines, shapes and texts | `silkscreen` | `Silkscreen top`, `Silkscreen bottom` | 0.01 mm thick on the copper (0.035 to 0.045 mm above the top face, the same below the bottom) | white paint |
| Solder mask artwork | `silkscreen` | `Mask openings top`, `Mask openings bottom` | 0.035 to 0.04 mm above the board's top (on the copper, under the silkscreen's top face), the same below its bottom | the library's `gold_polished` |

The texts and curves on them: [Board texts and curves](../topics/circuit-boards.md#board-texts-and-curves); the solder mask's artwork: [Board solder mask artwork](../topics/circuit-boards.md#board-solder-mask-artwork).

**Nothing of a layer is lost:**

- **Corners that meet are one point.** Where two tracks meet in a bend (a straight track and the arc track rounding its corner, or two straight tracks nearly in line), the corners of their bands come out some 1e-7 mm apart (from the track's direction and from the arc's centre fitted through the file's three points), farther apart than the geometry kernel takes as one point. Corners of different outlines closer than 1e-4 mm are made one point: a corner moves only where both its curves can end there (a straight band's corner moves along the round end both bands share). Corners farther apart, and so every clearance, stay as the file has them.
- **Each outline swept, the sweeps united and checked.** Each outline (pad, via, track, drawn shape, zone fill) is swept on its own, and the kernel's union of many (groups of outlines that meet united beside each other, places where it goes wrong mended) makes the body. A point inside each outline, as deep inside as found, must lie inside the body. Outlines the body misses, or that could not be swept, are said in `messages`: `the copper of the board's top is missing 3 of its 975 outlines (pads, tracks and drawn shapes): the geometry kernel could not build them`.
- **The holes in the outlines.** The thin bodies come after the drills and have the holes taken out of their outlines; the drills do not cut them. A hole wholly inside an outline (a via's or a pad's) is a hole of its profile, a hole that crosses an outline's edge (a track running into a via) is cut out of that outline's sweep alone, and an outline wholly inside a hole is left out. So each side's copper and silkscreen stays one body with its look where a drill crosses it (a silkscreen line across a via).

**A layer that cannot be built is left out.** Each layer asked for is built on its own. A layer none of whose outlines can be swept, or whose outlines cannot be united, is left out: the board, the holes chosen, the footprints' components and the other layers come in; a line of `messages` says which layer and why (`the copper of the board's top could not be built, so it is left out: <the kernel's reason>`; likewise `the copper of the board's bottom`, `the silkscreen of the board's top`, `the silkscreen of the board's bottom`, and `the artwork on the solder mask of the board's top` (or `…bottom…`)), and the answer's `layers_left_out` lists its key. The application logs that line, warns of each layer left out and says which in the status bar ("Circuit boards").

**The two copper sides side by side.** The top's and the bottom's copper are independent and are built beside each other: the bottom on a thread of its own with a fork of the kernel (a kernel without one builds them one after the other), the top on the insert's thread; their bodies are then added in turn, the top first.

**Timing.** With `MITCAD_LOG_TIMING` (not `0`) reading or inserting a board writes a line on standard error as each step ends, `Timing board <step>: <ms> ms` (`BoardSteps`): `file_read`, `outline_and_holes`, each layer's key, `components_and_models`, and in Insert Board `design_built` and `placed`. The step `copper_top` times both copper sides' building, `copper_bottom` only the adding of its body. Nothing is timed without the variable.

A tapered extrusion has a trace of its own (it belongs with the taper's explanation in solid-features.md): with `MITCAD_TAPER_TRACE` (`taper_trace`) the parts of a failed taper's explanation and of the resolved taper write a line each on standard error, so that a log names the part that takes the time: `closure: the profile's offset at the far end`, `closure: the offsets <k> to <m> of 64, side by side`, `closure: the walls' distances`, `closure: worked out`, `explanation: its words and places`, `draft failed: explained, thrown` (what follows the error's throw, up to the caller's next line), and `resolved taper: the bands and mitres`, `<n> pieces checked`, `the fuse, exact`, `the fuse within <d> mm`, `its result checked`, `the points inside the bands`.

## Board zone fills with holes

A zone fill whose copper has holes (the clearances around pads, vias and tracks of other nets in a ground pour) comes in as copper with those holes. The file writes each fill as one closed outline in which every hole is joined to the rest by a cut of no width, an edge run once each way. Each pair of such edges is left out, and the edges that remain, joined end to end in the outline's order, are the fill's outer loop and its holes (nested as the board's outline is). A cut drawn out to a hole in one line and back through a corner on it (where another hole's cut joins it) is matched piece by piece: the outline's lines are first cut at the outline's corners that lie on them. A fill without holes is one area as written.

## Board texts and curves

With `copper` or `silkscreen`, the thin bodies of the outer copper and silkscreen (and, with `silkscreen`, of the solder mask's artwork) draw the texts and curves of their layers ("What is read" and "Texts"):

- **Texts:** the board's and its footprints' (a reference or another property shown there), in `Copper top`, `Copper bottom`, `Silkscreen top` and `Silkscreen bottom` with the option of their layer. Hidden texts (a hidden reference or value) stay out of every layer; a shown one comes in with its layer's option. Each is laid out from the kernel's fonts (`font_glyphs`): its letters stretched by the size's width against its height, bold and italic as the file has them, in the font the file names (an embedded one first, below), else in the default font (for the board program's own font, which MitCad does not have); mirrored when it is (a text of the bottom side, mirrored in the file, reads correctly from below), turned by its angle. A footprint's text reads upright (its angle above 90° or down to -90° turned by a half turn) unless the file unlocks it.
- **Variables** are put in: a text's `${NAME}` takes, in this order, the footprint's fields (`${REFERENCE}`, `${VALUE}`, `${FOOTPRINT_NAME}`, `${FOOTPRINT_LIBRARY}` and its properties), the board's own properties, its title block (`${TITLE}`, `${REVISION}`, …; a title block's `${REVISION}` before the project's) and the project's text variables: the project file beside the board (`<board>.kicad_pro`, its `text_variables`). Only a variable that none of them gives stays as written. A project file that cannot be read gives none.
- **Knockout texts** (a text whose layer the file writes with `knockout`): a filled box around the letters, in the text's own frame and turned with it, wider than the letters' ink on each side by half the text's pen or a ninth of its height, whichever is more, with the letters cut out of it (each box swept and its letters cut out of the sweep, as the holes that cross an outline are; a letter's counter stays).
- **Text boxes** (`gr_text_box`, `fp_text_box`): the border, when the box shows one, as bands of its stroke's width with round ends along the box's sides; the text inside, anchored by its justification its margins in from the box's sides (less half the border's width; when the file has no margins, half the border's width and three quarters of the text's height), its lines broken at spaces to fit the box's width less the margins and the pen (a word longer than that stays whole). A turned box (four corners and an angle) turns its text with it.
- **Curves:** a Bézier curve's stroke on the copper and the silkscreen, and an arc's wider than twice its radius, are bands with round ends along the curve's points, the straight pieces within 0.005 mm of it, as the board program draws them.

**The texts' layout** is the board program's drawing, measured in it for texts of one, two and three lines by justification, line spacing, pen and font:

- In the board program's own font a capital's strokes are the text's height high and its pen rounds them, so the capitals are drawn as high as the height and the pen together (1.15 mm for a 1 mm text with a 0.15 mm pen), from half the pen below the font's baseline. A text whose file gives no pen has an eighth of its width (a fifth when bold).
- The lines are 1.68 × 0.9583 = 1.6099 heights apart in that font, and 1.68 heights in a font the file names, whose em is 1.4 heights.
- The block of `n` lines is 1.17 heights plus `n - 1` line pitches high, its top a height above the first baseline; the justification puts its top, middle or bottom at the anchor (so a bottom-justified text's last baseline lies 0.17 heights above it).

**Embedded fonts.** A text whose font (`face`) is one the board file embeds (`embedded_files`, the board's or a footprint's: a `font` file's bytes compressed with Zstandard and written in Base64) is laid out from that copy, read with the model's font reader (TrueType, OpenType, WOFF), before the kernel's installed fonts: the face whose family the text names, of its weight and slant when the file embeds several (an upright face slanted for an italic text). Another named font is the kernel's installed one, else the default font. The file's checksum of an embedded file is not checked.

**What is not drawn as the file has it** is said in `messages`, one line each, for the layers chosen:

- `texts in a font this computer does not have are drawn in the default font: <n>`
- `texts whose letters cannot be made in their font are left out: <n>`
- `texts naming a variable that neither the board file nor its project file gives are drawn as written: <n>`
- `the board's project file cannot be read, so the text variables it gives are not put in`
- `fonts embedded in the board file that cannot be read are left out, and their texts drawn in the computer's fonts: <n>` (an embedded font whose data does not decode or is no font; its texts then count among those in a font this computer does not have, when it has not)

## Board solder mask artwork

With `silkscreen`, the items drawn on each side's solder mask (`F.Mask`, `B.Mask`: lines, arcs, circles, rectangles, polygons and curves, the board's and its footprints', zone fills there, and texts and text boxes, knockout ones too), which are openings in the mask, are a thin body of their own on that face, `Mask openings top` or `Mask openings bottom` ([Board layers](../topics/circuit-boards.md#board-layers)). The holes go through them as through the silkscreen. A side without such artwork has no body. The pads' own openings are not artwork and are not drawn. Their texts are laid out as the silkscreen's ([Board texts and curves](../topics/circuit-boards.md#board-texts-and-curves)). A side's artwork that cannot be built is left out like a copper layer: its `layers_left_out` key is `mask_top` or `mask_bottom`, its line `the artwork on the solder mask of the board's top could not be built, so it is left out: <reason>` (or `…bottom…`), and outlines its body misses are said as `the artwork on the solder mask of the board's top is missing <n> of its <total> outlines (drawn shapes and texts): the geometry kernel could not build them`.

## Board footprints and their 3D models

**Which footprints come in.** Each footprint that is a part of the bill of materials (not a board-only one, not left out of the list: mounting holes and logos are not) is a component named by its reference (`R1`). With `bom_excluded` the footprints left out of the bill of materials come in too ([Board stand-ins and parts left out of the BOM](../topics/circuit-boards.md#board-stand-ins-and-parts-left-out-of-the-bom)). A footprint that is only artwork, one that draws on the layers read (the outline, the outer copper, silkscreen or solder mask; its shown texts count) and has no pads, no 3D model and no courtyard (a logo drawn on the solder mask), makes no component, even when it is a part of the bill of materials, and no line says it has no body; its artwork comes in with its layer's body. The answer's `components` and `boxes` count only the components made.

**Placed** in the board's component where the footprint is: on the top at the board's top face, on the bottom turned over (180° about the x axis) at its bottom face, turned by its rotation about z. Its bodies are its 3D models' (hidden ones are not read), placed by their offsets, rotations and scales ([Board file placement conventions](../topics/circuit-boards.md#board-file-placement-conventions)).

**Reading a 3D model.** A relative path is relative to the board's folder. A STEP or IGES file is read; for a VRML file a STEP file of the same name beside it is read instead. With `model_folders` only models inside those folders are read. A model's colors in its file come with its bodies as a STEP import gives them: a body's color is its appearance and a face colored on its own has the appearance of its color (`Imported color <r> <g> <b>`), on the same faces however the model is placed, and they follow the file when the board is read again.

**A model path's variables.** A path names its folder by a variable (`${KICAD9_3DMODEL_DIR}/…`, `${KIPRJMOD}/…`, or a name of the user's own such as a third-party library's). A variable's values are tried in this order:

1. `${KIPRJMOD}`: the board's folder.
1. The environment's value when it is set and not blank: that value alone (a blank value counts as not set).
1. MitCad's folder for the name.
1. The board editor's common settings' value (`kicad_common.json`): of the newest version's settings on the computer that gives the name (the settings folders: `KICAD_CONFIG_HOME`, the Linux, Flatpak, macOS and Windows ones).
1. For a 3D library variable (`KISYS3DMOD`, `KICAD_3DMODEL_DIR`, `KICAD<n>_3DMODEL_DIR`) the folders the library is installed in on the usual systems: on Windows the installation of the version the variable names (`KICAD8_3DMODEL_DIR`: the one of 8.0), then the Linux, Flatpak and macOS folders, then every installation found in the Windows programs' folder (its subfolders named by a version, also one newer than MitCad knows), the newest first, as the board design program reads an older variable as its current library. For a third-party variable (`KICAD<n>_3RD_PARTY`, `KICAD_3RD_PARTY`) the folders the program's add-on manager installs into by default, the version the name gives first, then the newest.

Each value of 3 to 5 is tried in turn: MitCad's folder for `KICAD9_3DMODEL_DIR` points the 3D library at another folder, and a model it does not have is still found in the installed library. A value naming other variables (`${KIPRJMOD}/lib/3d`) takes theirs. Settings that are missing, cannot be read or are damaged are passed over; a name with no value at all is a variable that is not set.

The same values find the models on Insert Board, `set_board_options`, Update Link, `update_links` when a design opens, and in the link's digest, which the `links` query compares: a model found elsewhere after a setting changed shows the board as changed, and reading it again takes the model from there.

**MitCad's folders for variables** are the process's, not the document's: the bridge's `set_board_model_folders` (a JSON object of a name and its folder each), set by the application at start and when Preferences › Assembly changes them ("Circuit boards: 3D model folders for variables"). MCP's `model_insert_board` runs in the application and uses its folders (a model is still read only inside the connection's folders); `mitcad-cli` sets none, and takes the environment and the board editor's settings as the application does.

**A footprint whose model cannot be read** (no file there, a VRML file without a STEP file beside it, another kind of file, a variable that is not set, a model outside `model_folders`, a file that does not read) has a stand-in ([below](../topics/circuit-boards.md#board-stand-ins-and-parts-left-out-of-the-bom)), and a line in `messages` says why: `R1: its 3D model's file is not found, so a box of its courtyard stands for it`, `R1: its 3D model's path uses a variable that is not set on this computer, so a box of its courtyard stands for it`.

## Board stand-ins and parts left out of the BOM

Two options of a linked board, so that it shows the clearance its parts take in an enclosure. `insert_board` and `set_board_options` take them, the `board_options` query and the `components` query's `board` give them, and the link keeps them (`BoardLink`):

| Field | Default | What it does |
|---|---|---|
| `stand_ins` | true | A footprint of the bill of materials without a 3D model that can be read has a stand-in 1 mm high of its outline. false: it does not come in (no component), a line saying so: `H1: it has no 3D model, and stand-ins are off, so it does not come in`. |
| `bom_excluded` | false | The footprints left out of the bill of materials (`exclude_from_bom`, not `board_only`) come in too, with their 3D models; their component's `Bill of Materials / BOM Structure` is `Reference` (source `pcb`), so no quantity counts them. One whose model cannot be read stays out, stand-ins on or not: `C2: its 3D model's file is not found, so this part left out of the bill of materials does not come in`. Footprints only of the board (logos, fiducials) never come in. |

**The stand-in's outline.** The first of the footprint's outlines that makes a valid solid, in its own coordinates: its courtyard, its fabrication outline (`F.Fab`/`B.Fab`), its silkscreen outline, each when its curves close into loops that do not cross themselves (of them the loops inside no other that hold the footprint's origin or a pad's centre, so that a pin mark beside the outline is not one; filled shapes on the fabrication and silkscreen layers are left out), and last the rectangle of its pads' extent: each pad's shape and hole as its size and rotation make them (a 4 × 1.5 mm slot is 4 × 1.5 mm, not 4 × 4). Each candidate is extruded by the kernel before it is taken and checked where the kernel can; one that fails gives way to the next. The component has a sketch of its loops (`<name> courtyard`, `<name> fabrication outline`, `<name> silkscreen outline`, `<name> pads`) extruded 1 mm (`<name> box`); a nonrectangular outline keeps its shape. `messages` says which: `U2: it has no 3D model, so a box of its fabrication outline stands for it`, `… of its silkscreen outline …`, `… of its pads' extent …`; when none makes a solid the component has no body: `… and it has no courtyard, fabrication or silkscreen outline or pads to make a box of, so it has no body`.

**In the link.** `stand_ins` and `bom_excluded` are written in the design file and taken into the link's digest only when they differ from their defaults, so a board linked without them reads with stand-ins and without those parts, its digest the same. The 3D model files the digest covers are those the board reads with its options: an included part's model changed is a changed board, one of a part that does not come in is not. Each footprint keeps its component whatever the options: the board's design gives the parts their component and occurrence uids (which the link follows them by) in the file's order, keeps the uids of one that does not come in taken, and gives the parts left out of the BOM theirs after all parts, so that a board read again with other options keeps its parts' components (their names, joints and placements).

## Board properties for the parts list

Each footprint's component has, with the source `pcb`, the set `Board`: `Reference`, `Value`, `Footprint` (the library id), `Side` (`top`, `bottom`) and the footprint's other properties with a value (`MPN`, `Description`, …); and the set `Identity`: `Description` (the footprint's `Description` property, else its value and footprint's name) and `Part number` (its `MPN`, `Manufacturer Part Number` or `Part Number` property, when it has one), which the parts list's columns read ([Properties](../topics/properties.md)).

## Board file placement conventions

Each with a test on a board written for it ("The conventions board"):

- a pad's and a footprint text's angle is its angle on the board, the footprint's included;
- a footprint on the bottom is written turned over, and its component is turned 180° about x;
- a 3D model turns by the negatives of its rotations, x first, then y, then z, after its offset;
- the version 5 arc's angle runs clockwise as the board is seen.

## Board links, reading again and Board Options

The board's component is read only (it cannot be activated or edited) and its link keeps the options it was read with. Its digest covers the file's text, the options (`stand_ins` and `bom_excluded` only when not their defaults, [above](../topics/circuit-boards.md#board-stand-ins-and-parts-left-out-of-the-bom)), the project file beside it and the size and time of each 3D model file the board uses (as found by [the model path's variables](../topics/circuit-boards.md#board-footprints-and-their-3d-models)), so the `links` query notices a changed board, project file or model (`changed`), and `update_link` (and `update_links` when the design opens) reads it again: what changed is taken in place, the components keep their uids (joints to them stay), the board's placement and options stay, a value the user changed on a footprint's property stays (with the file's as its source value), and a property missing from the file is removed. Update Link, `update_links`, opening the design and `set_board_options` read the board with the same rules as `insert_board`, each layer built on its own.

The file is followed by the rules of linked designs: in the design's project, or the design's folder and the folders in it for a design in no project; else the board keeps what it was last read as, with a message. `set_board_options` reads the board again with other options in one undo step (`Board Options of <name>`). Edit in Place and chosen parts are refused for a board, in words: it changes in its board file and is linked whole.

## Electronics boards in .f3d designs

The `.f3d` import brings an electronics board item in as its board's extrusion, with the outline sketch as a sketch item before it.

- **The outline sketch on its plane.** That sketch has a sketch feature (unlike a sketch whose feature reference is null), which no timeline item lists; its plane input names the plane the sketch lies on (the board component's XY origin plane). The decoder keeps that feature for the sketch and reads its plane input, profile source and face input as for any sketch item, and the sketch's light bulb as for a sketch with a feature: the sketch lies on the component's origin plane.
- **The packages as their own features.** The packages the board places have features of their own in their packages' components, which no timeline item lists: the extrusion of the package's outline sketch (the sketch's feature is not on the timeline either) and, for a package with a model, a base feature holding the model's bodies (bodies without a history in the file). The design's table of item parts lists them with the board item, as it lists an item's parts in other components. The decoder (`part_entries`) looks a board's parts up by the board item and gives each package extrusion and package base feature as a part item in its package's component, named by its own item tail (the package's name); each extrusion's outline sketch comes as a sketch item right before it, on the plane its sketch feature names (`loose_sketches`, as for the board's own outline). A base feature part comes in as the file's own base feature (its stored bodies at its place in the replay). A base feature whose result number names an earlier item's operation is skipped with that reason, as is one whose state the file's history does not change.
