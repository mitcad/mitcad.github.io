# `components`

Lists the components, the root first, with their features, bodies, occurrences, links and design policies, and names the active one.

A query of [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries). Asked as `{"query": "components", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "components"
}
```

## Result

`active`; `design_preset` (`hybrid`, `assembly`, `part` or null, [Design presets of new and closed designs](../topics/design-policy.md#design-presets-of-new-and-closed-designs)); `components` (the root first): `uid`, `name`, `created_by`, `link` (path), `library` (a library part's record, or null), `features`, `bodies`, `occurrences` (count), `policy` ([Design policy](../topics/design-policy.md)), and where they apply `color` (the chosen palette slot, left out for the automatic color, [A component's chosen color](../topics/components-and-occurrences.md#a-components-chosen-color)), `has_options` (true: options to change, [Options of inserted components in the components query](../topics/components-and-occurrences.md#options-of-inserted-components-in-the-components-query)), `per_occurrence` ({parameter: text}: a component with options whose source keeps values per occurrence), `variants` (a component with variants: `name`, the Browser entry's; `components`, the family in the design's order), `link_options` (`config`, `parameters`, `row`, `closed`, `error`: [A design without components linked in a row says its row](../topics/inserting-designs-as-components.md#a-design-without-components-linked-in-a-row-says-its-row)); `occurrences`: the tree from the root, each `uid`, `name`, `path`, `component`, `transform` (rows, in the parent, at the marker), `world` (4x4 into the design; inside a flexible occurrence where it is for that one), `grounded`, `visible`, `children`; where they apply `folder` ([Folders of a component's occurrences](../topics/folders-and-order-of-occurrences.md#folders-of-a-components-occurrences)), `machined` ([Assembly cuts](../topics/assembly-cuts.md)), `visible_when`, `dependencies` and `warnings` (a visibility that follows a condition, [Bindings](../topics/bindings-values-from-expressions.md)); a flexible occurrence also `flexible` and `joint_values` ([Flexible subassemblies](../topics/flexible-subassemblies.md))

## Also described in

- [Bindings: values from expressions](../topics/bindings-values-from-expressions.md)
- [Names by formulas](../topics/names-by-formulas.md)
- [Discard History](../topics/discard-history.md)
- [Queries](../topics/queries.md)
- [Design policy](../topics/design-policy.md)
- [Design policy › Design presets of new and closed designs](../topics/design-policy.md#design-presets-of-new-and-closed-designs)
- [Files and version history › Comparison of versions](../topics/files-and-version-history.md#comparison-of-versions)
- [Options of inserted components](../topics/options-of-inserted-components.md)
- [Options of inserted components › Which components have options](../topics/options-of-inserted-components.md#which-components-have-options)
- [Measure › Selections by names and as entities](../topics/measure.md#selections-by-names-and-as-entities)
- [Physical Properties](../topics/physical-properties.md)
- [Physical Properties › Placed bodies, boxes and topology](../topics/physical-properties.md#placed-bodies-boxes-and-topology)
- [Feature definitions › Patterns of components](../topics/feature-definitions.md#patterns-of-components)
- [Feature definitions › combine › Joins that touch only another component's body](../topics/feature-definitions.md#joins-that-touch-only-another-components-body)
- [Feature definitions › patch › Patterns and mirrors of a Patch or a Boundary Surface](../topics/feature-definitions.md#patterns-and-mirrors-of-a-patch-or-a-boundary-surface)
- [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries)
- [Components and occurrences › Component commands and queries › Undo steps, visibility and the design file](../topics/components-and-occurrences.md#undo-steps-visibility-and-the-design-file)
- [Components and occurrences › A component's chosen color](../topics/components-and-occurrences.md#a-components-chosen-color)
- [Inserting designs as components › A design without components linked in a row says its row](../topics/inserting-designs-as-components.md#a-design-without-components-linked-in-a-row-says-its-row)
- [Folders and order of occurrences › Folders of a component's occurrences](../topics/folders-and-order-of-occurrences.md#folders-of-a-components-occurrences)
