# Parameter commands and queries

## Move to User Parameters

| Command | Fields | Result |
|---|---|---|
| `move_to_user_parameters` | `names`: model parameters (kind `model` in the `parameters` query) | `user_parameters`: for each moved parameter its `name`, the `feature` that owned it (uid) with its `feature_name` (absent for a model parameter no feature owned) and the `slot` of that feature that uses it (`extent.distance`; empty when none does); one undo step `Move depth to User Parameters` (`Move 2 Parameters to User Parameters`) |

```json
{"cmd": "move_to_user_parameters", "names": ["depth", "ring_od"]}
```

Moves any model parameter, a feature's or a sketch dimension's, to the user parameters as it is. A sketch dimension's own parameter also moves with `sketch.set_dimension` and its bare name; a feature's value has only this command (`edit_feature` with the bare own name leaves the slot as it is; [Values](../topics/values.md)).

- Each parameter becomes a user parameter, in no group, with its name, expression, value, unit, limits and comment; its feature or sketch goes on using it (features refer to parameters by id), by its name as a user parameter, so nothing recomputes and the shape stays as it is. Expressions, configurations, bindings and comments that name it keep it. The result is what `sketch.set_dimension` with the bare own name makes of a dimension's parameter.
- A name given twice counts once.
- Refused, with nothing moved, in words: an unknown name; a user parameter (`gap is a user parameter already`); a measured value (a driven dimension's reference, a bound length's, a measured parameter's: `… is a value the design measures, not one it is given: only a value that is set can be a user parameter`); a parameter more than one value uses, two slots of its feature (two dimensions of a sketch) or another feature's value as well (`depth is used by more than one value (Extrude1; Extrude2): only a parameter that one value uses moves to User Parameters`, a feature using it in several values as `Sketch1: 2 values`); an empty list.
- The application runs it from the context menu of a model parameter's row in Edit Parameters (app/COMMANDS.md, "Edit Parameters: Move to User Parameters").

## Where Used of a parameter

| Query | Fields | Result |
|---|---|---|
| `parameter_uses` | `name` (the parameter), or without it `expression` (a field's value) and `own` (the field's own parameter), both optional | for `name`: `{name, kind, expression, uses}`; without it: `{parameters}`, the parameters the value refers to that the design has, each once in order of first appearance, `own` last when the design has it (none for neither, or for a value that does not parse). Read-only: no undo step, no recompute |

Every use of one parameter in the design, to see what it controls before changing it: a user parameter, a feature's or a dimension's model parameter (automatic as `d4` or named), or a driven dimension's reference parameter. Each use is an object with `kind`, `direct` and `via`:

- `dimension`: a sketch dimension's value; `field` is the dimension's kind in words (`length`, `horizontal distance`, `radius`);
- `field`: a feature's field (a sketch's pattern, offset, text or conic value too); `field` in words, its last part of the definition without ids (`distance`, `taper angle`, `pattern spacing`);
- `formula`: the formula of another parameter that reaches it (a user parameter, also one a field holds directly); a field's own parameter has none, its formula is that field's value;
- `other`: another stored use, in `text` as the model names it when it refuses a delete (`the CAM setup Setup 1`, `the nest Nest 1`, `the cut sheet CutSheet1`, `the suppression of Extrude2`, `the condition of the field Hole_size`, `the name of the component Panel Oak`, `an Equation Curve of Sketch1`, `EquationCurve1`, `the option Length of slide`, `the explode view Explode1`, `a sketch dimension of the drawing Drawing1`, `a dimensional constraint of the drawing Drawing1`, `the rule Rule1`, `the configurations`).

