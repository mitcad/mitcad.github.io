# Configurations: options, rows and rules

A configurable design stands for a family of products (the design note is docs/configurations.md). The user picks a value for each **option** (Color, Length, Size), **rules** remove the values and combinations that are not allowed, and named **rows** are presets of option values. A configuration only ever sets parameters.

## The table

`configurations` in the design file and in `set_configurations`:

| Field |  |
|---|---|
| `options` | names of user parameters, in choice order: the order in which the cascade repairs them and the choosers show them |
| `closed` | default false. An **open** table allows every combination the rules allow; a **closed** table allows only its rows' combinations |
| `parameters` |  |
| `default` | a row's name; the first row when left out |
| `rows` | presets: `name` (unique; what `apply_configuration`, `library.config`, BUILD's `build.rows` and `derived_part.config` name), `values` ({parameter: expression}: the options' constants and a closed table's `parameters`), and optional `designation`, `part_number`, `supplier_url` |
| `rules` | see [Rules](../topics/configurations-options-rows-and-rules.md#rules) |

- **The UI's words** (docs/ui-conventions.md "Configurations"): the JSON keeps its names, and the window, the Configuration bar and the user guide say **Possible values** for a domain, **Allowed values** for `allowed`, **By formula** for a driven option, **row** (configuration row) for a row and **Only these rows** for `closed`; a closed table's restriction is named `Only these rows` in `moves`, `refused` and `restricted_by`.
- **Options.** An option is a user parameter. Its expression is a constant (`'Black'`, `1200 mm`, `1`); choosing a value writes that constant. An option whose expression is a formula is **driven**: it is shown as driven (By formula), it is never moved, and a rule it breaks refuses the change that made it so.
- **Domain.** What an option can be before rules: a **list** (its parameter's `values` limit, [Allowed values](../topics/configurations-options-rows-and-rules.md#allowed-values)), else a **range** (its `min`, `max` and `step`, [Parameter limits](../topics/parameter-limits.md)), else **free**.
- **Rows.** In an open table a row sets options only; an option a row leaves out keeps its value. In a closed table each row gives every option a value, and no two rows the same combination. A row's option values are constants.
- **The row of a combination.** The row whose option values the parameters have (all its values in a table without options) is the combination's row; it gives the designation, the part number and the supplier URL. Any other combination of an open table takes the library's designation pattern with the option values in braces (`ISO 4762 M{Size}x{Length}`: a text option's text, a number option's number in its unit without the unit, `16`), as BUILD writes `{L}`. A closed table refuses a combination that is no row, and a command that chooses its options (`configure`, `set_parameter` of an option, the cascade) also sets the row's other `parameters`, except those the command sets itself.
- **Problems** (`problems` of the queries; `set_configurations` and opening a file refuse the table with the first): an option or parameter that does not exist, is not a user parameter, or is listed twice; a parameter that is both; an option of an open table among `parameters` of rows (an open table's rows set options only); a row without a name, two rows with the same name, a value for a parameter not in the table, a row option value that is not a constant, a closed table's row without a value for an option (`A: no value for Size`), two rows of a closed table with the same combination (`B: another row has the same Size and Length`), a value its parameter refuses (unit, cycle, syntax, a strict limit: `A: d = 1 deg: …`), a default that is no row, and the rules' problems ([Rules](../topics/configurations-options-rows-and-rules.md#rules)).
- Row names, the default, `parameters` and their values stay. An old table without selectors (its rows chosen by name) is closed too: a table with `parameters` and no `options` is always read as closed. The file is written in the new form from then on; `set_configurations` reads the old form the same way (the new parameters and the table are one undo step).

## Open options of a closed table

`open` (a list of option names, default empty): the options of a **closed** table that its rows do not restrict, such as a timber board's or a steel tube's length L beside the rows of its sizes in the parts library. Each is listed in `options` too; migrating an old table's selectors puts them after the selectors' options.

- A row leaves an open option out (a value it gives is a starting value only); the rows' combinations, the closed table's restriction (`Only these rows`), a combination that is no row and the row of a combination count the other options only. An open option is chosen within its domain (its limits) and the rules, like an open table's.
- Problems: `open` in a table that is not closed (`option L is open, but only a table with Only these rows (closed) has open options`), a name that is no option (`the open option L is not an option of the table`) or listed twice.
- `library_show` gives `open`, and its `selectors` and `selector_values` (for the pickers that choose by rows) leave the open options out; the pickers offer them beside the rows (app/COMMANDS.md, "Options of library components"). The component `configure` query gives `open`.

## Allowed values

`values` is a parameter limit next to `min`, `max` and `step`, on any parameter: a list of expressions in the parameter's unit (`["'Black'", "'White'"]`, `["300 mm", "500 mm", "800 mm"]`; they may use other parameters, which then take part in the dependency order like the other limits).

- A **number** whose result is not in the list snaps to the nearest listed value (the lower one of two as near), and `limited` is `values` (`Length is limited to its allowed value 500 mm (its expression gives 520 mm)`); a **strict** parameter refuses it instead (`parameter Length: 520 mm is not one of its allowed values 300 mm, 500 mm, 800 mm`). With `min`, `max` or `step` as well, the result is clamped and snapped first, then snapped to the list.
- A **text** whose result is not in the list is always refused (`parameter Color: 'Green' is not one of its allowed values 'Black', 'White'`): a text has no nearest value. `values` is the only limit a text parameter can have.
- `add_parameter` and `set_parameter` take `values` as a list of expression texts or numbers (in the parameter's unit); `null` or `[]` removes it in `set_parameter`. The `parameters` query's `limits` has `values` (as written, or null), `values_value` (evaluated: mm or rad for a number, the texts for a text) and `values_text` (`["300 mm", …]`). The design file stores `values` with the parameter; undo, copies and renames treat it as the other limits; the parameters CSV has a `values` column (the list as a JSON array of expression texts, `["300 mm","500 mm"]`; empty for none).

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

- **Conditions** (`when`, `require`) are expressions of the language of Values that give a number: zero is false, anything else true (`==`, `<>`, `<`, `and`, `or`, `not`, `if`, text comparison; a condition is read in parentheses, so a single `=` compares too: `Color = 'Black'`). They may use any parameter. A condition that does not evaluate is a problem of the table.
- **Actions**:
  - `{"option": "Length", "values": [...]}` allows only these values, and `{"option": "Color", "exclude": [...]}` not these (expressions in the option's unit; a text option's are texts);
  - `{"option": "Length", "min": "…", "max": "…", "step": "…"}` restricts a number option's range (any of the three; expressions in its unit; they may be given with `values` or `exclude` in one action);
  - `{"require": "<condition>", "message": "…"}` and `{"forbid": "<message>"}` reject the combination.
  - `{"warn": "<message>"}` allows it with a warning: `warnings` of `configure` and `form` (docs/configurations.md).
  - `{"in_table": "Made", "columns": {"Color": "Color"}}` requires the combination to be a row of a table: [Configurations and tables](../topics/configurations-and-tables.md).
- **Rules only narrow.** An option's allowed values are its domain intersected with every active restriction (the actions of the `then` of each enabled rule whose `when` holds, and of the `else` of each whose `when` does not). Their order does not matter, and a rule never sets a computed parameter. When an intersection is empty, the problem names the rules (`Black is short and Long only leave Length no value`).
- **Rules do not take part in evaluation.** They check the evaluated parameters and change only the constants of options. They add no dependency edges, so they cannot form a cycle: two rules may point in opposite directions (Color restricts Length, and Length restricts Color).
- The rules are checked first: an option that a rule uses is refused with the rule's name. The `parameters` query gives each parameter `option` (true for an option of the table) and `rules` (the names of the rules that use it).

**Rule problems:** a rule without a name, two rules of one name, an action of no kind or of two (`values` with `require`), an option that is not an option of the table, a range action on a text option, a step that is not positive, an expression that does not parse or evaluate. An empty intersection depends on the values: it is a broken rule (the `configure` query's `problems`, a refusal), not a problem of the table.

**Where a rule problem is**: the `configurations` query's `rule_problems` gives each rule problem as `index` (the rule's index in `rules`), `rule` (its name), `place`, `level` and `message` (the words of `problems`). `place` is `when`; an action of the then or else as `then.0` or `else.1` (an action of two kinds or of none, an action that names no option, an `in_table` problem); or the part of an action: `then.0.option` (no option of the table), `then.0.values.2` and `then.0.exclude.0` (a listed value, by its index), `then.0.min`, `then.0.max`, `then.0.step`, `then.0.require`. It is null for the rule itself (no name, a name another rule has). `level` is `error` for the problems above, and `warning` for a value outside its option's domain, which is no problem of the table and refuses nothing: a value of `values` or `exclude` that is no value of the option (`the rule Colors: values: Green is not one of the values of Color`), a `min` above all of its values or a `max` below all of them. The rule editor marks the block at the place. With `rules`, the query checks rules that are not set yet, as `set_configurations` would (the editor asks it where a refused rule is wrong).

## The cascade

After every change of parameters (`set_parameter`, `apply_configuration`, `configure`, the parameters CSV import, `set_configurations`, and so MCP and the CLI, which send those commands), the model goes through the options in order:

1. An option keeps its value when it is allowed.
1. Otherwise it **moves**: a number with a range to the nearest allowed value by the step rule of [Parameter limits](../topics/parameter-limits.md); a list to the nearest listed value (a number), else to the default row's value when it is allowed, else to the first allowed value; a single allowed value is chosen by itself.
1. An option the change itself set, an option before the first of those (only the later options move; all may when the change set no option), and a driven option, is never moved.

When every rule then holds, the change and the moves are **one undo step**, and the answer lists the moves: `moves`, a list of `option`, `from` and `to` (the values as text, `1500 mm`, `Black`), `from_expression`, `to_expression` and `rule` (the rule that moved it), and `text` (`Length 1500 mm → 1000 mm: Black is short`). When a rule that held before the change is broken after it (a `require`, a `forbid`, a restriction of an option the change set or of a driven one, a closed table's combination that is no row), the change is **refused** with the rule's name and message (`the rule Black is short: does not allow Length = 1500 mm`, `the rule No red XL: Red is not made in XL`, `Only these rows: Size M6 and Length 99 is no row`), and nothing changes. A rule already broken before the change (a file opened so, a table just edited) does not refuse it: the `configure` query reports it.

`set_parameter`, `apply_configuration` and `import_parameters_csv` add `moves` to their answers (left out when empty for the first and the last).

## Commands and queries

| Command | Fields | Result |
|---|---|---|
| `set_configurations` | `configurations` (the table, new or old form; null or an empty table removes it) | `rows` (count), `options` (names, after any migration), `added` (parameters the migration made), `warnings`; refused with the first problem; undo step `Edit Configurations` |
| `apply_configuration` | `name` (a row) | `changed` (parameters whose values changed), `moves`; undo step `Apply M5x16` |
| `configure` | `values` ({option: value}, any of the options and published parameters; `null`: the formula, [Parameter forms](../topics/typed-parameters-and-parameter-forms.md)) | `changed`, `moves`, `row` (the combination's row or null), `refused` (null, or `{"rule", "message", "text"}` when the cascade cannot repair the change: then nothing changed); undo step `Configure Color = Black` (`Configure Color = Black, Length = 800 mm` for more) |

A **value** in `configure` and in the `configure` query is a text option's text (`"Black"`), or for a number option a number in mm or rad (as `set_parameter`'s `value`) or a constant expression (`"800 mm"`); `configure` writes the constant (`'Black'`, `800 mm`). An expression with parameter references, a driven option and a parameter that is no option are refused.

| Query | Fields | Result |
|---|---|---|
| `configurations` | `rules` (optional: rules to check in place of the table's; the answer is the table's with them, and nothing changes) | `configurations` (the table or null), `selector_values` ({option: the rows' values as texts in natural order: `M2.5`, `M3`, `M10`}), `current` (the row the parameters have, or null), `problems`, `rule_problems` (each rule problem with its place, below) |
| `configure` | `values` (optional: values to try, as `configure`'s; nothing changes) | `options` (each option in order, after the cascade of `values`: `name`, `kind` (`number` or `text`), `unit`, `value` (mm or rad, or the text), `text`, `expression`, `driven`, `domain`, `allowed`, `restricted_by` (the rules that narrow it now)), `row` (the combination's row, or null), `rows_by_options` (true when the options' values choose the row, a closed table whose rows each give its options, but for open ones, a combination of their own; the Configuration bar then shows the row instead of a chooser), `designation_values` ({option: text} as a designation pattern takes them), `moves`, `refused` (as `configure`'s), `problems` |
| `check_rules` | `limit` (optional, default 100000) | the report below |

`domain` and `allowed` are `{"kind": "list", "values": [{"value", "text", "expression"}, …]}`, `{"kind": "range", "min", "max", "step"}` (mm or rad, or null, with `min_text`, `max_text`, `step_text`) or `{"kind": "free"}`. For a list each value is tested through the cascade from it: it is allowed when the cascade from it, given the options before it, ends with no broken rule. A range is the intersection of the active `min`, `max` and `step`. A closed table's allowed values are those of its rows that match the options before. Every chooser uses this query (the Configurations window, the active configuration bar, the part pickers, MCP); the final check of a whole combination is always exact.

**Check Rules** (`check_rules`) goes through every combination of the options' finite domains (lists, and ranges with a step, a minimum and a maximum) up to `limit` combinations; above it, it samples `limit` of them evenly and says so. The report: `combinations` (how many there are, or null when a domain is not finite), `checked`, `sampled`, `never_allowed` ([{`option`, `text`}]: values the cascade never keeps), `never_applies` (rules whose `when` never holds), `empty` ([{`option`, `rules`, `values`}]: combinations of earlier options that leave an option no value), `rows` ([{`row`, `rule`, `message`}]: rows that break a rule), `unrepairable` ([{`values`, `rule`, `message`}], at most 20: combinations the cascade cannot repair), `problems` and `lines` (the report in words).
