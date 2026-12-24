# The revision table's place

A template's `revision_table` has a `place`:

- `above_block`, the default, left out of the file: on the title block's top edge, its header at the bottom, the latest revision on top.
- `frame_top_right`: in the frame's upper right corner, its right edge on the frame's right edge and its top on the frame's top, its header on top and the revisions below it in order, the latest at the bottom.

Its `rows`, `columns` and width are the same in either place: while the description has no width the table is as wide as the title block (or as its columns, when they need more), with one as wide as its columns. `show_title_block: false` leaves the table out in either place.

```json
{"cmd": "edit_drawing_title_block", "drawing": "D1", "title_block": {"width": 406.4, "height": 266.7},
 "revision_table": {"rows": 4, "place": "frame_top_right"}}
```

**What fits**. The block fits in the frame without the table's room. The table's whole box (all its rows and its header, 5 mm each) fits in the frame and overlaps nothing the title block draws: its outline, its lines, its fields' cells, its images and the projection symbol (more than 0.05 mm into it). What is drawn counts, not the block's whole box, so that a block as high as the frame with its cells along the bottom takes a table in the corner, while a block whose top edge or a cell would run through the table is refused.

**The free area.** Views placed without `at`, a new view's scale and the hole table of an export keep clear of the table's whole box from the start: they go in the band across the frame between the title block and the table's bottom; with a block that reaches up beside or behind the table, in the highest band its lines and cells leave under it. A drawing table docked to the frame's top there, its upper right corner for example, sits flush under the revision table ([Tables docked to the frame and the title block](../topics/tables-docked-to-the-frame-and-the-title-block.md)).

**Refusals.** Their lengths are rounded to 0.1 mm, and a sentence says what would fit: the highest title block with the table as it is and, when at least one row fits, the most rows with the block as it is. For example *template company: its title block and revision table (406.4 × 291.7 mm) do not fit in its frame (406.4 × 266.7 mm) on a 431.8 × 279.4 mm sheet. Make the title block at most 241.7 mm high.*, or *template company: its revision table (406.4 × 25 mm) in the frame's upper right corner overlaps its title block (406.4 × 250 mm). Make the title block at most 241.7 mm high, or show at most 2 revision rows.* A block wider than the frame gets no such sentence, as neither helps it. Each size is written with × and nonbreaking spaces (U+00A0), which keep it and its unit on one line.

Import Template… finds a table above the block only.

The application: app/COMMANDS.md.
