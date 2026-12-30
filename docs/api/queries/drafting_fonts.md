# `drafting_fonts`

Lists the shape fonts a drawing's text styles and line types name, where each comes from (found, the user's font map, an alternative, the default font, or missing) and every substitution among them with its count.

A query of [2D drafting › Shape fonts and their substitution › `drafting_fonts`](../topics/2d-drafting.md#drafting_fonts). Asked as `{"query": "drafting_fonts", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "query": "drafting_fonts"
}
```

## In the reference

```json
{"query": "drafting_fonts", "drawing": "D1"}
```

- Each shape font the drawing's text styles name (fonts and big fonts) and each shape file of its style table, once per file and role, in `fonts`: `font` (as the first style naming it gives it), `file_name` (its file name in lower case), `role` (`text`, `big` or `shapes`), `by` (`found`, `map`, `table`, `default` or `missing`), `used` (the file drawn with, `MitCad Lines` for MitCad's own; null when missing), `file` (the file read; null for MitCad's own), `kind` (`shapes`, `unicode` or `big`), `substituted` (anything but `found`), `unreadable` (why a file of its name in the folders could not be read, when one could not) and `styles` (the text styles naming it).
- `substitutions`: the entries substituted; `substituted` their count, `missing` how many of them are missing; `folders`, `default` (`simplex.shx`), `builtin` (`MitCad Lines`), `codepage` (`$DWGCODEPAGE`) and `encoding` (`shift_jis`, `gbk`, `big5` or `euc_kr` for an Asian code page, which a big font's codes are read in; null otherwise).

A multiline text's `\f` naming a shape font draws its run in that font. Setting up the library (`drafting_font_setup`) changes the tiles' style key, so open views draw again with the new fonts. Picking and extents still box a text in the sheets' font.
