# `center_of_mass`

Gives the center of mass, mass and volume of the design's bodies, and how many of them have no material.

A query of [Center of Mass](../topics/center-of-mass.md). Asked as `{"query": "center_of_mass", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "center_of_mass"
}
```

## Result

`center_of_mass` (mm, design coordinates; null without bodies of a material), `mass` (kg), `volume` (mm³, of the bodies counted), `bodies` (counted, one per placement), `without_material` (how many placements of bodies without a material were left out), `marker`: `{"visible": bool}`, or null without a marker

## In the reference

- **Display state**, as the Origin folder is ([Visibility and display](../topics/visibility-and-display.md)): the commands recompute nothing, a project does not version them, and the design file keeps the marker in its display state, `"display": {"center_of_mass": {"visible": false}}` (left out without a marker). The `document` query's `display` has `center_of_mass` (`{"visible": bool}`) while there is a marker.

## Also described in

- [Physical Properties](../topics/physical-properties.md)
- [Physical Properties › Placed bodies, boxes and topology](../topics/physical-properties.md#placed-bodies-boxes-and-topology)
- [Physical Properties › How volumes and areas are computed](../topics/physical-properties.md#how-volumes-and-areas-are-computed)
- [Center of Mass](../topics/center-of-mass.md)
- [Mass property overrides](../topics/mass-property-overrides.md)
