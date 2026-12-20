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

- [Properties](../topics/properties.md)
- [Profiles › Profile selections](../topics/profiles.md#profile-selections)
- [Profiles › A whole sketch text as one profile](../topics/profiles.md#a-whole-sketch-text-as-one-profile)
- [Profiles › Portions of sketch curves and profiles assembled across sketches](../topics/profiles.md#portions-of-sketch-curves-and-profiles-assembled-across-sketches)
- [Geometry of other components › Sketch profiles of another component](../topics/geometry-of-other-components.md#sketch-profiles-of-another-component)
- [Feature definitions › loft › Loft sections](../topics/feature-definitions.md#loft-sections)
- [Feature definitions › loft › Loft end conditions](../topics/feature-definitions.md#loft-end-conditions)
- [Pulleys › pulley](../topics/pulleys.md#pulley)
- [Placement by picked geometry › Belt Drive](../topics/placement-by-picked-geometry.md#belt-drive)
- [Feature definitions › sheet_flange](../topics/feature-definitions.md#sheet_flange)
- [Feature definitions › sheet_flange › Flange: profile sketch](../topics/feature-definitions.md#flange-profile-sketch)
- [Feature definitions › sheet_flange › Flange: a straight run and the reliefs at the edge's ends](../topics/feature-definitions.md#flange-a-straight-run-and-the-reliefs-at-the-edges-ends)
- [Feature definitions › sheet_flange › Flange: several edges](../topics/feature-definitions.md#flange-several-edges)
- [Feature definitions › sheet_flange › Flange: a lip against a wall across the edge's end](../topics/feature-definitions.md#flange-a-lip-against-a-wall-across-the-edges-end)
- [Feature definitions › sheet_flange › Flange: sizes from picked geometry](../topics/feature-definitions.md#flange-sizes-from-picked-geometry)
- [Feature definitions › sheet_bead](../topics/feature-definitions.md#sheet_bead)
- [Commands › sheet_flange_profile](../topics/commands.md#sheet_flange_profile)
- [Commands › add_glue_flap](../topics/commands.md#add_glue_flap)
- [Motion links › Motion link feature: motion_link](../topics/motion-links.md#motion-link-feature-motion_link)
- [Motion links › Motion link feature: motion_link › Motion link cams](../topics/motion-links.md#motion-link-cams)
