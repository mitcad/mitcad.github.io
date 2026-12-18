# A drawing table's column widths, alignment, order and headers

A hole table's, a parts list's and a bend table's settings (`table` of `add_drawing_annotation` and `edit_drawing_annotation`) take each column's own formatting and the rows' least height, kept in the annotation's `table` and saved with the drawing:

```json
{"cmd": "edit_drawing_annotation", "drawing": "D1", "annotation": 7,
 "table": {"column_formats": {
             "item": {"align": "center"},
             "quantity": {"align": "right", "header": "QTD"},
             "description": {"width": 60, "header": "DESCRIÇÃO"}},
           "row_height": 8}}
```

- **`column_formats`**: by the column's key (`item`, `size`, `order`, a property's `Key` or `Set/Key`), so that the formatting follows the column when `columns` shows it in another order, when it is hidden and shown again, when the rows change or sort, and when its header is renamed; sorting stays by the key. Each takes `width` (mm on the sheet, `null`: Auto, as wide as its widest text), `align` (`left`, the default, `center`, `right`: the header and the cells) and `header` (the text shown, its case and accents as typed, trimmed; `null` or an empty text: the column's own). What is given changes; `null` for a column sets all of its formatting back. A column's formatting that is all default is left out; a hole table and a bend table refuse a key that is not one of their columns (`a column's formatting names a column the table cannot show`).
- **`row_height`**: the least height of the body rows, mm on the sheet (`null`: Auto, one line's 5 mm at the default text height). A row whose texts wrap to more lines is taller; the header row stays as high as its lines.
- **Fit.** A column with a width wraps its header's and cells' texts between words, an unbroken word (a long part number) between its letters, and its row grows to show every line; a text that fits stays as it is. A width narrower than the cell's padding and one wide letter at the table's text height (3 mm and a `W`, scaled by the text height over 3.5 mm) or a row height lower than one line (`min_row_height`, 5 mm scaled) is refused when it is typed, in words (`a column is too narrow for its text and padding: it takes 6.29 mm at least`); a text height set larger later widens such a column on the sheet without changing what is kept. Widths and the row height are sheet lengths: Text Height (mm) does not scale them. Not lengths (zero, negative, over 1500 mm), and a header of spaces only, are refused by the table's check.
- **Default formatting** draws the table exactly as before: columns as wide as their texts, rows of 5 mm (scaled), every text at the left.
- **The `drawing` query** gives each table's entry `grid` (`x`: its columns' borders from left to right, `top`, `bottom`, sheet mm), what a drag of a column's border takes, and `available` lists each column's shown `header` with its own `default_header`.

The sheet, the print and the PDF, SVG, DXF and DWG exports write the same laid-out group (the texts' `anchor` is `start`, `middle` or `end`).
