# `mass_overrides`

Lists the design's mass property overrides: each body, component or occurrence with its measured mass and, where given, its center of mass and moments of inertia in its own coordinates.

A query of [Mass property overrides](../topics/mass-property-overrides.md). Asked as `{"query": "mass_overrides", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "mass_overrides"
}
```

## Result

`overrides`: `[{"target", "stored"}]`, bodies first, then bodies at a placement, components and occurrences

## In the reference

- **Kept.** Saved with the design (`mass_overrides`), undone and redone, untouched by edits of the geometry and the materials; an override goes with its body's feature, its component or its occurrence. Restore takes the current geometry and material.

## Also described in

- [Mass property overrides](../topics/mass-property-overrides.md)
