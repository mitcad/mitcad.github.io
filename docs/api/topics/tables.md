# Tables

A design keeps named tables of data (screw sizes, standard dimensions) that parameter expressions look values up in with `Table.Column` and the lookup functions `XLOOKUP`, `MATCH` and `INDEX` (the design is docs/table-lookups.md):

```text
Size    = 'M5'
HeadDia = XLOOKUP(Size; Screws.Size; Screws.dk)   → 8.5 mm
```

| Command | Fields | Result |
|---|---|---|
| `set_table` | `name`, `table`: `comment`, `columns` [{`name`, `unit`}], `rows` (arrays of cells: numbers in the column's unit, texts, null) | `changed`: the parameters whose values changed; `moves`: the configuration options it moved ([Configurations and tables](../topics/configurations-options-rows-and-rules.md#configurations-and-tables)); creates the table or replaces it; one undo step `Edit Table <name>`, none for the same table |
| `rename_table` | `name`, `new_name` | `{}`; the expressions, limits, configuration values and rules that use it follow; undo step `Rename Table <name> to <new_name>` |
| `rename_table_column` | `table`, `name`, `new_name` | `{}`; the same; undo step `Rename Column <table>.<name> to <new_name>` |
| `delete_table` | `name` | `{}`; refused while something uses it, naming each (`table Made is used by the rule Made sizes`): a parameter (its expression, a limit, or a column as its allowed values), a table pattern, a configuration row, or a rule (`in_table`, or a list of its column); undo step `Delete Table <name>` |

| Query | Fields | Result |
|---|---|---|
| `tables` | `name` (optional: only that table) | `tables`: each with `name`, `comment`, `columns`, `rows`, `used_by` (the parameters that use it, also by a column as their allowed values), `problems` (first cells more than one row has: lookups find the first) |

- **Names.** A table's name follows the parameter name rules (case-sensitive, not a unit, function or constant) and the tables share the parameters' namespace: a table cannot take a parameter's name, nor a parameter (added, renamed, copied) a table's. Column names use the same characters, are unique in their table and may be reserved words (`in`, `Max`): a column is only ever written after `Table.`.
- **Cells** are constants. A column's `unit` is any unit a parameter takes (`mm`, `in`, `deg`, `mm^2`), `""` for unitless, or `Text`; a number cell is in the column's unit (`5.5` in an `mm` column is 5.5 mm), a text cell a string, an empty cell `null`. A row has a cell per column; a text in a number column, a number in a `Text` column, a number that is not finite or a text over the text limit is refused with its row and column. At most 10 000 rows and 100 columns.
- **Edits re-evaluate.** `set_table` re-evaluates every parameter that uses the table, and the parameters that depend on them, in one step. When one of them would fail (a key the table does not have, a column of another kind) the command is refused with that parameter and its error, and nothing changes; a column a parameter uses cannot be left out (`column Screws.dk is used by HeadDia`). The features then recompute by the usual rule: only those whose parameters changed value, so an edit that changes no used value recomputes nothing. An edit that takes an option's value out of its column moves the option ([Configurations and tables](../topics/configurations-options-rows-and-rules.md#configurations-and-tables)).
- **Renames** rewrite every expression and limit that uses the table or the column, keeping the rest of their text, and the configuration rows' values and the rules' actions; values do not change.
- **Copies.** Copying parameters into another design (Paste New, inserting a design's copy) brings the tables they use: the same table there is used as it is, a different one of the same name gets a free name (`Screws_1`), and the copied expressions follow.
- **Configurations** stay separate otherwise: a row can set only the key (`Size = 'M5'`), and the lookups follow when it is applied.

The other queries:

- `parameters`: each parameter's `table_dependencies`, the columns it looks values up in (`["Screws.Size", "Screws.dk"]`).
- `evaluate`: `table_references`, the same for the expression, beside `references`.
- `formula_help`: `tables`, each table's `name` and `columns` (`name`, `unit`), for completion.
- `diff`: a `tables` section (the "Tables" lines of the text), by name: tables added, deleted, renamed (the same content under another name), and changed ones by their comment, columns (`column Pitch added`, `column dk mm -> in`) and rows (`table Screws row 3 (M5): dk 8.5 mm -> 8.7 mm`); rows are matched by their first cell when it tells them apart.

The design file keeps them as `"tables"`, left out when there are none, each `{name, comment, columns, rows}` (`comment` left out when empty); a table with a problem, a name twice or a parameter's name is refused.

Classes: all of them are the model's own.

## Tables as CSV

A table of the design is exported to and imported from CSV, one file per table. It is separate from the [parameters CSV](../topics/parameter-commands-and-queries.md#parameters-as-csv). The CSV is the text of the query or the command: the application reads and writes the file.

| Query | Fields | Result |
|---|---|---|
| `table_csv` | `name` | `csv`: the table as CSV, `rows`: its number of rows |
| `table_csv_preview` | `name`, `csv` | what `import_table_csv` would do (the answer below, without `moves`); nothing changes |

| Command | Fields | Result |
|---|---|---|
| `import_table_csv` | `name`, `csv` | what it did, as the preview, and `moves`: the configuration options it moved, as `set_table`'s ([Configurations and tables](../topics/configurations-options-rows-and-rules.md#configurations-and-tables); empty when the table is already as the file has it); creates the table `name` or replaces it whole (a table it replaces keeps its comment); one undo step `Import Table <name>`, none when the table is already as the file has it |

```json
{"query": "table_csv", "name": "Screws"}
{"query": "table_csv_preview", "name": "Screws", "csv": "Size [Text];d [mm]\r\nM5;5\r\n"}
{"cmd": "import_table_csv", "name": "Screws", "csv": "Size [Text],d [mm]\r\nM5,5\r\n"}
```

The file is UTF-8 (a byte order mark is skipped) with RFC 4180 quoting and CRLF, read and written as the parameters CSV is; a header with semicolons and no comma is read with `;` between fields.

- **The header** has a field per column: its name with its unit in brackets, `Size [Text],d [mm],dk [mm],Pitch [mm]`, `[]` for unitless, any unit a parameter takes (`mm`, `in`, `deg`, `mm^2`). A unit that is not one refuses the file.
- **Cells.** A cell of a number column is read as a constant expression in the column's unit: `5,5` (a decimal comma) is 5.5, a plain `5` in an `mm` column is 5 mm, `0.25 in` there is kept as 6.35. A cell that is not a number of the column's kind (`abc`, `5 deg` in an `mm` column, a parameter's name: cells are constants) is refused with the reason. A `Text` column takes its cells as they are, numbers too (`8`). White space around a cell is dropped; an empty cell is empty (null). Rows of empty cells at the end of the file are left out; one in the middle stays.
- **Inferred columns.** A header without brackets is a `Text` column when any of its cells is not a number; else a column of the unit of its first cell with a unit, in the design's default units (`10 mm` makes an `mm` column, and a plain `12` in it is 12 mm), and a unitless one when no cell has a unit.
- **Names.** A column name the model cannot use gets a free one, as the parameters CSV renames: other characters as `_` (`Head diameter` as `Head_diameter`), `c_` before one that does not start with a letter (`2nd` as `c_2nd`), `column_<n>` for an empty one, and `_1`, `_2`, ... for a name already taken (a second `d` as `d_1`). Reserved words (`in`, `Max`) name columns as they are. A column without a name and without cells (a separator too many) is left out.
- **Sizes**: at most 10 000 rows and 100 columns, a text cell at most `MAX_TEXT_BYTES`; a larger file is refused.
- **Export** writes every unit in brackets (`[Text]` too) and numbers with decimal points, the shortest decimal that gives the value back (`5.5`, `1e-12`), so export and import give the same table.

An import goes through the same atomic check as a table edit: the parameters that name the table, and their dependents, are evaluated again with the new one in one step, and features recompute only when a value changed. It is refused, and nothing changes, while a cell of the file is refused, while a parameter would fail with the new table (a key the table does not have, a column gone or of another kind), and for a name no table can have (a parameter's, a reserved one).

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
