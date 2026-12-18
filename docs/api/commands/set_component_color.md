# `set_component_color`

Gives a component (not the root) one of the application's eight component palette colors, which its Browser rows, timeline band, Component Colors and section caps take, or the automatic color again.

A command of [Components and occurrences › A component's chosen color](../topics/components-and-occurrences.md#a-components-chosen-color). Run as `{"cmd": "set_component_color", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The component: its uid (C2; C0 the root) or name |
| `color` | integer or null |  |  | no | The palette's color, 0 to 7; null or left out: the automatic one |

## Example

```json
{
  "cmd": "set_component_color",
  "color": 3,
  "component": "C2"
}
```

```json
{
  "cmd": "set_component_color",
  "color": null,
  "component": "C2"
}
```

## Result

component, color.

`component`, `color`

## In the reference

- A design exported as a script sets it with `set_component_color` after the components' policies. The application gives a variants' family (one component to the user) its first component's color, and its Color ▸ sets it there.

## Also described in

- [Components and occurrences › A component's chosen color](../topics/components-and-occurrences.md#a-components-chosen-color)
