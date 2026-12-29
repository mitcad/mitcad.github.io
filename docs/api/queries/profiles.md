# `profiles`

Lists the closed regions of the sketches that features such as Extrude take as profiles, or those of one sketch.

A query of [Queries](../topics/queries.md). Asked as `{"query": "profiles", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `hashes` |  |  |  |  |  |
| `sketch` |  |  |  | no | (optional: a sketch's uid or name, as [Feature names are not unique](../topics/commands.md#feature-names-are-not-unique) reads it; only that sketch's regions; a name or uid no sketch has is refused) |
| `measures` |  |  |  | no | (optional: each region's `area`, `center` and `box`; MCP asks for them) |
| `point` |  |  |  | no | (optional, `[u, v]` in sketch coordinates: only the region that holds it) |
| `texts` |  |  |  | no | (optional, false: which regions are the letters of a sketch text) |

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

`sketch`, `sketch_name`, `component` (the sketch's component, `C0` for the root's; the profile commands take a region by themselves only of the active component), `region`, `consumed` (an extrude uses it), `face_bounded`: true when an implicit supporting-face boundary participates; `outline` (whether the region is in its sketch's outline set, false for a hole's disc; left out for a face-bounded region and for a sketch whose closed curves cross) and `curves_cross` (true on every region of a sketch whose closed curves cross, see [The outline set](../topics/profiles.md#the-outline-set)); with `"hashes": true` also `hash` (16 hex digits of the region's geometry and sketch frame: the same while the profile's face would be the same); with `"measures": true` also `area` (mm², the outer loop less the holes, exact on its curves: lines, arcs, circles, ellipses, elliptical arcs and splines) and `center` (its centre of area, `[u, v]`, exact too) and `box` (`[[u, v], [u, v]]`, its least and greatest corner; a curved edge's from points along it); with `"texts": true` also `text_ink` (the ids of the texts, `["t5"]`, whose letters' strokes the region is or is a piece of) and `text_openings` (those in whose letters it is an opening), each left out when there is none and for a QR code, see [A whole sketch text as one profile](../topics/profiles.md#a-whole-sketch-text-as-one-profile); `point` decides on the curves themselves (a point 1e-6 mm inside a curved edge is found), see [Exact profile measures](../topics/profiles.md#exact-profile-measures)

## Refusals and errors

- `hashes`, `sketch` (optional: a sketch's uid or name, as [Feature names are not unique](../topics/commands.md#feature-names-are-not-unique) reads it; only that sketch's regions; a name or uid no sketch has is refused), `measures` (optional: each region's `area`, `center` and `box`; MCP asks for them), `point` (optional, `[u, v]` in sketch coordinates: only the region that holds it), `texts` (optional, false: which regions are the letters of a sketch text)

## Also described in

- [Commands › Timeline and parameters › Feature names are not unique](../topics/commands.md#feature-names-are-not-unique)
- [Auto Fix](../topics/auto-fix.md)
- [Scripts › A query's answer from mitcad-cli run](../topics/scripts.md#a-querys-answer-from-mitcad-cli-run)
- [Sketch commands › Sketches on cylindrical and conical faces](../topics/sketch-commands.md#sketches-on-cylindrical-and-conical-faces)
- [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files)
- [Sketch commands › Convert to Unlinked Sketch Geometry](../topics/sketch-commands.md#convert-to-unlinked-sketch-geometry)
- [Profiles › Profile selections](../topics/profiles.md#profile-selections)
- [Profiles › A whole sketch text as one profile](../topics/profiles.md#a-whole-sketch-text-as-one-profile)
- [Profiles › The outline set](../topics/profiles.md#the-outline-set)
- [Profiles › Autoselect profile groups](../topics/profiles.md#autoselect-profile-groups)
- [Profiles › Portions of sketch curves and profiles assembled across sketches](../topics/profiles.md#portions-of-sketch-curves-and-profiles-assembled-across-sketches)
- [Profiles › The sketch's component in the profiles query](../topics/profiles.md#the-sketchs-component-in-the-profiles-query)
- [Profiles › Exact profile measures](../topics/profiles.md#exact-profile-measures)
- [Projections › The face's outline in a sketch on a face](../topics/projections.md#the-faces-outline-in-a-sketch-on-a-face)
- [Geometry of other components › Sketch profiles of another component](../topics/geometry-of-other-components.md#sketch-profiles-of-another-component)
- [Feature definitions › spatial_sketch › Profile regions of a 3D sketch](../topics/feature-definitions.md#profile-regions-of-a-3d-sketch)
- [Profiles out of the sketch plane](../topics/profiles-out-of-the-sketch-plane.md)
- [Feature definitions › extrude](../topics/feature-definitions.md#extrude)
- [Feature definitions › extrude › Extrude's Taper Edges](../topics/feature-definitions.md#extrudes-taper-edges)
- [Feature definitions › extrude › A body face as the profile](../topics/feature-definitions.md#a-body-face-as-the-profile)
