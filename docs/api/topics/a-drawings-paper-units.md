# A drawing's Paper Units

`edit_drawing` takes `paper_units`: the length unit (`mm`, `cm`, `m`, `um`, `in`, `ft`, `mil` or another symbol of the length table, as a sheet's `units`) the application shows and takes its Drawing settings' paper lengths in (`text_height`, `center_reach`, `letter_gap`, `label_height`, `extension_gap`, `grid`), on every sheet of the drawing. `null` or `""` takes it away: the application then follows the shown sheet's `units`, the design's length unit when that has none. One undo step (`Edit Drawing1`), as the other Drawing settings; an unknown unit is refused (`unknown length unit “furlong”`). It is kept in the drawing's `defaults` (left out of the file while unset, so files made before read and write as they did) and answered by the `drawing` query as `paper_units` (null while unset).

It changes nothing the model does: the paper lengths stay in paper mm in the commands, the queries and the file, and the sheets' `units`, the drawn sheet, its snapping, print and every export are the same with any Paper Units.

```json
{"cmd": "edit_drawing", "drawing": "D1", "paper_units": "in"}
{"cmd": "edit_drawing", "drawing": "D1", "paper_units": null}
```
