# `profile`

Gives the region a profile reference means now, also after its sketch changed, with the current keys of every region it means.

A query of [Profiles › Profile selections](../topics/profiles.md#profile-selections). Asked as `{"query": "profile", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` |  |  |  |  |  |
| `region` |  |  |  |  | (a region key of it) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "profile",
  "region": "r{c1}",
  "sketch": "F1"
}
```

## Result

Answer: the region a profile reference means in the current state of the sketch: `sketch`, `region` (its current key: the same key, or the main region found when the sketch changed, [Profile references after a sketch change](../topics/profiles.md#profile-references-after-a-sketch-change)), `regions` (the current keys of every region it means, the main one first: more than one when a change split it; a whole text's letters, [A whole sketch text as one profile](../topics/profiles.md#a-whole-sketch-text-as-one-profile)), `exact` (the key is the region's own); null when no region shares a curve with it. `profile_shape` (the bridge) draws all of them

## In the reference

The `profiles` of extrude, revolve, sweep and helix select an area of their sketch, the same in a preview and in the feature:

- Toggling is the application's: a click on a selected region takes its entry out (every entry that finds that region; a click on one piece of a region a sketch edit split takes out that piece, the reference's other pieces staying listed under their own keys), a click on another one adds it (app/COMMANDS.md, "Selection inputs"). The application tells by the `profile` query whether a click is on a selected region, whatever key the selection keeps for it:

## Also described in

- [Dependencies of a design object](../topics/dependencies-of-a-design-object.md)
- [Properties](../topics/properties.md)
- [Airfoils in a sketch](../topics/airfoils-in-a-sketch.md)
- [Airfoils in a sketch › An airfoil's profile values](../topics/airfoils-in-a-sketch.md#an-airfoils-profile-values)
- [Airfoils in a sketch › An airfoil from a file](../topics/airfoils-in-a-sketch.md#an-airfoil-from-a-file)
- [Profiles › Profile selections](../topics/profiles.md#profile-selections)
- [Profiles › A whole sketch text as one profile](../topics/profiles.md#a-whole-sketch-text-as-one-profile)
- [Profiles › Curve portions and profiles across sketches](../topics/profiles.md#curve-portions-and-profiles-across-sketches)
- [Geometry of other components › Sketch profiles of another component](../topics/geometry-of-other-components.md#sketch-profiles-of-another-component)
- [Profiles out of the sketch plane](../topics/profiles-out-of-the-sketch-plane.md)
- [Interference of threaded joints](../topics/interference-of-threaded-joints.md)
- [Wing: a solid panel from two airfoils › A wing of several sections](../topics/wing-a-solid-panel-from-two-airfoils.md#a-wing-of-several-sections)
- [Wing: a solid panel from two airfoils › Wingtips](../topics/wing-a-solid-panel-from-two-airfoils.md#wingtips)
- [Wing edges, skins, joints › Edge stock](../topics/wing-edges-skins-joints.md#edge-stock)
- [Wing edges, skins, joints › Lightening openings](../topics/wing-edges-skins-joints.md#lightening-openings)
- [Propeller: a hub and equal blades](../topics/propeller-a-hub-and-equal-blades.md)
- [Feature definitions › loft › Loft sections](../topics/feature-definitions.md#loft-sections)
- [Feature definitions › loft › Loft end conditions](../topics/feature-definitions.md#loft-end-conditions)
- [Pulleys › pulley](../topics/pulleys.md#pulley)
- [Placement by picked geometry › Belt Drive](../topics/placement-by-picked-geometry.md#belt-drive)
