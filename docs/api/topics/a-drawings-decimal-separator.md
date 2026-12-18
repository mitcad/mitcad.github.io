# A drawing's Decimal Separator

`edit_drawing` takes `decimal_separator`, `point` or `comma` (Drawing settings › Decimal Separator): the numbers the drawing writes, with a decimal point (`12.5`) or a decimal comma (`12,5`). It is one of the drawing's defaults, saved with the drawing as `"decimal_separator": "comma"` and left out at `point`, so a drawing saved before reads with a point; one undo step (`Edit <drawing>`). Another value is refused. The `drawing` query answers it as `decimal_separator` (`point` when the drawing has none).

```json
{"cmd": "edit_drawing", "drawing": "D1", "decimal_separator": "comma"}
```

With `comma`, every number the drawing writes itself takes a comma, on the sheet (`drawing` query: the groups' texts, the annotations' `label`, the `title_fields`), in print and in `export_drawing` (PDF, SVG, DXF, DWG):

- dimension values and their tolerances (symmetric, deviations, limits, a fit's deviations), angles, a feature control frame's zone, the model's annotations a view brings in, the sketch dimensions a view retrieves, hole callouts (`value_text`);
- the cells MitCad works out in its tables: a parts list's number properties (a mass, an area, a volume) and its material values, a hole table's sizes and positions, a bend table's angles and radii; a table sorted by such a column orders `2,5` before `12,5` (`compare_cells`);
- a detail view's default label's scale, a Flat Pattern's bend notes;
- an edge break symbol's limits (`±0,05`, `+0,3` over `-0,1`) and a weld symbol's sizes, lengths and gaps (`a4,5`, `s8,5`, `2×12,5 (37,5)`, by AWS A2.4 `10 (8,5)`); a weld's tail text stays as typed;
- the values filled into notes, texts in views and on the sheet, and title block fields: `{param:Name}` numbers, a mass worked out or stored as a number, `{scale}`, a property whose value is a number.

Text a person typed keeps its points: a note's or a dimension's own words (`before`, `after`, `replace`, `prefix`), a text parameter, a property stored as text, a title block field's own words, revision rows. The model's own annotations and measurements, the parameters, CSV exports and number input do not change.
