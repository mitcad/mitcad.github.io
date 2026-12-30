# `print_settings`

Gives the print settings that apply to a body, an occurrence or a component, level by level, the nearest first, and the printer, process and filament that result.

A query of [Print profiles › The Print property sets](../topics/print-profiles.md#the-print-property-sets). Asked as `{"query": "print_settings", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` |  |  |  |  | (uid or name) with `occurrence` (the path that places it), or `occurrence` (a path), or `component`, the root's when none is given |
| `plate` |  |  |  |  | (a [print plate](../topics/print-plates.md)'s id or name: the settings on that plate; left out, a body's or an occurrence's own plate) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "body": "F2.b0",
  "query": "print_settings"
}
```

## Result

`levels` (`owner`, `level`, `name`: nearest first), `plate` (`{id, name}` of the plate it prints on, null without plates), `printer` and `process`: `profile` (`id`, `name`, `owner`, `level`, `owner_name`: the nearest chosen) and `values`, `filament`: `material` (`id`, `name`), `appearance` (the one it prints with: its own, else that of the component whose default material it is made of, else the material's default), `variant` (`{"printer", "nozzle", "label", "match"}`, `label` "Bench X, 0.4 mm nozzle", `match` `exact` or `printer`; null: the base), `variants` (how many the material has) and `values`; each value `key`, `name`, `value`, `text`, `unit`, `from` (`property`: `owner`, `level`, `owner_name`; `profile`: `profile`, `profile_name`, `owner`, `level`, `owner_name`; `material`: `material`, `material_name`; `plate`: `plate`, `level` `plate`, `owner_name`), and `variant` (its label) for a value the variant gives; `slicer`: each slicer key's `slicer`, `key`, `value` and where it comes from

## In the reference

**A body's own values from the Make tab.** The Make tab's body card adds and clears a body's own print values with the property commands; there is no command of its own:

- **Add Print Value…** sets the chosen printer or process key on the body at the value the body prints with: `set_property` with the body's uid as `owner`, `set` `Print Process` (or `Print Printer`), the key and the `value` that `print_settings` gives for the body (its `values[].value`, as the profile or the nearer level holds it). One undo step, `Set perimeters`. A value typed on the card afterwards is another `set_property` (`Set perimeters` again). 100 % infill can bring the pattern with it, a second `set_property` before it in the same undo step ([100 % infill](../topics/100--infill-and-its-patterns.md)).
- These are the body-level properties of the `Print` property sets: `print_settings` gives them `from: property`, `level: body`, [`make_differences`](../topics/bodies.md#bodies-that-differ-from-their-component) lists their plain names, and the 3MF exports write them as the body's own (PrusaSlicer's object `perimeters`, Bambu Studio's part `wall_loops`, Cura's `wall_line_count`).

## Also described in

- [Print profiles › The Print property sets](../topics/print-profiles.md#the-print-property-sets)
- [Print profiles › Export to a slicer](../topics/print-profiles.md#export-to-a-slicer)
- [A filament's variants](../topics/a-filaments-variants.md)
- [A filament's colour is its appearance](../topics/a-filaments-colour-is-its-appearance.md)
- [Print plates](../topics/print-plates.md)
- [Infill Zones: infill_zones](../topics/infill-zones-infill_zones.md)
- [Materials](../topics/materials.md)
- [Material and process notes](../topics/material-and-process-notes.md)
- [Simulation: print strength](../topics/simulation-print-strength.md)
