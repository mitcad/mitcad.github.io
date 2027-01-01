# `activate_component`

Makes a component the active one, which new features go into.

A command of [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries). Run as `{"cmd": "activate_component", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The component: its uid (C2; C0 the root) or name |
| `opening` | boolean |  | `false` | no | As the document opens: no undo step, no new revision, nothing recomputed |

## Example

```json
{
  "cmd": "activate_component",
  "component": "C2"
}
```

## Result

component; with opening also previous.

`component`; with `opening` also `previous`, the component that was active

## Also described in

- [Components and occurrences › Component commands and queries › Activating and renaming components](../topics/components-and-occurrences.md#activating-and-renaming-components)
- [Joints › Joints in library designs](../topics/joints.md#joints-in-library-designs)
- [Remove Component: remove_component](../topics/remove-component-remove_component.md)
