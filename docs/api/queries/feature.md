# `feature`

Gives one feature: its name, type, status, errors, warnings and notices, its visibility and its definition.

A query of [Queries](../topics/queries.md). Asked as `{"query": "feature", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  |  |
| `brief` |  |  |  | no | (optional, false: a sketch's `def` without what it draws, see A sketch's brief definition; a base feature's without its bodies' geometry data and control cages, see A base feature's brief… |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "brief": true,
  "query": "feature",
  "uid": "F1"
}
```

```json
{
  "query": "feature",
  "uid": "F4"
}
```

```json
{
  "query": "feature",
  "uid": "F12"
}
```

## Result

`uid`, `name`, `type`, `suppressed`, `status`, `error` (only a failure), `level`, `notices` (when any), `visible`, `visible_set`, `folder` (a sketch's or construction feature's, when [in one](../topics/folders-of-sketches-and-construction.md)), `warnings` (when any; also as notices), `import` (the import note, when any), `missing_profiles` (when any: the `profiles` references of its definition that no region of their sketch shares a curve with any more, `{"sketch", "region"}`; an edit panel leaves them out), `def` (parameters by name)

## Also described in

- [Values](../topics/values.md)
- [Bindings: values from expressions](../topics/bindings-values-from-expressions.md)
- [Feature definitions](../topics/feature-definitions.md)
- [Commands](../topics/commands.md)
- [Commands › Timeline and parameters › Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)
- [Auto Fix](../topics/auto-fix.md)
- [Errors: message, places and detail](../topics/errors-message-places-and-detail.md)
- [Errors](../topics/errors.md)
- [Notices](../topics/notices.md)
- [Design policy](../topics/design-policy.md)
- [Dependencies of a design object](../topics/dependencies-of-a-design-object.md)
- [A sketch's brief definition](../topics/a-sketchs-brief-definition.md)
- [A base feature's brief definition](../topics/a-base-features-brief-definition.md)
- [Parameters › Parameter limits](../topics/parameters.md#parameter-limits)
- [Parameter commands and queries › Move to User Parameters](../topics/parameter-commands-and-queries.md#move-to-user-parameters)
- [Parameter commands and queries › Parameters by model location](../topics/parameter-commands-and-queries.md#parameters-by-model-location)
- [Parameter commands and queries › A parameter's range tried on a copy](../topics/parameter-commands-and-queries.md#a-parameters-range-tried-on-a-copy)
- [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files)
- [Sketch queries › The sketch query](../topics/sketch-queries.md#the-sketch-query)
- [A sketch's plane, read alone](../topics/a-sketchs-plane-read-alone.md)
