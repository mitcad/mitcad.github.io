# `fan_start`

Gives a Fan definition that can be made as it is, from a kind (axial, ducted, blower) and a size, with the parts asked for: ready for add_feature with a plane. Values given in keep stay, and those no fan of the size has are listed in dropped with the reason. Nothing changes.

A query of [Fan: axial, ducted and blower › A definition to begin with](../topics/fan-axial-ducted-and-blower.md#a-definition-to-begin-with). Asked as `{"query": "fan_start", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "kind": "axial",
  "query": "fan_start",
  "size": "120 mm"
}
```

## In the reference

```json
{"query": "fan_start", "kind": "axial", "size": "120 mm"}
{"query": "fan_start", "kind": "blower", "size": 60, "blades": "forward",
 "with": ["shroud"], "without": ["ears"], "keep": {"count": 30, "scroll.wall": "2 mm"}}
```

| Field | Meaning |
|---|---|
| `kind` | `axial`, `ducted` or `blower` |
| `size` | the side of an axial fan's frame (without `housing` its rotor's diameter), or the diameter of a ducted fan's rotor or of a wheel, 25 to 2000 mm; left out: 120, 70 and 80 mm |
| `hub` | `plain`, `cup` or `spinner`; left out: a cup, a spinner and a plain hub by the kind |
| `blades` | a wheel's: `backward` (left out), `straight` or `forward` |
| `with`, `without` | parts put in and left out: `bore`, `flat`, `screws`, `uneven_spacing`, `least_thickness`, `blend`, `ring`, `housing`; of an axial fan `holes`, `corners`, `inlet`, `mount`, `mount_bore`; of a ducted one `lip`, `nozzle`, `stator`, `tail`, `motor`, `wires`; of a blower `shroud`, `splitters`, `motor_hole`, `ears` |
| `keep` | values that stay, by their slots (`count`, `frame.depth`, `stations[s1].chord`), numbers in mm, radians and fractions or expressions |

The answer: `definition`, ready for `add_feature` with a `plane`, `full`, the same with every part the kind may have, `values`, the values of that by their slots, `options`, the parts in the definition, `size`, `hub`, and `dropped`: the kept values that no fan of this size has together with the others, by their slots, each with what is wrong with it. They have the size's values instead. Nothing in the design changes.

## Also described in

- [Fan: axial, ducted and blower](../topics/fan-axial-ducted-and-blower.md)
- [Fan: axial, ducted and blower › A fan's housing](../topics/fan-axial-ducted-and-blower.md#a-fans-housing)
