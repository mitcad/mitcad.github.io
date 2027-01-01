# `restore_mass_properties`

Takes the mass override of a body, a component's definition or an occurrence away (Restore Automatic): the calculated values from the current geometry and materials, or an override above it, count again; the material assignments are untouched. One undo step, none when it had none.

A command of [Mass property overrides](../topics/mass-property-overrides.md). Run as `{"cmd": "restore_mass_properties", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` | string |  |  | no | A body (F2.b0): its override counts wherever it is placed, or only at `occurrence` when that is given |
| `component` | string |  |  | no | A placed component by uid (C2) or name: its definition's override, for every occurrence of it with all it holds |
| `occurrence` | string |  |  | no | An occurrence path by uids (O1/O4) or names (Arm:1): that occurrence's own override, or with `body` the body's at that placement |

## Example

```json
{
  "cmd": "restore_mass_properties",
  "component": "Battery"
}
```

## Result

target (with name), changed.

`target`, `changed`; undo step `Restore Mass Properties of <name>`, none without an override

## In the reference

- **Linked designs.** The overrides of a linked design count here, at any depth: its own and those that the designs it links give it. They stand for the body, component or occurrence here that the link made for theirs, and the linked component takes those of the one component its design stands for. An override of this design for the same target counts before them, and `restore_mass_properties` takes only that one away: the linked design's counts again, as it is now. They are never written into `mass_overrides` of this design. A design linked without its components (a library part, a part with options) has the override of a component inside it for the bodies that came in through that component: `target` is the linked component with these `bodies`. Given centers and moments lie where the linked design places them. An override of a component counts only where the whole component came in (`parts`), and one part of a library design of several parts takes only its bodies'. The link takes them at insert and with each changed file ([Materials of inserted components](../topics/component-libraries.md#materials-of-inserted-components)).

## Also described in

- [Mass property overrides](../topics/mass-property-overrides.md)
