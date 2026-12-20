# A long table split into blocks side by side

A hole table's, a parts list's and a bend table's settings (`table` of `add_drawing_annotation` and `edit_drawing_annotation`, beside `header_row` and `header_style`) take how a long table is split into **blocks** drawn side by side, kept in the annotation's `table`, saved with the drawing and given back in the `drawing` query's entry (`table`):

```json
{"cmd": "edit_drawing_annotation", "drawing": "D1", "annotation": 7,
 "table": {"split_rows": 50, "repeat_header": true, "split_side": "left",
           "split_gap": 0}}
```

- **`split_rows`**: after this many body rows the table continues in a new block; a whole number, 1 or more. Left out (or set to `null`): not split, one block. A table whose body rows fit in one block is drawn as one that is not split.
- **`repeat_header`**: whether every block has the header row: `true` by default (left out when saved); `false`: only the first block has it.
- **`split_side`**: `left` (the default, left out when saved: a table docked at the sheet's right side) or `right`: the side each next block goes, from the block before it.
- **`split_gap`**: the gap between the blocks, mm on the paper, from 0 to 1500; 0 by default (left out when saved; `null` sets it back): the blocks share their border line.
- **Drawn.** The grid is worked out once over all the rows, so every block has the same column widths (a column's Auto width fits its widest cell in any block) and each row keeps its height. The body rows are cut into blocks of `split_rows`, the last one holding what is left; each block is a grid of its own with its header row when `repeat_header` is on (the first block always). The first block stays at `place`; each next one goes beside the one before it to `split_side`, `split_gap` apart. With `header_row` `top` every block hangs from the first block's top; with `bottom` every block stands on its bottom line, its rows growing upward. The title is drawn once, over the first block. The item numbers, the sort, the balloons and the Build tab's bill of materials do not change: blocks only lay out the same rows. The sheet, File › Export Drawing's PDF, SVG and DXF draw the same group.
- **Entry.** The `drawing` query's `grid` stays the first block's (`x`, `top`, `bottom`); a table drawn in more than one block also gives `grid.blocks`, each block's `x`, `top` and `bottom`, the first block's first, so that the sheet can drag a column's border in any block (the width is the column's in every block). An edit of `header_row` keeps the first block's lower left corner.
- **Checked.** `split_rows` of 0 and a gap that is negative, over 1500 mm or not a number are refused in words. Without the keys the table is drawn exactly as before, and a design saved without them reads and writes the same.

The application: app/COMMANDS.md.
