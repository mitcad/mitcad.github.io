# `drafting_plot_style_table`

Makes, edits or takes out a plot style table of a drawing, in one undo step: remove, then create, then edit of table (the one made when left out; MitCad's own monochrome.ctb or grayscale.ctb edited as the drawing's copy). A color-dependent table has a style for each of the 255 colors, none added, renamed or deleted; a named one has Normal first. What is wrong is refused in words and nothing changes.

A command of [2D drafting › Plotting › `drafting_plot_style_table`](../topics/2d-drafting.md#drafting_plot_style_table). Run as `{"cmd": "drafting_plot_style_table", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `create` | object |  |  | no | A new table: a color-dependent one's colors or a named one's Normal, each keeping the object's own |
| `edit` | object |  |  | no | What changes, in this order: its description, named styles deleted, renamed and added, then each style's properties |
| `path` | string |  |  | no | A .ctb or .stb file to load (refused by MCP) |
| `remove` | string |  |  | no | A table of the drawing's own taken out, by file name |
| `save` | string |  |  | no | A .ctb or .stb file the table is written to (refused by MCP) |
| `sheet` | integer |  |  | no | A sheet (from 0) that plots with the table made (or loaded), in the same undo step; the result then has sheet, settings and warnings as drafting_page_setup's |
| `table` | string |  |  | no | The table edited, by file name |

- MCP refuses path (a table file read) and save (a table file written): files are the user's.

## Example

```json
{
  "cmd": "drafting_plot_style_table",
  "create": {
    "kind": "named",
    "name": "Office"
  },
  "drawing": "D1",
  "edit": {
    "add": [
      "Thick"
    ],
    "styles": [
      {
        "color": "#000000",
        "lineweight": 0.7,
        "style": "Thick"
      }
    ]
  }
}
```

```json
{
  "cmd": "drafting_plot_style_table",
  "drawing": "D1",
  "edit": {
    "styles": [
      {
        "lineweight": 0.5,
        "screening": 50,
        "style": 1
      }
    ]
  },
  "table": "monochrome.ctb"
}
```

## Result

drawing, loaded, removed, created, edited (the table with every style's properties), tables.

## Refusals and errors

- `path`: a `.ctb` or `.stb` file, compressed as written by other programs or as plain text, loaded into the drawing (a table of its file name is replaced); refused in words for a file that cannot be read as one.
- What is wrong is refused in words and nothing changes.

## In the reference

```json
{"cmd": "drafting_plot_style_table", "drawing": "D1", "path": "/plot styles/pens.ctb"}
```

- `path`: a `.ctb` or `.stb` file, compressed as written by other programs or as plain text, loaded into the drawing (a table of its file name is replaced); refused in words for a file that cannot be read as one. `remove`: a table of the drawing's own taken out, by file name. One undo step. Answer: `drawing`, `loaded` (`name`, `kind`: `color` or `named`, `description`, `styles`, `builtin`), `removed`, `tables` (as `drafting_plot_setup`).
