# Configurations and tables

The design's tables ([Tables](../topics/tables.md)) meet its configurations in three places (the design note is docs/configurations.md, "Tables and configurations"). Otherwise they stay separate: a row sets a key, and lookups (`XLOOKUP(Size; Screws.Size; Screws.dk)`) do the rest.

**Option values from a column.** A parameter's `values` limit ([Allowed values](../topics/configurations-options-rows-and-rules.md#allowed-values)) can be a table column instead of a list: `"values": "Screws.Size"` in `add_parameter`, `set_parameter`, the `parameters` query and the design file (which also reads the list of that one entry, `["Screws.Size"]`; a column is a whole list, never mixed with listed values).

- The domain is the column's distinct non-empty cells, in the table's order (`values_value`, `values_text` and the `configure` query's `domain` list them). A text option takes a text column; a number option a number column of its dimension (an `in` column gives `0.25 in`, the cell kept exact) or a unitless one, whose numbers are in the option's unit (`16` in an option in mm is `16 mm`). Another kind is a problem (`Screws.Size is a text column, and option Length is a number`).
- **A table edit** (`set_table`, a CSV import) that takes an option's value out of its column moves the option before the parameters are evaluated with the new table: to the nearest value for a number (the lower of two as near), else to the default row's value when the column still has it, else to the column's first value. A driven option is not moved: the edit is refused when its value would fail, as for any parameter. The edit and the moves are one undo step.
- A column as allowed values makes its parameter a user of the table (`used_by` of the `tables` query): a table or column rename rewrites the reference, and deleting the table is refused while an option's values or a rule (`in_table`, a list of its column) uses it (`table Made is used by the rule Made sizes`).

**Combinations in a table.** The rule action `in_table` requires the values of some options to be a row of a table:

```json
{"name": "Made sizes",
 "then": [{"in_table": "Made", "columns": {"Color": "Color", "Length": "Length"}}]}
```

- `columns` maps options (keys) to columns of the table (values); each option's column is of its kind, as above. An action with `in_table` has no other kind of action.
- For the choosers and the cascade, each mapped option is narrowed to its column's cells in the rows that match the mapped options before it in option order (the first is narrowed by none): with `Color = 'Black'`, `Length` may be only the lengths of the Black rows. A row with an empty cell in a mapped column takes part in nothing.
- The final check is exact: the combination of every mapped option must be a row. A change that leaves it none is refused with the rule's name (`the rule Made sizes: Color Black and Length 1200 mm is no row of Made`), as a `forbid` is.
- Renaming an option renames its key; renaming the table or a column rewrites the action. `rules` of the `parameters` query names the rule for each mapped option.

**Rows generated from a table.**

| Command | Fields | Result |
|---|---|---|
| `generate_configuration_rows` | `table`, `column`, `option` (a user parameter), `columns` (optional: other columns of the table as parameter columns, [Filling a closed table](../topics/filling-a-closed-table.md)) | `rows` (the rows of the column's keys, in the table's order), `added`, `updated` (row names), `created` (the parameters the columns made), `moves`; undo step `Generate Rows from Screws`, nothing recomputed |

One row per distinct non-empty key of the column, named by the key (a text's text, `M5`; a number in its column's unit without the unit, `16`), whose `values` set the option to it (`'M5'`, `16 mm`). A row of the same name is updated, not duplicated: it keeps its other values, designation, part number and supplier URL, and is listed in `updated` only when its value changed. The option becomes an option of the table when it is not one; a closed table's parameter column chosen as the option moves to the options with its rows' values. Refused when the option is not a user parameter, when the column cannot give it values, when the column has none, and with the table's first problem afterwards.
