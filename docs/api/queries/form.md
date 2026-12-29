# `form`

Gives a form: the published parameters as fields in sections by group, with labels, help, widgets, allowed values, whether each is shown, the rows and the problems; of the design (also with values to try), of an inserted component in its values, or of a library's component before it is inserted.

A query of [Queries](../topics/queries.md). Asked as `{"query": "form", …}`.

## Fields

none: the design's own form; or `values` alone: the design's own form with these values tried, as the `configure` command takes them (`null`: the formula back); or `component` (or `occurrence`): an inserted component's, with optional `parameters` (values to try, as `set_component_parameters` takes them; null: the row's value) and `config` (a row of its source to try instead of its own); or `library` and `values` (as `insert_component`'s `parameters`): a library part's before it is inserted ([Options of inserted components](../topics/options-of-inserted-components.md))

## Example

```json
{
  "component": "C3",
  "query": "form"
}
```

## Result

the design's form: `fields`, `sections`, `rows`, `row`, `problems` ([Parameter forms](../topics/parameters.md#typed-parameters-and-parameter-forms)); with `values` the form they would give, with the cascade's `moves` and `refused` (the rule that refuses them, or null) as `configure` answers them, without computing the design; a component's: the source's form in the component's values, a bound field `driven` with `bound` and `parameter`, and `parameters`, `config`, `row`, `designation`, `error`, `variants`; a library part's: the form with `moves`, `refused`, `library`, `rev`, `component`. Nothing changes

## Refusals and errors

- the design's form: `fields`, `sections`, `rows`, `row`, `problems` ([Parameter forms](../topics/parameters.md#typed-parameters-and-parameter-forms)); with `values` the form they would give, with the cascade's `moves` and `refused` (the rule that refuses them, or null) as `configure` answers them, without computing the design; a component's: the source's form in the component's values, a bound field `driven` with `bound` and `parameter`, and `parameters`, `config`, `row`, `designation`, `error`, `variants`; a library part's: the form with `moves`, `refused`, `library`, `rev`, `component`.

## Also described in

- [Files and version history › Comparison of versions](../topics/files-and-version-history.md#comparison-of-versions)
- [MitCad Cloud: links to a library's component](../topics/mitcad-cloud-links-to-a-librarys-component.md)
- [Parameters › Typed parameters and parameter forms](../topics/parameters.md#typed-parameters-and-parameter-forms)
- [Configurations: options, rows and rules › Rules](../topics/configurations-options-rows-and-rules.md#rules)
- [Options of inserted components](../topics/options-of-inserted-components.md)
- [Options of inserted components › Which components have options](../topics/options-of-inserted-components.md#which-components-have-options)
- [Feature definitions › curve_through_points](../topics/feature-definitions.md#curve_through_points)
- [Bodies › Designs without bodies linked for their sketches and construction geometry](../topics/bodies.md#designs-without-bodies-linked-for-their-sketches-and-construction-geometry)
- [Feature definitions › knurl](../topics/feature-definitions.md#knurl)
- [Feature definitions › form › Form commands](../topics/feature-definitions.md#form-commands)
- [Feature definitions › form › Forms from kept control cages](../topics/feature-definitions.md#forms-from-kept-control-cages)
- [Form: one edit that turns and moves](../topics/form-one-edit-that-turns-and-moves.md)
- [Form: an edge or loop slid over the faces beside it](../topics/form-an-edge-or-loop-slid-over-the-faces-beside-it.md)
- [Feature definitions › thread › Thread undercuts from public tables](../topics/feature-definitions.md#thread-undercuts-from-public-tables)
- [Turn Threading from the thread table and the picked face](../topics/turn-threading-from-the-thread-table-and-the-picked-face.md)
- [Feature definitions › sheet_punch](../topics/feature-definitions.md#sheet_punch)
- [Queries › flat_pattern](../topics/queries.md#flat_pattern)
- [Components and occurrences › Component commands and queries › Options of inserted components in the components query](../topics/components-and-occurrences.md#options-of-inserted-components-in-the-components-query)
- [Order lists](../topics/order-lists.md)
- [Modeled Threads of a library component](../topics/modeled-threads-of-a-library-component.md)
