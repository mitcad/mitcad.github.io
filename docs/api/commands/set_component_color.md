# `set_component_color`

Gives a component (not the root) one of the application's eight component palette colors, which its Browser rows, timeline band, Component Colors and section caps take, or the automatic color again.

A command of [A component's chosen color](../topics/a-components-chosen-color.md). Run as `{"cmd": "set_component_color", …}`.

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

## Refusals and errors

- Refused: the root (`the root component keeps its own color`) and a color outside the palette (`a component's color is one of the palette's 8, 0 to 7`).

## In the reference

The application gives every component other than the root a color of its component palette (eight colors; which palette is a preference of the application, not of the design): automatically by the component's place among the components, or the one chosen for it in the Browser's Color ▸ menu. The chosen one is stored with the component as a slot of the palette, 0 to 7, so that it follows the palette the user has chosen.

`{"cmd": "set_component_color", "component": "C2", "color": 3}` chooses it; `"color": null` (or left out) gives the component its automatic color again. `component` is a uid or a name. One undo step (`Color of Bracket`, `Reset Color of Bracket`); the same color again changes nothing. Refused: the root (`the root component keeps its own color`) and a color outside the palette (`a component's color is one of the palette's 8, 0 to 7`). Result: `component`, `color`.

The `components` query lists the chosen color as `color` (left out while the component has its automatic one). The design file keeps it with the component (`"color": 3`; a design file with one outside 0 to 7 does not open); a rename keeps it, and a copy of the component takes it along. `update_link` (Update Link, Update All Links) keeps the chosen colors of the linked component and of the components made for the design's components it keeps; a component it removes goes with its color, and Undo of the update gives it back. A design exported as a script sets it with `set_component_color` after the components' policies. The application gives a variants' family (one component to the user) its first component's color, and its Color ▸ sets it there.
