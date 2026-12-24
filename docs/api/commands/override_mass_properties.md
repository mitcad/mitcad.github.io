# `override_mass_properties`

Overrides the mass properties of a body, a placed component's definition or one occurrence with measured values: the mass, and optionally the center of mass and the moments of inertia, independent of the geometry, the density and the material. Physical Properties, the Center of Mass marker, Property Sets, bills of materials, drawings and URDF links count them; a component's or an occurrence's stands once for all it holds (an occurrence's own before its definition's), a body's for the body. Refused for a mass that is not greater than zero, a value that is not finite and moments no object has. One undo step that recomputes nothing.

A command of [Mass property overrides](../topics/mass-property-overrides.md). Run as `{"cmd": "override_mass_properties", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `mass` | number |  |  | yes | The measured mass, in `unit` |
| `body` | string |  |  | no | A body (F2.b0): its override counts wherever it is placed, or only at `occurrence` when that is given |
| `center` | array of number | mm |  | no | The center of mass, mm, in the target's own coordinates (the body's component's, or the component's); left out: the calculated center |
| `component` | string |  |  | no | A placed component by uid (C2) or name: its definition's override, for every occurrence of it with all it holds |
| `inertia` | object | mm² |  | no | Moments of inertia about the center of mass along the target's own axes, kg mm², as the tensor's entries (products as -∫xy dm, the properties query's inertia); left out: the calculated inertia scaled with the mass |
| `occurrence` | string |  |  | no | An occurrence path by uids (O1/O4) or names (Arm:1): that occurrence's own override, or with `body` the body's at that placement |
| `unit` | one of `kg`, `g` |  | `kg` | no | The mass's unit |

## Example

```json
{
  "center": [
    0,
    0,
    0
  ],
  "cmd": "override_mass_properties",
  "component": "Battery",
  "mass": 250,
  "unit": "g"
}
```

```json
{
  "cmd": "override_mass_properties",
  "inertia": {
    "ixx": 120,
    "iyy": 120,
    "izz": 80
  },
  "mass": 0.75,
  "occurrence": "Motor:2"
}
```

## Result

target (with name), stored, changed.

`target` (the fields above with `name`), `stored` (`mass` in kg, `center`, `inertia`), `changed`; undo step `Override Mass Properties of <name>`, none when nothing changes; replaces the target's override

## Refusals and errors

- Refused for a mass that is not greater than zero, a value that is not finite and moments no object has.

## Also described in

- [Mass property overrides](../topics/mass-property-overrides.md)
