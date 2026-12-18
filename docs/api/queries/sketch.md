# `sketch`

Gives a sketch: its plane and frame, its points, curves and texts, its constraints and dimensions, whether it is solved and its degrees of freedom.

A query of [Sketch queries](../topics/sketch-queries.md). Asked as `{"query": "sketch", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "sketch",
  "uid": "F1"
}
```

## Result

the sketch's definition with its last solve: `uid`, `name`, `plane`, `frame`, `solved`, `error`, `warnings`, `entities` with solved geometry, `constraints`, `dimensions`, `texts`, `patterns`, `offsets`, `regions`, `dof`, `fully_constrained`, `redundant`, `conflicts`, `order`, `steps` and more; see [The sketch query](../topics/sketch-queries.md#the-sketch-query)

## Also described in

- [Commands › Timeline and parameters › Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)
- [Failed features in command results](../topics/failed-features-in-command-results.md)
- [Queries](../topics/queries.md)
- [Scripts](../topics/scripts.md)
- [References between the entries of a command array](../topics/references-between-the-entries-of-a-command-array.md)
- [Errors](../topics/errors.md)
- [Notices](../topics/notices.md)
- [Design policy](../topics/design-policy.md)
- [Files and version history › Comparison of versions](../topics/files-and-version-history.md#comparison-of-versions)
- [Parameters › Parameter limits](../topics/parameters.md#parameter-limits)
- [Parameters › Text parameters](../topics/parameters.md#text-parameters)
- [Parameter commands and queries › Parameters by model location](../topics/parameter-commands-and-queries.md#parameters-by-model-location)
- [Feature definitions › sketch › Projections stored in a sketch](../topics/feature-definitions.md#projections-stored-in-a-sketch)
- [Feature definitions › sketch › Texts of a sketch](../topics/feature-definitions.md#texts-of-a-sketch)
- [Feature definitions › sketch › Offsets of a sketch](../topics/feature-definitions.md#offsets-of-a-sketch)
- [Sketch-wide behaviour › The sketch's axes and origin as entities](../topics/sketch-wide-behaviour.md#the-sketchs-axes-and-origin-as-entities)
- [Sketch-wide behaviour › The order of a sketch's items](../topics/sketch-wide-behaviour.md#the-order-of-a-sketchs-items)
- [Sketch-wide behaviour › The work steps of a sketch](../topics/sketch-wide-behaviour.md#the-work-steps-of-a-sketch)
- [Sketch-wide behaviour › The closed loop of a sketch curve](../topics/sketch-wide-behaviour.md#the-closed-loop-of-a-sketch-curve)
- [Sketch-wide behaviour › A sketch's curves in an IGES file](../topics/sketch-wide-behaviour.md#a-sketchs-curves-in-an-iges-file)
