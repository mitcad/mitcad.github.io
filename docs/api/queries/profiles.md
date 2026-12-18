# `profiles`

Lists the closed regions of the sketches that features such as Extrude take as profiles, or those of one sketch.

A query of [Queries](../topics/queries.md). Asked as `{"query": "profiles", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `hashes` |  |  |  |  |  |
| `sketch` |  |  |  | no | (optional, a sketch's uid or name, as [Feature names are not unique](../topics/commands.md#feature-names-are-not-unique) reads it; only that sketch's regions; a name or uid no sketch has is refused) |
| `measures` |  |  |  | no | (optional, each region's `area` and `center`; MCP asks for them) |
| `point` |  |  |  | no | (optional, `[u, v]` in sketch coordinates, only the region that holds it) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "measures": true,
  "query": "profiles",
  "sketch": "F1"
}
```

## Result

`sketch`, `sketch_name`, `component` (the sketch's component, `C0` for the root's; the profile commands take a region by themselves only of the active component), `region`, `consumed` (an extrude uses it), `face_bounded`: true when an implicit supporting-face boundary participates; `outline` (whether the region is in its sketch's outline set, false for a hole's disc; left out for a face-bounded region and for a sketch whose closed curves cross) and `curves_cross` (true on every region of a sketch whose closed curves cross, see The outline set); with `"hashes": true` also `hash` (16 hex digits of the region's geometry and sketch frame: the same while the profile's face would be the same); with `"measures": true` also `area` (mm², the outer loop less the holes, exact on its curves: lines, arcs, circles, ellipses, elliptical arcs and splines) and `center` (its centre of area, `[u, v]`, exact too); `point` decides on the curves themselves (a point 1e-6 mm inside a curved edge is found), see Exact profile measures

## Refusals and errors

- `hashes`, `sketch` (optional, a sketch's uid or name, as [Feature names are not unique](../topics/commands.md#feature-names-are-not-unique) reads it; only that sketch's regions; a name or uid no sketch has is refused), `measures` (optional, each region's `area` and `center`; MCP asks for them), `point` (optional, `[u, v]` in sketch coordinates, only the region that holds it)

## Also described in

- [Feature definitions › extrude](../topics/feature-definitions.md#extrude)
- [Feature definitions › Profile selections](../topics/feature-definitions.md#profile-selections)
- [Feature definitions › revolve](../topics/feature-definitions.md#revolve)
- [Feature definitions › sweep](../topics/feature-definitions.md#sweep)
- [Feature definitions › sweep › A body face as the profile](../topics/feature-definitions.md#a-body-face-as-the-profile)
- [Feature definitions › sweep › Fixed curves of a surface sweep](../topics/feature-definitions.md#fixed-curves-of-a-surface-sweep)
- [Commands › Timeline and parameters › Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)
- [Sketch commands](../topics/sketch-commands.md)
- [Sketch commands › The face's outline in a sketch on a face](../topics/sketch-commands.md#the-faces-outline-in-a-sketch-on-a-face)
- [Sketch commands › Sketches on cylindrical and conical faces](../topics/sketch-commands.md#sketches-on-cylindrical-and-conical-faces)
- [Import and export › .f3d import with the timeline › From the dump IR](../topics/import-and-export.md#from-the-dump-ir)
- [Body edges as the profile of Extrude and Revolve](../topics/body-edges-as-the-profile-of-extrude-and-revolve.md)
- [Portions of sketch curves and profiles assembled across sketches](../topics/portions-of-sketch-curves-and-profiles-assembled-across-sketches.md)
- [Sketch profiles of another component](../topics/sketch-profiles-of-another-component.md)
- [A query's answer from mitcad-cli run](../topics/a-querys-answer-from-mitcad-cli-run.md)
- [The sketch's component in the profiles query](../topics/the-sketchs-component-in-the-profiles-query.md)
- [Exact profile measures](../topics/exact-profile-measures.md)
- [Extrude's Taper Edges](../topics/extrudes-taper-edges.md)
- [The `.sc` import's offset outlines](../topics/the-sc-imports-offset-outlines.md)
- [Points as a sweep's profiles](../topics/points-as-a-sweeps-profiles.md)
