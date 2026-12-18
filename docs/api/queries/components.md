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

`active`; `design_preset` (`hybrid`, `assembly`, `part` or null, Design presets of new and closed designs); `components` (the root first): `uid`, `name`, `created_by`, `link` (path), `library` (a library part's record, or null), `features`, `bodies`, `occurrences` (count), `policy` (Design policy); `occurrences`: the tree from the root, each `uid`, `name`, `path`, `component`, `transform` (rows, in the parent, at the marker), `world` (4x4 into the design; inside a flexible occurrence where it is for that one), `grounded`, `visible`, `children`; a flexible occurrence also `flexible` and `joint_values` ([Flexible subassemblies](../topics/joints.md#flexible-subassemblies))

a component with options whose source keeps values per occurrence: `per_occurrence` ({parameter: text}); one with variants: `variants` (`name`, the Browser entry's; `components`, the family in the design's order)

## In the reference

- Design file (version 2 and later), when there are components: `root_component` (the root's name when renamed), `components` (`uid`, `name`, `created_by`, `link`), `occurrences` (`uid`, `component`, `parent`, `number`, `transform` rows unless the identity, `grounded`, `"visible": false`), `active_component`, and a feature's `component` when it is not the root. Files without them load with every feature in the root component.

## Also described in

- [Commands › Visibility and display › Transparent bodies and occurrences](../topics/commands.md#transparent-bodies-and-occurrences)
- [Queries](../topics/queries.md)
- [Queries › Analysis queries](../topics/queries.md#analysis-queries)
- [Queries › Physical Properties' extent](../topics/queries.md#physical-properties-extent)
- [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries)
- [Joints › Flexible subassemblies](../topics/joints.md#flexible-subassemblies)
- [Import and export › STEP assemblies as components](../topics/import-and-export.md#step-assemblies-as-components)
- [Import and export › .f3d import with the timeline](../topics/import-and-export.md#f3d-import-with-the-timeline)
- [Import and export › .f3d import with the timeline › Components of other documents](../topics/import-and-export.md#components-of-other-documents)
- [Import and export › FreeCAD import (.FCStd)](../topics/import-and-export.md#freecad-import-fcstd)
- [Import and export › .iam import](../topics/import-and-export.md#iam-import)
- [Import and export › IFC import](../topics/import-and-export.md#ifc-import)
- [Import and export › .dwg import](../topics/import-and-export.md#dwg-import)
- [Import and export › .3dm import](../topics/import-and-export.md#3dm-import)
- [Import and export › glTF import](../topics/import-and-export.md#gltf-import)
- [Import and export › .serp import](../topics/import-and-export.md#serp-import)
- [Import and export › 3MF import](../topics/import-and-export.md#3mf-import)
- [Which components have options](../topics/which-components-have-options.md)
- [Mirror of Components about the centre of the contents](../topics/mirror-of-components-about-the-centre-of-the-contents.md)
- [Board texts and curves, Board Options](../topics/board-texts-and-curves-board-options.md)
