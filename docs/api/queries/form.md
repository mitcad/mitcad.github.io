# `form`

Gives a form: the published parameters as fields in sections by group, with labels, help, widgets, allowed values, whether each is shown, the rows and the problems; of the design, of an inserted component in its values, or of a library's component before it is inserted.

A query of [Queries](../topics/queries.md). Asked as `{"query": "form", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "form"
}
```

## Result

the design's form: `fields`, `sections`, `rows`, `row`, `problems` (Parameter forms)

the source's form in the component's values: a bound field is `driven` with `bound` and `parameter`; `parameters`, `config`, `row`, `designation`, `error`, `variants`

the form before it is inserted, with `moves`, `refused`, `library`, `rev`, `component`; nothing changes

## Refusals and errors

- the form before it is inserted, with `moves`, `refused`, `library`, `rev`, `component`; nothing changes

## Also described in

- [Knurls](../topics/knurls.md)
- [Which components have options](../topics/which-components-have-options.md)
- [Punch](../topics/punch.md)
- [Thread undercuts from public tables](../topics/thread-undercuts-from-public-tables.md)
- [Punch: forms of components and vertices as points](../topics/punch-forms-of-components-and-vertices-as-points.md)
- [Curve Through Points](../topics/curve-through-points.md)
- [Files and version history › Comparison of versions](../topics/files-and-version-history.md#comparison-of-versions)
- [Configurations: options, rows and rules › Rules](../topics/configurations-options-rows-and-rules.md#rules)
- [Forms from imported cages](../topics/forms-from-imported-cages.md)
- [Form: subdivision surfaces from a control cage: `form` and `form.*`](../topics/form-subdivision-surfaces-from-a-control-cage-form-and-form.md)
- [Typed parameters and parameter forms](../topics/typed-parameters-and-parameter-forms.md)
- [Turn Threading from the thread table and the picked face](../topics/turn-threading-from-the-thread-table-and-the-picked-face.md)
