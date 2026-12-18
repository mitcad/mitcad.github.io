# Parameters as CSV

The parameters are exported to and imported from CSV. The CSV is the text of the query or the command: the application reads and writes the file.

|  | Fields | Result |
|---|---|---|
| query `parameters_csv` |  | `csv`: MitCad's table of all parameters, `parameters`: their number |
| query `parameters_csv_preview` | `csv` | what `import_parameters_csv` would do; nothing changes |
| command `import_parameters_csv` | `csv` | what it did, as the preview; one undo step `Import Parameters`, none when nothing changes |

Both formats are UTF-8 (a byte order mark is skipped) with RFC 4180 quoting: a field with a comma, a quote, `;`, a line break or leading or trailing space is quoted, a quote in it doubled. Numbers have decimal points. MitCad writes CRLF after each row and reads any line break. A header with semicolons and no comma is read with `;` between fields. Columns are found by their names in the header (any case, any order); `name` and `expression` are needed, the others are optional.

- **MitCad's table**, header `name,kind,unit,expression,value,comment,favorite,min,max,step,strict`: one row per parameter in creation order, its kind (`user`, `model`, `reference`), its unit as the `parameters` query gives it (`""` for unitless, `Text` for a [text parameter](../topics/text-parameters.md), whose value column is its text as it is), its expression, its value as a number in its unit (the shortest decimal that gives the value back: `12.5`, `90` for `90 deg`; the limited value), its comment, `true` or `false` for a favourite, and its [limits](../topics/parameter-limits.md): `min`, `max` and `step` as written (`10`, `count * 20 mm`, `0.5 mm`; empty when not set) and `true` or `false` for `strict`.
- **The parameter table CSV of the `.f3d` application**, header `Name,Unit,Expression,Value,Comments,Favorite` exactly: an empty unit for unitless parameters, `°` for degrees, `Text` for text parameters (with expressions such as `'6qt'`). The import reads it directly; MitCad does not write it. Its expressions are in the language of Values, which reads those of `.f3d` designs.

An import takes the rows as the `.f3d` import takes a design's parameters:

- **Names.** A name MitCad cannot use (a unit such as `mil`, a function, other characters) gets a free one as the `.f3d` import gives it (`mil_1`, `a b` as `a_b`, `2nd` as `p_2nd`), chosen among the table's other names so that importing the same table again finds it; the expressions that use it follow (whole names). A second row of a name and a row without a name are refused.
- **Existing names change, new ones are added** as user parameters (a `model` or `reference` row of a name the design lacks too, noted). A user parameter takes the row's expression, unit, comment and favourite; a new unit is refused where a feature uses the parameter as another kind of value. A model parameter (a feature's) changes only its expression and limits: its unit, comment and favourite stay, and the row notes what it kept. A reference parameter (a driven dimension's) is read-only and has no limits: a row with another expression or with limits is refused.
- **Limits** ([Parameter limits](../topics/parameter-limits.md)). The `min`, `max`, `step` and `strict` columns the table has replace the parameter's limits: an empty cell removes that limit, an empty or missing `strict` keeps what the parameter has, and a column the table lacks keeps the parameter's limit (the `.f3d` application's table has none). Their names follow renames as the expressions do. A limit that is wrong (one that does not parse or evaluate, a minimum above the maximum, a step that is not positive, a circular reference) refuses the row with the reason; a strict parameter whose result is outside its limits takes its `value` instead, or is refused. A new value is clamped and snapped as the limits say, and the row's `limited` says which limit took effect.
- **Order.** Rows are taken in dependency order (of their expressions and limits), so an expression or a limit may use a parameter of a later row. Rows in a circular reference, or that use one, take their `value`.
- **The `value` column** is used only where the expression does not evaluate (an unknown name, a wrong unit, a cycle): a number read in the row's unit, or a value with its unit, kept as the expression (`7.5 mm`) with `from_value` and the expression's `reason`. Without a value that evaluates, the row is refused with the reason.
- **Units.** The `unit` column's unit (`mm`, `in`, `deg`, `°`, `""` for unitless, any unit the Values take); one that does not parse refuses the row. Without a unit column a new parameter gets the unit of its expression's value, as `add_parameter` gives it.
- **Text parameters** (unit `Text`, or kind `text`) are [text parameters](../topics/text-parameters.md): their expressions are text expressions (`'6qt'`, `'Box ' & GridX`); a `value` cell, used where the expression does not evaluate, is the text itself (`plain words`, kept as `'plain words'`) or a quoted text (`'6qt'`). Without a unit column, a new parameter whose expression gives a text is a text parameter.

A table that is not a parameter CSV (no `name` or `expression` column, a quoted field not closed, nothing at all) refuses the query or the command with the reason.

The preview and the import answer: `format` (`mitcad` or `parameter_table`), the counts `added`, `changed`, `renamed` (rows added or changed under a name of MitCad's own), `unchanged`, `refused`, `skipped`, `summary` (`5 to add, 1 to change, 1 renamed, 1 refused, 1 skipped`, the nought counts left out; `nothing` when all are) and `rows` in the file's order:

| Field |  |
|---|---|
| `line` | the line the row starts on (the header is line 1) |
| `name` | the name in the file |
| `renamed` | the MitCad name, when the file's cannot be used |
| `action` |  |
| `changes` | of a `change`: `expression`, `unit`, `limits`, `comment`, `favorite` |
| `expression`, `unit` | after the import (the file's for a refused or skipped row) |
| `value`, `text` | after the whole import (mm or rad; `"35 mm"`; the limited value), not for a refused or skipped row; a text parameter has only `text`, its text |
| `limits` | `min`, `max`, `step` (as written, or null) and `strict` after the import (the file's for a refused row); left out when there are none |
| `limited` | `min`, `max` or `step`: the limit that changed the value after the import; left out when none did |
| `from_value` | true when the `value` column was used |
| `reason` | why the row is refused or skipped, or why its expression was not used |
| `notes` | what else stayed (`a model parameter keeps its unit mm, its comment`) |