A `dimension` or `field` use has `owner` (the feature's name), `owner_type`, `slot` (its place in the definition, for agents and logs: `extent.distance`, `dimensions[k3].length`), `parameter` (the parameter the field holds), `own` (true when that is the feature's own parameter) and `expression`: the field's value, its own parameter's formula, or the name of the parameter it holds directly. A `formula` use has `parameter` and `expression`, and `owner` and `owner_type` when a feature owns the parameter. `suppressed` is true for a suppressed feature's use. `component` is the name of the owner's component when that is not the design's root (`"component": "Bracket"`); a use in the root has none. `field` is the field in English words for agents and logs (`distance`, `taper angle`, `pattern spacing`); a second side's field says so (`distance of side 2` for an Extrude's `extent.side2.distance`, `thickness of side 2` for `thin.side2.thickness`), apart from the first side's. The application words the field from `slot` in the interface language.

`direct` is true when the use refers to the inspected parameter itself; otherwise `via` names the parameters between them, from the inspected one outwards: with `depth = width / 2` and an Extrude whose distance is `depth`, the extrusion's distance is a use of `width` with `via` `["depth"]`, and `depth`'s formula is a direct use. Each parameter is reached once, by its shortest chain of formulas. A driven dimension's own reference parameter is no use of it. The order: the dimensions and fields in timeline order, then the formulas, then the other uses.

```json
{"query": "parameter_uses", "name": "width"}
{"query": "parameter_uses", "expression": "width + gap", "own": "d4"}
```

An unknown name is refused (`unknown parameter w`); an unused parameter has an empty `uses`. The application's **Where Used…** shows the answer (app/COMMANDS.md, "Where Used of a parameter").

## Parameters by model location

| Query | Fields | Result |
|---|---|---|
| `parameter_locations` |  | `{parameters}`: one per parameter in the parameters' order, `{name, references}`. Read-only: no undo step, no recompute |

Every parameter's direct references at once, each dimension's and field's with the model paths it is in, to follow shared parameters through a design from a place of the model or from a parameter: Edit Parameters' two grouped views (app/COMMANDS.md, "Parameters grouped by model location or by name") are built from one answer.

A reference is a `parameter_uses` use ([Where Used of a parameter](../topics/parameter-commands-and-queries.md#where-used-of-a-parameter)) without `direct` and `via`, every one being direct: `kind` (`dimension`, `field`, `formula`, `other`), and as there `owner`, `owner_type`, `component`, `field`, `slot`, `parameter`, `own`, `expression`, `suppressed` and `text`; with `paths`, empty for a formula and another use. A field's own parameter (`d4` of an Extrude's distance, a driven dimension's measured value) has its own place as a reference (`own` true), and the parameters its formula refers to have the same place; a parameter held directly by a field has it too. A parameter nothing refers to has no reference. The references: the dimensions and fields in timeline order, then the other parameters' formulas, then the other stored uses.

A path is the list of its places from child to parent, each `{kind, uid, name, occurrence, feature}`:

- `sketch`: the sketch whose dimension or value it is, or the sketch a feature uses (one path per sketch the feature uses);
- `feature`: the feature whose field it is, or each feature (not a sketch) that uses the sketch (one path each);
- `body`: each body at the marker the feature made or changed (one path each), `feature` its creating feature;
- `component`: the occurrences of the component the body (else the feature or sketch) is in, from its own up to the one placed in the root, `uid` the occurrence's component and `name` the occurrence's (`Peg:1`); a component placed twice gives two paths, told apart by their occurrences even when the names match; a component placed nowhere is one place with its own name and no occurrence.

Places that do not apply are left out: a feature without a sketch starts with the feature, a sketch no feature uses has no feature, a feature with no body at the marker (a construction plane, one after the marker or suppressed) has none, and a place in the root has no component. `occurrence` is the placement a place is seen in (`O1/O3`, empty in the root): a sketch's, feature's and body's the occurrence of its component on this path, a component's its own. `feature` is the timeline's feature: a sketch's or a feature's own uid, a body's creating feature; none for a component.

```json
{"query": "parameter_locations"}
→ {"parameters": [{"name": "width", "references": [
     {"kind": "dimension", "owner": "Sketch1", "owner_type": "sketch",
      "field": "length", "slot": "dimensions[k3].length", "parameter": "d1",
      "own": true, "expression": "width", "component": "Peg",
      "paths": [[{"kind": "sketch", "uid": "F1", "name": "Sketch1", "occurrence": "O1/O2", "feature": "F1"},
                 {"kind": "feature", "uid": "F2", "name": "Extrude1", "occurrence": "O1/O2", "feature": "F2"},
                 {"kind": "body", "uid": "F2.b0", "name": "Pin", "occurrence": "O1/O2", "feature": "F2"},
                 {"kind": "component", "uid": "C2", "name": "Peg:1", "occurrence": "O1/O2"},
                 {"kind": "component", "uid": "C1", "name": "Asm:1", "occurrence": "O1"}]]},
     {"kind": "formula", "parameter": "depth", "expression": "width / 2", "paths": []}]},
   {"name": "free", "references": []}]}
```

## A parameter's range tried on a copy

| Query | Fields | Result |
|---|---|---|
| `parameter_range` | `parameter` (name); optional `values` (1 to 50 numbers in mm, radians or plain numbers, as `set_parameter`'s `value`) or `steps` (2 to 50 values evenly from its min to its max, both included; 2 when neither is given), `time_limit_s` (1 to 600 seconds for all values together, default 30) | `parameter`; `current` (`value`, `text`, `body_count`, `bodies`, `failed_features`, `feature_warnings`); `values`, one per value: `value`, `text`, then `changed`, `body_count`, `body_count_change`, `bodies` (`uid`, `name`, `volume`, `bbox` {`min`, `max`}, and `volume_change` and `bbox_change` {`min`, `max`} against the same body at the current value, or `new`; `changed`), `removed_bodies` (`uid`, `name`), `failed_features` (`feature`, `name`, `error`, `new` when it does not fail at the current value), `new_warnings` (`feature`, `name`, `warning` as the feature gives it, `message` as a person reads it), `applied`, `applied_text` and `limited` when the limits held the parameter at another value; or `error` when `set_parameter` refused the value; or `timed_out`; `timing_ms` each; `timed_out`, `timing_ms` and `time_limit_s` of the whole query; changes nothing |

```json
{"query": "parameter_range", "parameter": "HoleOffset", "steps": 3}
```

Evaluates the design at values of one parameter, by default its min and its max ([Parameter limits](../topics/parameters.md#parameter-limits)), without changing the document: each value is set with `set_parameter` on a copy of the document that recomputes from its cached results, and the answer compares the design there with the design at the current value. The document, its undo history, its results and its revision stay as they were. One parameter at a time.

- A value is set as `set_parameter`'s `value` sets it: limits that are not strict hold it at the min, the max or the step (`applied`, `limited`), a strict limit refuses it (`error`), and the configurations' rules follow it.
- `changed` is true when the body count differs, a body is new or gone, a volume differs by more than a millionth of it, a box corner moves more than 0.000 001 mm, a feature fails or stops failing, or a feature warns of something it does not warn of at the current value (a region found as two regions after a sketch change, `region r{…} found as r{…} + r{…} after a change in Sketch1`). Bodies are those at the timeline marker, in their component's coordinates, as the `bodies` query gives them; without measurements from the geometry kernel a body has no `volume`.
- The time limit covers all values: a value whose recompute is still running when it passes is stopped and, with the values after it, has `timed_out` instead of a result; what was evaluated before is kept in the answer. A cancel of the document's running job rejects the query.
- A text parameter, an unknown name, a parameter without the min or the max (when no `values` are given), `values` and `steps` together, and a time limit out of its range refuse the query.

## Parameters as CSV

The parameters are exported to and imported from CSV. The CSV is the text of the query or the command: the application reads and writes the file.

| Query | Fields | Result |
|---|---|---|
| `parameters_csv` | `kinds` (optional: a list of `user`, `model`, `reference` and `linked`; only the parameters of these kinds, all when left out) | `csv`: MitCad's table of the parameters, `parameters`: the number of rows written; with `kinds` also `use_left_out`: how many of the written parameters use, in their expression or limits, a parameter the table leaves out |
| `parameters_csv_preview` | `csv` | what `import_parameters_csv` would do (the answer below); nothing changes |

| Command | Fields | Result |
|---|---|---|
| `import_parameters_csv` | `csv`: MitCad's table or the `.f3d` application's parameter table | what it did, as the preview, and `moves` (the configuration options the [cascade](../topics/configurations-options-rows-and-rules.md#the-cascade) moved; left out when there are none); one undo step `Import Parameters`, none when nothing changes |

Both formats are UTF-8 (a byte order mark is skipped) with RFC 4180 quoting: a field with a comma, a quote, `;`, a line break or leading or trailing space is quoted, a quote in it doubled. Numbers have decimal points. MitCad writes CRLF after each row and reads any line break. A header with semicolons and no comma is read with `;` between fields. Columns are found by their names in the header (any case, any order); `name` and `expression` are needed, the others are optional.

- **MitCad's table**, header `name,kind,unit,expression,value,comment,favorite,min,max,step,strict`: one row per parameter in creation order, its kind (`user`, `model`, `reference`, `linked`), its unit as the `parameters` query gives it (`""` for unitless, `Text` for a [text parameter](../topics/parameters.md#text-parameters), whose value column is its text as it is), its expression, its value as a number in its unit (the shortest decimal that gives the value back: `12.5`, `90` for `90 deg`; the limited value), its comment, `true` or `false` for a favourite, and its [limits](../topics/parameters.md#parameter-limits): `min`, `max` and `step` as written (`10`, `count * 20 mm`, `0.5 mm`; empty when not set) and `true` or `false` for `strict`.
- **The parameter table CSV of the `.f3d` application**, header `Name,Unit,Expression,Value,Comments,Favorite` exactly: an empty unit for unitless parameters, `°` for degrees, `Text` for text parameters (with expressions such as `'6qt'`). The import reads it directly; MitCad does not write it. Its expressions are in the language of [Values](../topics/values.md), which reads those of `.f3d` designs.

To take the shared values of one design to another without the parameters of its features, export the user parameters alone:

```json
{"query": "parameters_csv", "kinds": ["user"]}
```

The header, the columns and the rows are those of the whole table, so the import reads the text as any other. A parameter counted in `use_left_out` uses a name the other design may lack (the import then takes its `value`) or have as its own parameter (the import then uses that one).

An import takes the rows as the `.f3d` import takes a design's parameters:

- **Names.** A name MitCad cannot use (a unit such as `mil`, a function, other characters) gets a free one as the `.f3d` import gives it (`mil_1`, `a b` as `a_b`, `2nd` as `p_2nd`), chosen among the table's other names so that importing the same table again finds it; the expressions that use it follow (whole names). A second row of a name and a row without a name are refused.
- **Existing names change, new ones are added** as user parameters (a `model` or `reference` row of a name the design lacks too, noted). A user parameter takes the row's expression, unit, comment and favourite; a new unit is refused where a feature uses the parameter as another kind of value. A model parameter (a feature's) changes only its expression and limits: its unit, comment and favourite stay, and the row notes what it kept. A reference parameter (a driven dimension's) is read-only and has no limits: a row with another expression or with limits is refused. So is a row that changes a [linked skeleton's parameter](../topics/the-user-parameters-of-a-linked-skeleton.md).
- **Limits** ([Parameter limits](../topics/parameters.md#parameter-limits)). The `min`, `max`, `step` and `strict` columns the table has replace the parameter's limits: an empty cell removes that limit, an empty or missing `strict` keeps what the parameter has, and a column the table lacks keeps the parameter's limit (the `.f3d` application's table has none). Their names follow renames as the expressions do. A limit that is wrong (one that does not parse or evaluate, a minimum above the maximum, a step that is not positive, a circular reference) refuses the row with the reason; a strict parameter whose result is outside its limits takes its `value` instead, or is refused. A new value is clamped and snapped as the limits say, and the row's `limited` says which limit took effect.
- **Order.** Rows are taken in dependency order (of their expressions and limits), so an expression or a limit may use a parameter of a later row. Rows in a circular reference, or that use one, take their `value`.
- **The `value` column** is used only where the expression does not evaluate (an unknown name, a wrong unit, a cycle): a number read in the row's unit, or a value with its unit, kept as the expression (`7.5 mm`) with `from_value` and the expression's `reason`. Without a value that evaluates, the row is refused with the reason.
- **Units.** The `unit` column's unit (`mm`, `in`, `deg`, `°`, `""` for unitless, any unit the [Values](../topics/values.md) take); one that does not parse refuses the row. Without a unit column a new parameter gets the unit of its expression's value, as `add_parameter` gives it.
- **Text parameters** (unit `Text`, or kind `text`) are [text parameters](../topics/parameters.md#text-parameters): their expressions are text expressions (`'6qt'`, `'Box ' & GridX`); a `value` cell, used where the expression does not evaluate, is the text itself (`plain words`, kept as `'plain words'`) or a quoted text (`'6qt'`). Without a unit column, a new parameter whose expression gives a text is a text parameter.
- **Configurations.** An import is a change of parameters: the options of the configuration table go through [the cascade](../topics/configurations-options-rows-and-rules.md#the-cascade) after it, in the same undo step.

A table that is not a parameter CSV (no `name` or `expression` column, a quoted field not closed, nothing at all) refuses the query or the command with the reason.

The preview and the import answer: `format` (`mitcad` or `parameter_table`), the counts `added`, `changed`, `renamed` (rows added or changed under a name of MitCad's own), `unchanged`, `refused`, `skipped`, `summary` (`5 to add, 1 to change, 1 renamed, 1 refused, 1 skipped`, the nought counts left out; `nothing` when all are) and `rows` in the file's order:

| Field |  |
|---|---|
| `line` | the line the row starts on (the header is line 1) |
| `name` | the name in the file |
| `renamed` | the MitCad name, when the file's cannot be used |
| `action` | `add`, `change`, `unchanged`, `refuse` or `skip` (no row is skipped: every kind of row is imported or refused; `skip` and `skipped` stay for clients) |
| `changes` | of a `change`: `expression`, `unit`, `limits`, `comment`, `favorite` |
| `expression`, `unit` | after the import (the file's for a refused or skipped row) |
| `value`, `text` | after the whole import (mm or rad; `"35 mm"`; the limited value), not for a refused or skipped row; a text parameter has only `text`, its text |
| `limits` | `min`, `max`, `step` (as written, or null) and `strict` after the import (the file's for a refused row); left out when there are none |
| `limited` | `min`, `max` or `step`: the limit that changed the value after the import; left out when none did |
| `from_value` | true when the `value` column was used |
| `reason` | why the row is refused or skipped, or why its expression was not used |
| `notes` | what else stayed (`a model parameter keeps its unit mm, its comment`) |
