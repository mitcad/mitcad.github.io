# `set_property`

Sets a typed property of a component, occurrence or body.

A command of [Properties](../topics/properties.md). Run as `{"cmd": "set_property", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `key` | string |  |  | yes | The key (Mark), without / |
| `owner` | string |  |  | yes | The owner by id or name: a component (C2, C0 the root), an occurrence (O3, Wall:2, O1/O4) or a body (F7.b0) |
| `set` | string |  |  | yes | The property set (Identity); case does not matter |
| `decimals` | integer or null |  |  | no | A number's or quantity's own decimals, over the design's wherever its value is shown; null clears them, left out keeps them. Given alone, only the decimals change |
| `library` | one of `base`, `user`, `project` |  |  | no | The profile of Print Printer or Print Process as a library's item: copied in, or the design's copy reused |
| `project` | string |  |  | no | The project's folder, when the design is in one |
| `source` | one of `user`, `rvt`, `ifc`, `ipt`, `f3d`, `library`, `3mf` |  |  | no | Where the value came from; default user (never computed) |
| `type` | string |  |  | no | Its type: text, integer, number, length, area, volume, mass, angle, boolean (yes/no) or date, or an own type's name; left out: the property's, else what the value is |
| `unit` | string |  |  | no | A quantity's unit a number or bare text is in; a number's label |
| `value` | number or string or boolean | mm³ |  | no | The value; optional with a type that has a default, or for an existing property: a JSON number of a quantity is canonical (mm, mm², mm³, kg, radians); text is read in the type's unit, else the design's, unless it names its own ("1.2 m", "500 g") |

## Example

```json
{
  "cmd": "set_property",
  "key": "Mark",
  "owner": "C0",
  "set": "Identity",
  "value": "W-12"
}
```

```json
{
  "cmd": "set_property",
  "key": "Width",
  "owner": "C0",
  "set": "Identity",
  "type": "length",
  "value": "1.2 m"
}
```

```json
{
  "cmd": "set_property",
  "decimals": 1,
  "key": "Width",
  "owner": "C0",
  "set": "Identity"
}
```

## Result

owner, set, key, type, value (as stored), edited.

`owner`, `set`, `key`, `type`, `value` (as stored), `edited`; a value that refers to other values (`{Mass}`, `{param:Name}`) also `text` (filled in) and, where it names something that is not there, `missing` and `warning`. One undo step, nothing recomputed. An empty or blank text for a component's (not the root's) `Part number` or `Description` removes the stored property instead (its standing row shows again; no step when none is stored). A value that would refer back to itself is refused

## Refusals and errors

- A value that would refer back to itself is refused

## Also described in

- [Property value formats](../topics/property-value-formats.md)
- [Property forms](../topics/property-forms.md)
- [Bill of Materials editing](../topics/bill-of-materials-editing.md)
- [Discard History](../topics/discard-history.md)
- [Property values that refer to other values, and linked designs' properties](../topics/property-values-that-refer-to-other-values-and-linked-designs-properties.md)
- [Print profiles](../topics/print-profiles.md)
- [A body's own print values from the Make tab](../topics/a-bodys-own-print-values-from-the-make-tab.md)
- [Find Repeated Parts](../topics/find-repeated-parts.md)
- [BOM Structure and the Bill of Materials' views](../topics/bom-structure-and-the-bill-of-materials-views.md)
