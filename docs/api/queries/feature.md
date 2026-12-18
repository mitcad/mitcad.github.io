# `feature`

Gives one feature: its name, type, status, errors, warnings and notices, its visibility and its definition.

A query of [Queries](../topics/queries.md). Asked as `{"query": "feature", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "feature",
  "uid": "F4"
}
```

## Result

`uid`, `name`, `type`, `suppressed`, `status`, `error` (only a failure), `level`, `notices` (when any), `visible`, `visible_set`, `warnings` (when any; also as notices), `import` (the import note, when any), `missing_profiles` (when any: the `profiles` references of its definition that no region of their sketch shares a curve with any more, `{"sketch", "region"}`; an edit panel leaves them out), `def` (parameters by name)

Answer: `name` given: that feature (of `type` when given); else the last feature before the timeline marker (of `type`): `uid`, `name`, `type`, `suppressed`, `status`, `error`, `rolled_back`, `operation` and `extent` where its definition has them, `def` (its definition with the parameters' values, mm and radians, in place of their names, cut to what a lesson checks, numbers, booleans, words of at most 64 characters without spaces or path separators, and the objects and lists of at most 64 of them, four levels deep; no field whose name has the word name, path, file, url, source, link or text)

## Also described in

- [Values](../topics/values.md)
- [Feature definitions](../topics/feature-definitions.md)
- [Feature definitions › Profile references after a sketch change](../topics/feature-definitions.md#profile-references-after-a-sketch-change)
- [Feature definitions › box, cylinder, cone, sphere, torus](../topics/feature-definitions.md#box-cylinder-cone-sphere-torus)
- [Commands](../topics/commands.md)
- [Commands › Timeline and parameters › Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)
- [Sketch commands](../topics/sketch-commands.md)
- [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries)
- [Saving a component as a design](../topics/saving-a-component-as-a-design.md)
- [Joints](../topics/joints.md)
- [Import and export › STEP assemblies as components](../topics/import-and-export.md#step-assemblies-as-components)
- [Import and export › Base features from shapes](../topics/import-and-export.md#base-features-from-shapes)
- [Import and export › FreeCAD import (.FCStd)](../topics/import-and-export.md#freecad-import-fcstd)
- [Import and export › .ipt import](../topics/import-and-export.md#ipt-import)
- [Import and export › .rvt import](../topics/import-and-export.md#rvt-import)
- [Import and export › The import's outcomes on the timeline](../topics/import-and-export.md#the-imports-outcomes-on-the-timeline)
- [Move to User Parameters: a model parameter of a feature or a sketch › `move_to_user_parameters`](../topics/move-to-user-parameters-a-model-parameter-of-a-feature-or-a-sketch.md#move_to_user_parameters)
- [A hole's number of holes](../topics/a-holes-number-of-holes.md)
- [Punch](../topics/punch.md)
- [Reference Faces and Reference Edges](../topics/reference-faces-and-reference-edges.md)
