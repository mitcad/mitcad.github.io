# A drawing's View Label Height

`edit_drawing` takes `label_height`: the letters' height of every view's label (a section's `SECTION A-A`, a detail's `DETAIL B (2:1)`, any other view's) and of the letters its section lines and detail circles write, paper mm, 1.8 to 20; `null` takes the default, 5 mm. It is stored in the drawing's defaults as `label_height`, left out while unset, so drawings made before draw as they did. A value out of range is refused: `a view label's letters are 1.8 to 20 mm high`. The change is one undo step (`Edit Drawing1`), and the `drawing` query gives `label_height` (`null` while unset).

- A label's baseline stands `4 + label_height` mm under its view's box (9 mm at 5 mm, as before): the tops of its letters stay 4 mm under the view at any height. A label dragged (`label_move`, `label_offset`) keeps its offset, measured from there.
- A section line's two letters are as high as the label. Each stands behind its arrow by the drawing's `letter_gap` plus half of what its height differs from 5 mm, its baseline under that point by 0.35 times its height (1.75 mm at 5 mm, as before); a letter dragged (`letter_move`) keeps its offset from there. A detail circle's letter is as high too.
- The `drawing` query's `label_box` and `letter_boxes`, which a drag moves, are as high as the letters; prints and every export (PDF, SVG, DXF, DWG) draw the sheet's groups, so they show the same heights.
- The drawing's `text_height` (dimensions, notes, tables) and the title block's texts are not affected.
