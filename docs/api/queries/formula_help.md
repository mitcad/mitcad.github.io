# `formula_help`

Helps write an expression: the supported functions with their arguments, the argument the cursor is in and the value of the selected part. It never changes the expression or the parameters.

A query of [Formula assistance](../topics/formula-assistance.md). Asked as `{"query": "formula_help", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "cursor": 6,
  "expression": "FLOOR(length / pitch)",
  "kind": "unitless",
  "query": "formula_help",
  "selection_end": 20
}
```

## Refusals and errors

- For the formula editor's colors and completion the response also has `units`, the unit names a value may take (`mm`, `deg`, `in`, …), and `tokens`, the formula's pieces in order, `{kind, start, end}` with UTF-8 byte ranges (white space is in none), from the parser's own tokenizer: `number`, `unit`, `name` (a parameter of the design), `unknown` (a name no parameter has, or a table the design has none of), `local` (a name a `LET` binds), `table` and `column` (`Screws.dk`), `function`, `keyword` (`LET`, `PI`, `E`), `operator` (also the `.` of a column), `bracket`, `separator` (`;`, `,`), `text` (quoted, also one not closed yet) and `error` (a character the tokenizer refuses, a name after a value that is no unit, an unknown function).
- An unfinished or wrong formula keeps its pieces: after a refused character the rest is cut again.

## In the reference

`formula_help` is a read-only query for expression fields and larger editors:

```json
{"query":"formula_help","expression":"FLOOR(length / pitch)","cursor":6,"selection_end":20,"kind":"unitless"}
```

`cursor` and optional `selection_end` are UTF-8 byte positions. `kind` accepts `length` (default), `angle`, `unitless` and `text` (`result` is then `{"text": …}` and no selection is inspected); optional `parameter` evaluates in that existing parameter's unit. The response always contains `functions`, the supported function catalog with argument labels, descriptions and examples. An unfinished call can return `signature` with its current zero-based argument. A complete formula returns `result`; `selection` describes the smallest AST node containing the cursor or selection, its byte range and evaluated text. It retains lexical `LET` bindings and reports actual dimensions rather than promoting a selected ratio to the field's length unit. Errors include a message and source range. The query never changes the formula, parameters or limits.

For the formula editor's colors and completion the response also has `units`, the unit names a value may take (`mm`, `deg`, `in`, …), and `tokens`, the formula's pieces in order, `{kind, start, end}` with UTF-8 byte ranges (white space is in none), from the parser's own tokenizer: `number`, `unit`, `name` (a parameter of the design), `unknown` (a name no parameter has, or a table the design has none of), `local` (a name a `LET` binds), `table` and `column` (`Screws.dk`), `function`, `keyword` (`LET`, `PI`, `E`), `operator` (also the `.` of a column), `bracket`, `separator` (`;`, `,`), `text` (quoted, also one not closed yet) and `error` (a character the tokenizer refuses, a name after a value that is no unit, an unknown function). An unfinished or wrong formula keeps its pieces: after a refused character the rest is cut again. With `"tokens_only": true` the response is only `{"tokens": […]}` (nothing is evaluated), for coloring the text on each key.

The editor's templates are ordinary expression text. Limits continue to use `set_parameter` with `min`, `max`, `step` and `strict`; setting a formula and its limits together remains one undoable parameter command.

An equation curve's formula gives `variable` (`x`, `t`) and optionally `variable_value` (1 when left out): the variable's tokens are `local`, and the formula is evaluated as the curve evaluates it (see [Equation curves in a sketch](../topics/equation-curves-in-a-sketch.md)). `variable_unit` (`length` or `angle`) makes the variable that quantity, `variable_value` in the design's length or angle unit.

## Also described in

- [Tables](../topics/tables.md)
- [Refused expressions in words](../topics/refused-expressions-in-words.md)
- [Equation curves in a sketch](../topics/equation-curves-in-a-sketch.md)
- [Equation curves in a sketch › Equation curve variables with a unit](../topics/equation-curves-in-a-sketch.md#equation-curve-variables-with-a-unit)
