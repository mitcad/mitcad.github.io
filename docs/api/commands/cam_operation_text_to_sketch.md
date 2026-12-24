# `cam_operation_text_to_sketch`

Edit as Sketch of a V-Carve's typed text: makes the operation's typed text a sketch of its own in the design's root, on the work plane at the text's height (a text along an edge or curve along a fixed construction copy of it), and replaces the typed text by that sketch's whole text, so the V-Carve carves the same and follows edits of the sketch. One undo step.

A command of [CAM: V-Carve's whole sketches, typed text and letters](../topics/cam-v-carves-whole-sketches-typed-text-and-letters.md). Run as `{"cmd": "cam_operation_text_to_sketch", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `operation` | integer |  |  | yes | The V-Carve operation's id; it must have a typed text |

## Example

```json
{
  "cmd": "cam_operation_text_to_sketch",
  "operation": 4
}
```

## Result

sketch, text.

## Refusals and errors

- Refused in words when its closed curves cross ("Curves of a sketch of the operation cross each other, so its areas are not known: repair the crossing or pick its profiles one by one.") or it has no closed area ("A sketch of the operation has no closed areas.").
- Refused in words: "The font file of the typed text cannot be read: choose another font or font file." and "The letters of the typed text are not stored with the design in its font file: choose the font file again." Through MCP a path is refused, as for a sketch text.
- Answers `{"sketch": "F7", "text": "t1"}`; refused when the operation has no typed text ("The operation has no typed text to edit as a sketch.").

## In the reference

Two inputs of an operation, the V-Carve's letters and a command:

- `{"kind": "sketch", "sketch": "F5"}`: every closed area of a sketch in one pick, its outline set (the regions at an even nesting depth, holes and islands even-odd, as the profiles query's outline set has them), as the sketch is at each evaluation, so that curves and texts drawn, edited or deleted later carry over. Any 2D operation takes it, not the 3-axis ones. Refused in words when its closed curves cross ("Curves of a sketch of the operation cross each other, so its areas are not known: repair the crossing or pick its profiles one by one.") or it has no closed area ("A sketch of the operation has no closed areas.").
- `{"kind": "text", "text": {"words", "font", "font_file", "height", "angle", "align", "valign", "bold", "italic"}, "at": <reference>}`: a text typed in a V-Carve, kept with the operation (only a V-Carve takes it: "Only a V-Carve carves a typed text: pick a sketch text for this operation."; `words` not blank: "The typed text has no words."). It is laid out as a sketch text (the design's fonts): `height` its em (mm, a number or an expression), `angle` its turn from the work X (degrees), `align` `left` (default), `center` or `right`, `valign` `baseline` (default), `bottom`, `middle` or `top`. `at` is a point (a vertex, a sketch point, `{"point": [x, y, z]}`): the anchor; a planar face level with the work plane: the middle of its outlines; or one straight or round edge or sketch curve level with the work plane: the text runs along it, read left to right (along a line from its left end; over the top of an arc or a circle from its other end, so that it stands upright; under the bottom as drawn), `align` along it, `valign` the height on it, `angle` not used. Its ink (the regions inside an odd number of its glyph contours) is carved.
- The typed text's font is `font`, an installed family (left out: the bundled default font; one that is not installed is kept and drawn in the default font), or `font_file`, a font file. A command gives the file's path (`.ttf`, `.otf`, `.ttc`, `.woff`, `.woff2`); the design keeps `font` (the file's family), `font_file` as `{"path", "licence"}` and the outlines of the letters, which `cam_operations` leaves out. An edit that gives the same file, by its path or as `cam_operations` answers it, with the same words and style keeps the letters without reading the file; new words or another style need the file's path and read it. A path that came with a design file is never read. Refused in words: "The font file of the typed text cannot be read: choose another font or font file." and "The letters of the typed text are not stored with the design in its font file: choose the font file again." Through MCP a path is refused, as for a sketch text.
- Letters: the regions of a whole sketch text (`r{t<n>}`) and of a typed text are carved in the text's order (left to right for a left-to-right script), and where a letter's stroke is narrower than the V-bit's flat tip the note names the letter and the text's height ("Strokes of the letter “a” of the text 10 mm high are narrower than the V-bit's flat tip: they are not cut there. Use a V-bit with a smaller tip or a larger text."); other areas keep the general note. The way into a corner or a sharp tip, which no flat tip reaches, is no narrow stroke.
- `cam_operation_text_to_sketch` (Edit as Sketch, the field `operation`): the operation's typed text made a sketch of its own in the design's root, on the work plane at the text's height (the sketch's x and y the work's), a text along an edge or curve along a fixed construction copy of it; the input becomes that sketch's whole text (`r{t<n>}`), so the V-Carve carves the same and follows edits of the sketch. One undo step (`Edit V-Carve 1 Text as Sketch`). Answers `{"sketch": "F7", "text": "t1"}`; refused when the operation has no typed text ("The operation has no typed text to edit as a sketch.").
- A DXF layer is not offered as a pick: Insert DXF keeps no layer on the sketch's curves. A layer goes into a sketch of its own (Insert DXF's one sketch per layer, `sketch.import_dxf_layers`), which is then picked whole.

```json
{"cmd": "cam_operation_add", "setup": 1, "operation": {"kind": {"type": "v_carve"}, "tool": 3, "inputs": [{"kind": "sketch", "sketch": "F5"}, {"kind": "text", "text": {"words": "MitCad", "height": 10, "align": "center"}, "at": {"body": "F2.b0", "face": "F2:end(r{c1})"}}], "depths": {"top": 0}}}
```

```json
{"cmd": "cam_operation_text_to_sketch", "operation": 4}
```
