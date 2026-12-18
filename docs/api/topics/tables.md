# Tables

A design keeps named tables of data (screw sizes, standard dimensions) that parameter expressions look values up in with `Table.Column` and the lookup functions `XLOOKUP`, `MATCH` and `INDEX` (the design is docs/table-lookups.md):

```text
Size    = 'M5'
HeadDia = XLOOKUP(Size; Screws.Size; Screws.dk)   → 8.5 mm
```

|  | Fields | Result |
|---|---|---|
| command `set_table` | `name`, `table`: `comment`, `columns` [{`name`, `unit`}], `rows` (arrays of cells: numbers in the column's unit, texts, null) | `changed`: the parameters whose values changed; `moves`: the configuration options it moved ([Configurations and tables](../topics/configurations-and-tables.md)); creates the table or replaces it; one undo step `Edit Table <name>`, none for the same table |
| command `rename_table` | `name`, `new_name` | `{}`; the expressions, limits and configuration values that use it follow; undo step `Rename Table <name> to <new_name>` |
| command `rename_table_column` | `table`, `name`, `new_name` | `{}`; the same; undo step `Rename Column <table>.<name> to <new_name>` |
| command `delete_table` | `name` | `{}`; refused while a parameter or a configuration row uses it, naming them; undo step `Delete Table <name>` |
| query `tables` | `name` (optional: only that table) | `tables`: each with `name`, `comment`, `columns`, `rows`, `used_by` (the parameters that use it), `problems` (first cells more than one row has: lookups find the first) |

- **Names.** A table's name follows the parameter name rules (case-sensitive, not a unit, function or constant) and the tables share the parameters' namespace: a table cannot take a parameter's name, nor a parameter (added, renamed, copied) a table's. Column names use the same characters, are unique in their table and may be reserved words (`in`, `Max`): a column is only ever written after `Table.`.
- **Cells** are constants. A column's `unit` is any unit a parameter takes (`mm`, `in`, `deg`, `mm^2`), `""` for unitless, or `Text`; a number cell is in the column's unit (`5.5` in an `mm` column is 5.5 mm), a text cell a string, an empty cell `null`. A row has a cell per column; a text in a number column, a number in a `Text` column, a number that is not finite or a text over the text limit is refused with its row and column. At most 10 000 rows and 100 columns.
- **Edits re-evaluate.** `set_table` re-evaluates every parameter that uses the table, and the parameters that depend on them, in one step. When one of them would fail (a key no longer found, a column of another kind) the command is refused with that parameter and its error, and nothing changes; a column a parameter uses cannot be left out (`column Screws.dk is used by HeadDia`). The features then recompute by the usual rule: only those whose parameters changed value, so an edit that changes no used value recomputes nothing.
- **Renames** rewrite every expression and limit that uses the table or the column, keeping the rest of their text, and the configuration rows' values; values do not change.
- **Copies.** Copying parameters into another design (Paste New, inserting a design's copy) brings the tables they use: the same table there is used as it is, a different one of the same name gets a free name (`Screws_1`), and the copied expressions follow.
- **Configurations** stay separate: a row can set only the key (`Size = 'M5'`), and the lookups follow when it is applied.

The other queries:

- `parameters`: each parameter's `table_dependencies`, the columns it looks values up in (`["Screws.Size", "Screws.dk"]`).
- `evaluate`: `table_references`, the same for the expression, beside `references`.
- `formula_help`: `tables`, each table's `name` and `columns` (`name`, `unit`), for completion.
- `diff`: a `tables` section (the "Tables" lines of the text), by name: tables added, deleted, renamed (the same content under another name), and changed ones by their comment, columns (`column Pitch added`, `column dk mm -> in`) and rows (`table Screws row 3 (M5): dk 8.5 mm -> 8.7 mm`); rows are matched by their first cell when it tells them apart.

The design file keeps them as `"tables"`, left out when there are none, each `{name, comment, columns, rows}` (`comment` left out when empty); a table with a problem, a name twice or a parameter's name is refused.

Classes: all of them are the model's own.
