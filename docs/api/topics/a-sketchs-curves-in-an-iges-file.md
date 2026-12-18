# A sketch's curves in an IGES file

1. A sketch on the plane that cuts the body (`sketch.create`; an offset or tilted construction plane where no origin plane cuts it).
1. The section of the whole body: `sketch.project` with `body` and `section` (no `source`; linked by default in the application), the application's Create › Project / Intersect › Intersect with the body picked in the Browser. Every curve where the plane cuts the body's faces goes into the sketch, outlines and the contours of holes alike, without picking edge by edge.
1. `export_sketch` to a `.dxf` file (as before), or to an `.igs` or `.iges` file:

```json
{"cmd": "export_sketch", "sketch": "Sketch2", "path": "slice.igs", "units": "mm"}
```

An IGES file of a sketch holds:

- the curves the DXF export writes (`export_sketch`): every curve of the sketch once, in its solved geometry, the lines of the sketch's axes left out, construction curves and center lines only with `construction`, texts and QR codes as their outlines. The selection is one function for both files, so the two files of one sketch have the same curves;
- each curve as one free curve (an edge without faces) of one body named after the sketch: wire geometry, as a Reference Geometry of curves is written. Nothing of the body the section came from is written, neither its faces nor its solid;
- in sketch coordinates: the sketch plane's x and y with z = 0, the sketch's origin at the file's origin, as the DXF has them;
- in `units`: `mm`, `cm`, `m`, `in` or `ft` (another unit is refused in words: `IGES files are written in mm, cm, m, in or ft`); left out, the design's unit when it is one of those, else millimetres;
- no points: `points` is ignored and the result says `"points": false`.

The result is `{"path", "format": "iges", "curves": <count>, "units", "construction", "points": false}`. Another file type is refused with `<path>: sketches are exported to .iges or .dxf files`. A sketch without curves is refused with `<sketch> has no curves to export`. The export changes nothing (no undo step); the source body and the sketch stay as they are, and a linked section follows edits made before the export.

File › Export offers it with IGES and a design that has sketches: Source Bodies (the default) or Sketch, the sketch, and the file's Unit (app/COMMANDS.md). `mitcad-cli export-sketch <design> <sketch> <out.igs>` and the MCP server's export with `format` `iges` and `sketch` write it too.
