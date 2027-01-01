# Pages of the Notebook on drawings

A page of the design's [Notebook](../topics/notebook.md), or one section of it, stands in a frame on a sheet. The sheet keeps which page it is and the frame; the words are read from the page on every draw, so the sheet follows the page, the values and the pictures it shows. It is saved with the drawing and is in the print and in the PDF, SVG, DXF and DWG files. A page can be placed on an Assembly Instructions drawing too, where it stays on its page like the user's own texts.

- **Placed** with `add_drawing_annotation`: `type` `notebook_page`, `sheet`, `at` (the frame's upper left corner) and `notebook_page`: `page` (`N1`), `section` (a heading's words; left out: the whole page) and `size` (the frame's `[width, height]`, 10 to 10000 mm a side; left out: 90 by 60). It takes `height`, `style` and `color` as a text does, and no view, picks or `text`.
- **Changed** with `edit_drawing_annotation`: `notebook_page` with what changes (`"section": null` shows the whole page; another `page` is shown whole unless its section is given too), and `move`, `at`, `height`, `style` and the colors as for a text. Each is one undo step. The words are changed on the page.
- **A section** is a heading with what is under it, down to the next heading of its level or a higher one. It keeps its heading when the page's edit words that anew. A heading that is not there, or is there twice, is refused, and marked on a sheet that already shows it.
- **Drawn** in the drawing's font at the text's height: headings larger and bold, links as their names, to-dos with boxes (a question mark while to check, ticked when done), values as they are now, and tables, code blocks, note boxes and pictures. Lines are broken at the frame's width.
- **What does not fit** the frame's height is left out from the first line that does not, and never silently: the entry has `overflows: true` and `warning`, and the sheet's `warnings` name the page. The application marks it on the sheet; print and exports have no mark.

The `drawing` query's entry has `type` `notebook_page`, `label`, `box` (the frame) and `notebook_page` with `page`, `section`, `size`, `name` and the page's `headings`. Pasted into another design a page is refused, since that design has another Notebook; a drawing copied there keeps the frame with a warning.

Through MCP the words of a page on a sheet come only while the user has approved all that it shows ([What an agent reads](../topics/notebook.md)); else the entry says `"content": "pending"`, and an export of that drawing is refused.

```json
{"cmd": "add_drawing_annotation", "drawing": "D1", "sheet": 0,
 "type": "notebook_page", "at": [20, 250],
 "notebook_page": {"page": "N1", "section": "Load test", "size": [120, 80]}}
{"cmd": "edit_drawing_annotation", "drawing": "D1", "annotation": 5,
 "notebook_page": {"section": null, "size": [120, 160]}}
```
