# `sketch`

Gives a sketch: its plane and frame, its points, curves and texts, its constraints and dimensions, whether it is solved and its degrees of freedom.

A query of [Queries](../topics/queries.md). Asked as `{"query": "sketch", …}`.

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

see [Sketch commands](../topics/sketch-commands.md)

Answer: `uid`, `name`, `open`, `plane` (as the sketch's definition has it), `origin` and `normal` (its frame in the design, null when it did not evaluate), `solved`, `error`, `dof`, `fully_constrained` (true when it solved with no degree of freedom left), `dimensions` (`id`, `type`, `value` in mm or radians, `driven`, `parameter`, `active` false for an inactive one), `curves` (the curves that make profiles, counted by type), `construction_curves`, `profiles` (each region's `area`, `centroid`, `perimeter`)

## Refusals and errors

- Refused in words: a command (`cmd`), another query, a field the query does not take, another design, a sketch or feature the design does not have, and `sketch` without `name` while no sketch is open.

## In the reference

Every query may name the design, `"design": "<name>"`, which must be the window's (its file's name, as the bridge's `state` gives it). Refused in words: a command (`cmd`), another query, a field the query does not take, another design, a sketch or feature the design does not have, and `sketch` without `name` while no sketch is open.

## Also described in

- [Feature definitions › sketch](../topics/feature-definitions.md#sketch)
- [Feature definitions › Profile selections](../topics/feature-definitions.md#profile-selections)
- [Commands › Timeline and parameters › Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)
- [Scripts](../topics/scripts.md)
- [Sketch commands](../topics/sketch-commands.md)
- [Sketch commands › Clean Up Stale Projections](../topics/sketch-commands.md#clean-up-stale-projections)
- [Sketch commands › A source edge merged or split](../topics/sketch-commands.md#a-source-edge-merged-or-split)
- [Sketch commands › The face's outline in a sketch on a face](../topics/sketch-commands.md#the-faces-outline-in-a-sketch-on-a-face)
- [Sketch commands › Rounded corners of offsets and partly implied constraints](../topics/sketch-commands.md#rounded-corners-of-offsets-and-partly-implied-constraints)
- [Sketch commands › Conflicting constraints](../topics/sketch-commands.md#conflicting-constraints)
- [Sketch commands › Insert Point on a spline](../topics/sketch-commands.md#insert-point-on-a-spline)
- [Sketch commands › Remove Point on a spline](../topics/sketch-commands.md#remove-point-on-a-spline)
- [Sketch commands › Tangent handles of fit point splines](../topics/sketch-commands.md#tangent-handles-of-fit-point-splines)
- [Sketch commands › Scaling a sketch](../topics/sketch-commands.md#scaling-a-sketch)
- [Sketch commands › Sketches on cylindrical and conical faces](../topics/sketch-commands.md#sketches-on-cylindrical-and-conical-faces)
- [Import and export › Construction geometry in a sketch's DXF](../topics/import-and-export.md#construction-geometry-in-a-sketchs-dxf)
- [Import and export › Points in a sketch's DXF](../topics/import-and-export.md#points-in-a-sketchs-dxf)
- [Import and export › Point files into sketches](../topics/import-and-export.md#point-files-into-sketches)
- [Import and export › FreeCAD import (.FCStd)](../topics/import-and-export.md#freecad-import-fcstd)
- [A hole's placement sketch](../topics/a-holes-placement-sketch.md)
