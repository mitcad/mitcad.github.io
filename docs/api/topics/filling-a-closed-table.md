# Filling a closed table

A closed table with parameter columns is the classic design table: a row per size, a column per parameter the row sets. Its rows are filled whole from a table of the design or from a CSV file (docs/configurations.md, "Filling a closed table", decision 12).

**Generated rows with columns.** `generate_configuration_rows` takes `columns`, other columns of the table ([Configurations and tables](../topics/configurations-and-tables.md)):

```json
{"cmd": "generate_configuration_rows", "table": "Screws", "column": "Size",
 "option": "Size", "columns": ["d", "k"]}
```

- Each column sets the parameter of its name in every row, from the first row of the table with the row's key (a column of the option's kind and dimension, or a unitless one read in the parameter's unit, as for the key). A parameter that is an option of the table takes it as the option's value; any other becomes a parameter column of the table (`parameters`), and the table becomes closed. An empty cell takes the row's value of that parameter out.
- A parameter the design lacks is made with the column's unit (`Text` for a text column, none for a unitless one), its expression the value of the row the options choose now, else of the first row; `created` lists them. A column whose name no parameter can have (`in`, `m`) is refused.
- A row of the same name is updated (listed in `updated` when a value changed), the others added. In a closed table, a row without a value of an option takes the option's current value (its constant expression).
- The parameters, the rows and the table are one undo step (`Generate Rows from Screws`); undo takes the parameters made back too.

**The rows as CSV.**

|  | Fields | Result |
|---|---|---|
| query `configuration_rows_csv` | none | `csv`: the rows as CSV, `rows`: their number |
| query `configuration_rows_csv_preview` | `csv` | what `import_configuration_rows_csv` would do; nothing changes |
| command `import_configuration_rows_csv` | `csv` | what it did, as the preview, and `moves` (the cascade's, as `generate_configuration_rows`'s; empty when nothing changed); one undo step `Import Configuration Rows`, none when the table is already as the file has it; nothing recomputed |

The file is read as a table CSV is ([Tables as CSV](../topics/tables-as-csv.md): UTF-8, RFC 4180 quoting, semicolons, units in the header's brackets, decimal commas, inferred columns, free names, at most 10 000 rows and 100 columns).

- `Name`, `Designation`, `Part Number` and `Supplier URL` (in any case, with or without spaces, `_` or `-`) fill the rows' fields; an empty cell clears a field. A row without a name is named by its key. A field twice is refused.
- The first other column is the **key option** (made with its column's unit when the design lacks it); every other column sets the parameter of its name (its free name when the file's cannot be used), as the columns of a generated row do, one row per line. A row twice in the file is refused (`the row M4 is in the file twice`); a file without a column of values too.
- A cell of a number column that is a formula (`d * 0.6`; the tables CSV reader refuses it as a cell) is kept as the row's expression of a parameter column. Any other refused cell refuses the import.
- Rows of the same name are updated, others added, and the table's rows the file does not have are kept (`kept`). The import is refused, and nothing changes, with the table's first problem afterwards (`problem`).
- **Export** writes the options' and the parameter columns' values in their parameters' units (a text without quotes, a formula as its text), then `Name`, then `Designation`, `Part Number` and `Supplier URL` when a row has one: `size [Text],d [mm],k [mm],Name [Text]`. Export and import give the same rows.

The preview and the import answer:

| Field |  |
|---|---|
| `key` | the key option |
| `columns` | in the file's order: `name` (the file's), `renamed` (the parameter's, when the file's cannot be used), `unit`, `inferred`, `role` (`key`, `option`, `parameter`, `name`, `designation`, `part_number`, `supplier_url`) |
| `rows` | the cells as the file has them (numbers in their column's unit, texts, a formula as its text, null for an empty or refused cell) |
| `refused` | cells, as a table CSV's: `line`, `column`, `text`, `reason` |
| `added`, `updated`, `kept` | row names |
| `created` | the parameters the import makes |
| `closed` | the table is closed after the import |
| `unchanged` | the table is already as the file has it |
| `problem` | the table's first problem afterwards, which refuses the import (left out when none) |
| `summary` | `3 rows from the file: added M3, M4, M5; updated M2; made the parameters size, d; kept Old; 1 cell refused` (`all up to date` when nothing changes) |

```json
{"query": "configuration_rows_csv"}
{"query": "configuration_rows_csv_preview", "csv": "size,d [mm],k [mm]\r\nM3,3,1.86\r\n"}
{"cmd": "import_configuration_rows_csv", "csv": "size,d [mm],k [mm]\r\nM3,3,1.86\r\n"}
```

**Add Option on a closed table with rows** is `set_configurations` with the option in `options` and every row's value of it (the application gives each row the parameter's current value, a parameter column keeps its rows' values): a closed table refuses an option that a row has no value of (`M3: no value for Color`).
