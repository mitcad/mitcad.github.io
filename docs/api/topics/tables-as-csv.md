# Tables as CSV

A table of the design is exported to and imported from CSV, one file per table. It is separate from the [parameters CSV](../topics/parameters-as-csv.md). The CSV is the text of the query or the command: the application reads and writes the file.

|  | Fields | Result |
|---|---|---|
| query `table_csv` | `name` | `csv`: the table as CSV, `rows`: its number of rows |
| query `table_csv_preview` | `name`, `csv` | what `import_table_csv` would do; nothing changes |
| command `import_table_csv` | `name`, `csv` | what it did, as the preview, and `moves`: the configuration options it moved, as `set_table`'s ([Configurations and tables](../topics/configurations-and-tables.md), empty when the table is already as the file has it); one undo step `Import Table <name>`, none when the table is already as the file has it |

The file is UTF-8 (a byte order mark is skipped) with RFC 4180 quoting and CRLF, read and written as the parameters CSV is; a header with semicolons and no comma is read with `;` between fields.

- **The header** has a field per column: its name with its unit in brackets, `Size [Text],d [mm],dk [mm],Pitch [mm]`, `[]` for unitless, any unit a parameter takes (`mm`, `in`, `deg`, `mm^2`). A unit that is not one refuses the file.
- **Cells.** A cell of a number column is read as a constant expression in the column's unit: `5,5` (a decimal comma) is 5.5, a plain `5` in an `mm` column is 5 mm, `0.25 in` there is kept as 6.35. A cell that is not a number of the column's kind (`abc`, `5 deg` in an `mm` column, a parameter's name: cells are constants) is refused with the reason. A `Text` column takes its cells as they are, numbers too (`8`). White space around a cell is dropped; an empty cell is empty (null). Rows of empty cells at the end of the file are left out; one in the middle stays.
- **Inferred columns.** A header without brackets is a `Text` column when any of its cells is not a number; else a column of the unit of its first cell with a unit, in the design's default units (`10 mm` makes an `mm` column, and a plain `12` in it is 12 mm), and a unitless one when no cell has a unit.
- **Names.** A column name the model cannot use gets a free one, as the parameters CSV renames: other characters as `_` (`Head diameter` as `Head_diameter`), `c_` before one that does not start with a letter (`2nd` as `c_2nd`), `column_<n>` for an empty one, and `_1`, `_2`, ... for a name already taken (a second `d` as `d_1`). Reserved words (`in`, `Max`) name columns as they are. A column without a name and without cells (a separator too many) is left out.
- **Sizes**: at most 10 000 rows and 100 columns, a text cell at most `MAX_TEXT_BYTES`; a larger file is refused.
- **Export** writes every unit in brackets (`[Text]` too) and numbers with decimal points, the shortest decimal that gives the value back (`5.5`, `1e-12`), so export and import give the same table.

An import creates the table `name` or replaces it whole; a table it replaces keeps its comment. It goes through the same atomic check as a table edit: the parameters that name the table, and their dependents, are evaluated again with the new one in one step, and features recompute only when a value changed. It is refused, and nothing changes, while a cell of the file is refused, while a parameter would fail with the new table (a key no longer found, a column gone or of another kind), and for a name no table can have (a parameter's, a reserved one).

The preview and the import answer:

| Field |  |
|---|---|
| `name` | the table's |
| `created` | the import makes the table (else it replaces the one of its name) |
| `unchanged` | the table is already as the file has it |
| `columns` | in the file's order: `name` (the file's), `renamed` (the table's, when the file's cannot be used; left out otherwise), `unit` (`mm`, `""`, `Text`), `inferred` (the header had no unit) |
| `rows` | the cells as the table keeps them: numbers in their column's unit, texts, null for an empty or refused cell |
| `refused` | cells: `line` (the header is line 1), `column` (the table's name; empty for a cell beyond the last column), `text`, `reason` |
| `changed` | parameters whose values change: `name`, `from`, `to` (`8.5 mm`, a text as it is) |
| `failing` | parameters that would fail: `name`, `error` |
| `summary` | `new table Screws: 5 columns, 3 rows, 1 renamed, 2 inferred, 1 cell refused, 2 parameters change, 1 parameter fails` (the nought counts after the rows left out); `Screws replaced: …`, `Screws unchanged: …` |
| `moves` | the import only: the configuration options it moved (`option`, `from`, `to`, `from_expression`, `to_expression`, `rule`, `text`), as `set_table`'s; the preview does not move anything and has no `moves` |

```json
{"query": "table_csv", "name": "Screws"}
{"query": "table_csv_preview", "name": "Screws", "csv": "Size [Text];d [mm]\r\nM5;5\r\n"}
{"cmd": "import_table_csv", "name": "Screws", "csv": "Size [Text],d [mm]\r\nM5,5\r\n"}
```
