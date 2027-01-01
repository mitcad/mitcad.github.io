# Configurations: options, rows and rules

A configurable design stands for a family of products (the design note is docs/configurations.md). The user picks a value for each **option** (Color, Length, Size), **rules** remove the values and combinations that are not allowed, and named **rows** are presets of option values. A configuration only ever sets parameters.

## The table

`configurations` in the design file (left out when empty) and in `set_configurations`:

| Field |  |
|---|---|
| `options` | names of user parameters, in choice order: the order in which the cascade repairs them and the choosers show them |
| `closed` | default false. An **open** table allows every combination the rules allow; a **closed** table allows only its rows' combinations |
| `open` | a closed table's open options ([Open options of a closed table](../topics/configurations-options-rows-and-rules.md#open-options-of-a-closed-table)); default empty |
| `parameters` | other parameters the rows set (a closed table only) |
| `default` | a row's name; the first row when left out |
| `rows` | presets: `name` (unique; what `apply_configuration`, `library.config`, BUILD's `build.rows` and `derived_part.config` name), `values` ({parameter: expression}: the options' constants and a closed table's `parameters`), and optional `designation`, `part_number`, `supplier_url` |
| `rules` | see [Rules](../topics/configurations-options-rows-and-rules.md#rules) |

- **The UI's words** (docs/ui-conventions.md "Configurations"): the JSON keeps its names, and the window, the Configuration bar and the user guide say **Possible values** for a domain, **Allowed values** for `allowed`, **By formula** for a driven option, **row** (configuration row) for a row and **Only these rows** for `closed`; a closed table's restriction is named `Only these rows` in `moves`, `refused` and `restricted_by`.
- **Options.** An option is a user parameter. Its expression is a constant (`'Black'`, `1200 mm`, `1`); choosing a value writes that constant. An option whose expression is a formula is **driven**: it is shown as driven (By formula), it is never moved, and a rule it breaks refuses the change that made it so.
- **Domain.** What an option can be before rules: a **list** (its parameter's `values` limit, [Allowed values](../topics/parameters.md#allowed-values), or a table column, [Configurations and tables](../topics/configurations-options-rows-and-rules.md#configurations-and-tables)), else a **range** (its `min`, `max` and `step`, [Parameter limits](../topics/parameters.md#parameter-limits)), else **free**.
- **Rows.** In an open table a row sets options only; an option a row leaves out keeps its value. In a closed table each row gives every option a value (but its open options), and no two rows the same combination. A row's option values are constants.
- **The row of a combination.** The row whose option values the parameters have (all its values in a table without options) is the combination's row; it gives the designation, the part number and the supplier URL. Where no row sets an option (a board's rows C16 and C24 beside its length, the option a part cut to length has or is read with), the row is the one chosen by its name, while the parameters have the values it sets, if any. Any other combination of an open table takes the library's designation pattern with the option values in braces (`ISO 4762 M{Size}x{Length}`: a text option's text, a number option's number in its unit without the unit, `16`), as BUILD writes `{L}`. A closed table refuses a combination that is no row, and a command that chooses its options (`configure`, `set_parameter` of an option, the cascade) also sets the row's other `parameters`, except those the command sets itself.
- **Problems** (`problems` of the queries; `set_configurations` and opening a file refuse the table with the first): an option or parameter that does not exist, is not a user parameter, or is listed twice; a parameter that is both; an option of an open table among `parameters` of rows (an open table's rows set options only); a row without a name, two rows with the same name, a value for a parameter not in the table, a row option value that is not a constant, a closed table's row without a value for an option (`A: no value for Size`), two rows of a closed table with the same combination (`B: another row has the same Size and Length`), a value its parameter refuses (unit, cycle, syntax, a strict limit: `A: d = 1 deg: …`), a default that is no row, the open options' problems ([Open options of a closed table](../topics/configurations-options-rows-and-rules.md#open-options-of-a-closed-table)) and the rules' problems ([Rules](../topics/configurations-options-rows-and-rules.md#rules)).
- **The old form.** A table with `selectors` opens as a closed table: each selector becomes a text parameter of its name (the next free name, `Size2`, when a parameter already has it, with a warning), each row's `select` becomes its values of those options (as texts: `"Size": "'M5'"`), and the new options take the values of the row the parameters have (else of the default row). Row names, the default, `parameters` and their values stay. A table without selectors whose rows are chosen by name (`parameters` and no `options`) is always read as closed. The file is written in the new form from then on; `set_configurations` reads the old form the same way (the new parameters and the table are one undo step).

## Open options of a closed table

`open` (a list of option names, default empty): the options of a **closed** table that its rows do not restrict, such as a timber board's or a steel tube's length L beside the rows of its sizes in the parts library. Each is listed in `options` too; migrating an old table's selectors puts them after the selectors' options.

- A row leaves an open option out (a value it gives is a starting value only); the rows' combinations, the closed table's restriction (`Only these rows`), a combination that is no row and the row of a combination count the other options only. An open option is chosen within its domain (its limits) and the rules, like an open table's.
- Problems: `open` in a table that is not closed (`option L is open, but only a table with Only these rows (closed) has open options`), a name that is no option (`the open option L is not an option of the table`) or listed twice.
- `library_show` gives `open`, and its `selectors` and `selector_values` (for the pickers that choose by rows) leave the open options out; the pickers offer them beside the rows (app/COMMANDS.md, "Options of library components"). The `configure` query with `component` gives `open`.

## Rules

`rules` of the table: each rule has `name` (unique), `enabled` (default true), an optional `comment`, an optional `when` (a condition in the expression language, true when left out), `then` and an optional `else` (lists of actions).

```json
"rules": [
  {"name": "Black is short", "when": "Color == 'Black'",
   "then": [{"option": "Length", "max": "1000 mm"}]},
  {"name": "Power needs tables", "when": "Tables == 0",
   "then": [{"option": "Power", "values": ["0"]}]},
  {"name": "No red XL", "when": "and(Color == 'Red'; Size == 'XL')",
   "then": [{"forbid": "Red is not made in XL"}]},
  {"name": "Deep enough", "then": [{"require": "Depth >= Length / 4",
   "message": "the shelf is too shallow for its length"}]}
]
```

- **Conditions** (`when`, `require`) are expressions of the language of [Values](../topics/values.md) that give a number: zero is false, anything else true (`==`, `<>`, `<`, `and`, `or`, `not`, `if`, text comparison; a condition is read in parentheses, so a single `=` compares too: `Color = 'Black'`). They may use any parameter. A condition that does not evaluate is a problem of the table.
- **Actions**:
  - `{"option": "Length", "values": [...]}` allows only these values, and `{"option": "Color", "exclude": [...]}` not these (expressions in the option's unit; a text option's are texts);
  - `{"option": "Length", "min": "…", "max": "…", "step": "…"}` restricts a number option's range (any of the three; expressions in its unit; they may be given with `values` or `exclude` in one action);
  - `{"require": "<condition>", "message": "…"}` and `{"forbid": "<message>"}` reject the combination;
  - `{"warn": "<message>"}` allows it with a warning: `warnings` of `configure` (the command and the query) and of the `form` query (docs/configurations.md);
  - `{"in_table": "Made", "columns": {"Color": "Color"}}` requires the combination to be a row of a table: [Configurations and tables](../topics/configurations-options-rows-and-rules.md#configurations-and-tables).
- **Rules only narrow.** An option's allowed values are its domain intersected with every active restriction (the actions of the `then` of each enabled rule whose `when` holds, and of the `else` of each whose `when` does not). Their order does not matter, and a rule never sets a computed parameter. When an intersection is empty, the problem names the rules (`Black is short and Long only leave Length no value`).
- **Rules do not take part in evaluation.** They check the evaluated parameters and change only the constants of options. They add no dependency edges, so they cannot form a cycle: two rules may point in opposite directions (Color restricts Length, and Length restricts Color).
- **Renames and deletes.** Renaming a parameter rewrites the rules' conditions and action expressions and `option` names; a parameter that a rule uses cannot be deleted (`parameter Wall is used by the rule Thick walls`), nor an option or a row's parameter (`configurations: option Color of the table does not exist`). The rules are checked first: an option that a rule uses is refused with the rule's name. The `parameters` query gives each parameter `option` (true for an option of the table) and `rules` (the names of the rules that use it).

**Rule problems:** a rule without a name, two rules of one name, an action of no kind or of two (`values` with `require`), an option that is not an option of the table, a range action on a text option, a step that is not positive, an expression that does not parse or evaluate. An empty intersection depends on the values: it is a broken rule (the `configure` query's `problems`, a refusal), not a problem of the table.

**Where a rule problem is.** The `configurations` query's `rule_problems` gives each rule problem as `index` (the rule's index in `rules`), `rule` (its name), `place`, `level` and `message` (the words of `problems`). `place` is `when`; an action of the then or else as `then.0` or `else.1` (an action of two kinds or of none, an action that names no option, an `in_table` problem); or the part of an action: `then.0.option` (no option of the table), `then.0.values.2` and `then.0.exclude.0` (a listed value, by its index), `then.0.min`, `then.0.max`, `then.0.step`, `then.0.require`. It is null for the rule itself (no name, a name another rule has). `level` is `error` for the problems above, and `warning` for a value outside its option's domain, which is no problem of the table and refuses nothing: a value of `values` or `exclude` that is no value of the option (`the rule Colors: values: Green is not one of the values of Color`), a `min` above all of its values or a `max` below all of them. The rule editor marks the block at the place. With `rules`, the query checks rules that are not set yet, as `set_configurations` would (the editor asks it where a refused rule is wrong).

## The cascade

After every change of parameters (`set_parameter`, `apply_configuration`, `configure`, the parameters CSV import, `set_configurations`, a table edit, and so MCP and the CLI, which send those commands), the model goes through the options in order:

1. An option keeps its value when it is allowed.
1. Otherwise it **moves**: a number with a range to the nearest allowed value by the step rule of [Parameter limits](../topics/parameters.md#parameter-limits); a list to the nearest listed value (a number), else to the default row's value when it is allowed, else to the first allowed value; a single allowed value is chosen by itself.
1. An option the change itself set, an option before the first of those (only the later options move; all may when the change set no option), and a driven option, is never moved.

When every rule then holds, the change and the moves are **one undo step**, and the answer lists the moves: `moves`, a list of `option`, `from` and `to` (the values as text, `1500 mm`, `Black`), `from_expression`, `to_expression` and `rule` (the rule that moved it), and `text` (`Length 1500 mm → 1000 mm: Black is short`). When a rule that held before the change is broken after it (a `require`, a `forbid`, a restriction of an option the change set or of a driven one, a closed table's combination that is no row), the change is **refused** with the rule's name and message (`the rule Black is short: does not allow Length = 1500 mm`, `the rule No red XL: Red is not made in XL`, `Only these rows: Size M6 and Length 99 is no row`), and nothing changes. A rule already broken before the change (a file opened so, a table just edited) does not refuse it: the `configure` query reports it.

`set_parameter`, `apply_configuration` and `import_parameters_csv` add `moves` to their answers (left out when empty for the first and the last).

## Commands and queries

| Command | Fields | Result |
|---|---|---|
| `set_configurations` | `configurations` (the table, new or old form; null or an empty table removes it) | `rows` (count), `options` (names, after any migration), `added` (parameters the migration made), `warnings`; refused with the first problem; undo step `Edit Configurations` |
| `apply_configuration` | `name` (a row) | `changed` (parameters whose values changed), `moves`; undo step `Apply M5x16` |
| `configure` | `values` ({option: value}, any of the options and published parameters; a value is a text option's text, a number in mm or rad, a constant expression, `true`/`false` for 1/0, or `null`: the parameter's formula back, [Typed parameters and parameter forms](../topics/parameters.md#typed-parameters-and-parameter-forms)) | `changed`, `moves`, `row` (the combination's row or null), `refused` (null, or `{"rule", "message", "text"}` when the cascade cannot repair the change: then nothing changed), `warnings` (the `warn` actions that hold); undo step `Configure Color = Black` (`Configure Color = Black, Length = 800 mm` for more). Refused without values |

A **value** in `configure` and in the `configure` query is a text option's text (`"Black"`), or for a number option a number in mm or rad (as `set_parameter`'s `value`) or a constant expression (`"800 mm"`); `configure` writes the constant (`'Black'`, `800 mm`). An expression with parameter references, a driven option and a parameter that is no option are refused. `null` is for the command only: the query refuses it.

| Query | Fields | Result |
|---|---|---|
| `configurations` | `rules` (optional: rules to check in place of the table's; the answer is the table's with them, and nothing changes) | `configurations` (the table or null), `selector_values` ({option: the rows' values as texts in natural order: `M2.5`, `M3`, `M10`}), `current` (the row the parameters have, or null), `problems`, `rule_problems` (each rule problem with its place, [Rules](../topics/configurations-options-rows-and-rules.md#rules)) |
| `configure` | the design's own options: `values` (optional: values to try, as `configure`'s, without `null`); an inserted component's: `component` with optional `parameters` and `config`; a library's component before it is inserted: `library` with `values` ([Options of inserted components](../topics/options-of-inserted-components.md)) | the design's: `options` (each option in order, after the cascade of `values`: `name`, `kind` (`number` or `text`), `unit`, `value` (mm or rad, or the text), `text`, `expression`, `driven`, `domain`, `allowed`, `restricted_by` (the rules that narrow it)), `row` (the combination's row, or null), `rows_by_options` (true when the options' values choose the row: a closed table whose rows each give its options, but for open ones, a combination of their own; the Configuration bar then shows the row instead of a chooser), `designation_values` ({option: text} as a designation pattern takes them), `moves`, `refused` (as `configure`'s), `problems`, `warnings`. Nothing changes |
| `check_rules` | `limit` (optional, default 100000) | the report below |

`domain` and `allowed` are `{"kind": "list", "values": [{"value", "text", "expression"}, …]}`, `{"kind": "range", "min", "max", "step"}` (mm or rad, or null, with `min_text`, `max_text`, `step_text`) or `{"kind": "free"}`. For a list each value is tested through the cascade from it: it is allowed when the cascade from it, given the options before it, ends with no broken rule. A range is the intersection of the active `min`, `max` and `step`. A closed table's allowed values are those of its rows that match the options before. Every chooser uses this query (the Configurations window, the active configuration bar, the part pickers, MCP); the final check of a whole combination is always exact.

The `configure` query takes one of its three forms: `library` with `component` or `parameters` is refused, `component` with `values` too (its values to try are `parameters`), and `config` without `component` (the design's own rows are applied with `apply_configuration`).

**Check Rules** (`check_rules`) goes through every combination of the options' finite domains (lists, and ranges with a step, a minimum and a maximum) up to `limit` combinations; above it, it samples `limit` of them evenly and says so. The report: `combinations` (how many there are, or null when a domain is not finite), `checked`, `sampled`, `never_allowed` ([{`option`, `text`}]: values the cascade never keeps), `never_applies` (rules whose `when` never holds), `empty` ([{`option`, `rules`, `values`}]: combinations of earlier options that leave an option no value), `rows` ([{`row`, `rule`, `message`}]: rows that break a rule), `unrepairable` ([{`values`, `rule`, `message`}], at most 20: combinations the cascade cannot repair), `problems` and `lines` (the report in words).

## Configurations and tables

The design's tables ([Tables](../topics/tables.md)) meet its configurations in three places (the design note is docs/configurations.md, "Tables and configurations"). Otherwise they stay separate: a row sets a key, and lookups (`XLOOKUP(Size; Screws.Size; Screws.dk)`) do the rest.

**Option values from a column.** A parameter's `values` limit ([Allowed values](../topics/parameters.md#allowed-values)) can be a table column instead of a list: `"values": "Screws.Size"` in `add_parameter`, `set_parameter`, the `parameters` query and the design file (which also reads the list of that one entry, `["Screws.Size"]`; a column is a whole list, never mixed with listed values).

- The domain is the column's distinct non-empty cells, in the table's order (`values_value`, `values_text` and the `configure` query's `domain` list them). A text option takes a text column; a number option a number column of its dimension (an `in` column gives `0.25 in`, the cell kept exact) or a unitless one, whose numbers are in the option's unit (`16` in an option in mm is `16 mm`). Another kind is a problem (`Screws.Size is a text column, and option Length is a number`).
- **A table edit** (`set_table`, `import_table_csv`) that takes an option's value out of its column moves the option before the parameters are evaluated with the new table: to the nearest value for a number (the lower of two as near), else to the default row's value when the column still has it, else to the column's first value. A driven option is not moved: the edit is refused when its value would fail, as for any parameter. The edit and the moves are one undo step.
- A column as allowed values makes its parameter a user of the table (`used_by` of the `tables` query): a table or column rename rewrites the reference, and `delete_table` is refused while an option's values or a rule (`in_table`, a list of its column) uses it (`table Made is used by the rule Made sizes`).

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
| `generate_configuration_rows` | `table`, `column`, `option` (a user parameter), `columns` (optional: other columns of the table as parameter columns, [Filling a closed table](../topics/configurations-options-rows-and-rules.md#filling-a-closed-table)) | `rows` (the rows of the column's keys, in the table's order), `added`, `updated` (row names), `created` (the parameters the columns made), `moves`; one undo step `Generate Rows from Screws` (the parameters made, the rows and the table; undo takes the parameters made back too), nothing recomputed |

One row per distinct non-empty key of the column, named by the key (a text's text, `M5`; a number in its column's unit without the unit, `16`), whose `values` set the option to it (`'M5'`, `16 mm`). A row of the same name is updated, not duplicated: it keeps its other values, designation, part number and supplier URL, and is listed in `updated` only when its value changed. The option becomes an option of the table when it is not one; a closed table's parameter column chosen as the option moves to the options with its rows' values. Refused when the option is not a user parameter, when the column cannot give it values, when the column has none, and with the table's first problem afterwards. With `columns`, the rows set more parameters: [Filling a closed table](../topics/configurations-options-rows-and-rules.md#filling-a-closed-table).

## Filling a closed table

A closed table with parameter columns is the classic design table: a row per size, a column per parameter the row sets. Its rows are filled whole from a table of the design or from a CSV file (docs/configurations.md, "Filling a closed table", decision 12).

**Generated rows with columns.** `generate_configuration_rows` takes `columns`, other columns of the table:

```json
{"cmd": "generate_configuration_rows", "table": "Screws", "column": "Size",
 "option": "Size", "columns": ["d", "k"]}
```

- Each column sets the parameter of its name in every row, from the first row of the table with the row's key (a column of the option's kind and dimension, or a unitless one read in the parameter's unit, as for the key). A parameter that is an option of the table takes it as the option's value; any other becomes a parameter column of the table (`parameters`), and the table becomes closed. An empty cell takes the row's value of that parameter out.
- A parameter the design lacks is made with the column's unit (`Text` for a text column, none for a unitless one), its expression the value of the row the options choose at the time, else of the first row; `created` lists them. A column whose name no parameter can have (`in`, `m`) is refused.
- A row of the same name is updated (listed in `updated` when a value changed), the others added. In a closed table, a row without a value of an option takes the option's current value (its constant expression).

**The rows as CSV.**

| Query | Fields | Result |
|---|---|---|
| `configuration_rows_csv` | none | `csv`: the rows as CSV, `rows`: their number |
| `configuration_rows_csv_preview` | `csv` | what `import_configuration_rows_csv` would do (the answer below); nothing changes |

| Command | Fields | Result |
|---|---|---|
| `import_configuration_rows_csv` | `csv` | what it did, as the preview, and `moves` (the cascade's, as `generate_configuration_rows`'s; empty when nothing changed); one undo step `Import Configuration Rows`, none when the table is already as the file has it; nothing recomputed |

```json
{"query": "configuration_rows_csv"}
{"query": "configuration_rows_csv_preview", "csv": "size,d [mm],k [mm]\r\nM3,3,1.86\r\n"}
{"cmd": "import_configuration_rows_csv", "csv": "size,d [mm],k [mm]\r\nM3,3,1.86\r\n"}
```

The file is read as a table CSV is ([Tables as CSV](../topics/tables.md#tables-as-csv): UTF-8, RFC 4180 quoting, semicolons, units in the header's brackets, decimal commas, inferred columns, free names, at most 10 000 rows and 100 columns).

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

**Add Option on a closed table with rows** is `set_configurations` with the option in `options` and every row's value of it (the application gives each row the parameter's current value, a parameter column keeps its rows' values): a closed table refuses an option that a row has no value of (`M3: no value for Color`).
