# `check_mass_properties`

Tells what override_mass_properties would refuse of a mass, a center of mass and moments of inertia, each value by itself, in words. Nothing changes.

A query of [Mass property overrides](../topics/mass-property-overrides.md). Asked as `{"query": "check_mass_properties", …}`.

## Fields

the values of `override_mass_properties`, each optional: `mass` with `unit`, `center`, `inertia`; no target

## Example

```json
{
  "inertia": {
    "ixx": 1,
    "iyy": 1,
    "izz": 3
  },
  "mass": 0.75,
  "query": "check_mass_properties"
}
```

## Result

`problems`: `[{"field", "message"}]`, at most one for each of `mass`, `center` and `inertia` (`field`), with the words the command refuses it with; empty when the command would take the values. Nothing changes

## Refusals and errors

- **Checks.** Refused in words: a mass that is not a number greater than zero, a coordinate or a moment that is not finite, and moments no object has (a negative principal moment, or one larger than the other two together).
- A target the design does not have, the root component, a body not at the marker and an occurrence that does not place the body are refused too.
- `problems`: `[{"field", "message"}]`, at most one for each of `mass`, `center` and `inertia` (`field`), with the words the command refuses it with; empty when the command would take the values.
- Tells what override_mass_properties would refuse of a mass, a center of mass and moments of inertia, each value by itself, in words.

## In the reference

```json
{"query": "check_mass_properties", "mass": 0.75, "inertia": {"ixx": 1, "iyy": 1, "izz": 3}}
```

- **Checks.** Refused in words: a mass that is not a number greater than zero, a coordinate or a moment that is not finite, and moments no object has (a negative principal moment, or one larger than the other two together). A target the design does not have, the root component, a body not at the marker and an occurrence that does not place the body are refused too. `check_mass_properties` runs the same checks of the values without a target and without changing anything, for a dialog that checks them while they are typed.

## Also described in

- [Mass property overrides](../topics/mass-property-overrides.md)
