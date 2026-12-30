# `rename_component`

Renames a component, by a name or by a text formula (one of the two). With a name, its only body, default-named (Body<n>) or named as the component is now, is renamed with it and the component's formula is taken off; a formula's value becomes the name and follows its parameters.

A command of [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries). Run as `{"cmd": "rename_component", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The component: its uid (C2; C0 the root) or name |
| `formula` | string |  |  | no | A text formula giving the name, e.g. 'Panel ' & Width: refused when it cannot be evaluated, gives an empty name or one another component has; leave out with name |
| `name` | string |  |  | no | Its new name (unique); leave out with formula |

## Example

```json
{
  "cmd": "rename_component",
  "component": "C2",
  "name": "Bracket"
}
```

```json
{
  "cmd": "rename_component",
  "component": "C2",
  "formula": "'Panel ' & Width"
}
```

## Result

renamed_body (uid, name) or null, and with a formula name.

`renamed_body`: `uid`, `name` of the body renamed with it, or null (always null with `formula`); with `formula` also `name`

## Also described in

- [Names by formulas](../topics/names-by-formulas.md)
- [Properties › Design properties](../topics/properties.md#design-properties)
- [BUILD: profile assemblies › A part's automatic name](../topics/build-profile-assemblies.md#a-parts-automatic-name)
