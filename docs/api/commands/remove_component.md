# `remove_component`

Ends one placement of a component (with all placed below it) at the timeline marker, by a remove_component feature in the root: from there on it is in no tree, view, count or pick, while the component, its features and its other placements stay, so what was made from it before (a body transfer, a joint) still recomputes. delete_occurrence deletes instead.

A command of [Remove Component: remove_component](../topics/remove-component-remove_component.md). Run as `{"cmd": "remove_component", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` | string |  |  | yes | The placement: occurrence ids from the root, "O1/O4"; "" the root itself |

## Example

```json
{
  "cmd": "remove_component",
  "occurrence": "O1"
}
```

```json
{
  "cmd": "remove_component",
  "occurrence": "O1/O4"
}
```

## Result

uid and name (the feature's), occurrence (its path).

`uid`, `name` (the feature's, `RemoveComponent<n>`), `occurrence` (the path)

## In the reference

`remove_component` ends one placement of a component at the timeline marker, with everything placed below it. Nothing is deleted: the component, its features, its other placements and the occurrence itself stay, so what was made from it before goes on recomputing. A component whose bodies a [body transfer](../topics/moving-items-between-components.md#body-transfers-body_transfer) moved out leaves the design so without taking the bodies along; `delete_occurrence` of its last occurrence deletes its features and what depends on them.

```json
{"cmd": "remove_component", "occurrence": "O1"}
{"cmd": "remove_component", "occurrence": "Arm:2/Pin:1"}
{"type": "remove_component", "occurrence": "O2/O4"}
```

## Also described in

- [Components and occurrences](../topics/components-and-occurrences.md)
- [Remove Component: remove_component](../topics/remove-component-remove_component.md)
