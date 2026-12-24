# `set_occurrence_origin_visible`

The eye of an occurrence's Origin folder: the application draws that component's origin pale where the occurrence places it, whatever component is active, while View > Show > Origins, the root's Origin folder, the component's origins (set_folder_visible, folder origins), the occurrence's light bulb and Isolate show it; not picked in the view. Off by default; display state the design keeps, one undo step that recomputes nothing unless nothing changes. The document query lists the eyes that are on in display.occurrence_origins.

A command of [An occurrence's origin drawn by its eye](../topics/an-occurrences-origin-drawn-by-its-eye.md). Run as `{"cmd": "set_occurrence_origin_visible", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` | string |  |  | yes | The occurrence: its path from the root by uids or names (O1/O4, Arm:1/Pin:2), or its uid or name while it is placed in one place only; not the root |
| `visible` | boolean |  |  | yes | The component's origin drawn there or not |

## Example

```json
{
  "cmd": "set_occurrence_origin_visible",
  "occurrence": "O1",
  "visible": true
}
```

```json
{
  "cmd": "set_occurrence_origin_visible",
  "occurrence": "Arm:1/Pin:2",
  "visible": false
}
```

## Result

`{}`; one undo step `Show Origin of A:1` (`Hide Origin of A:1`; a path's names joined by `/`), none when it is so already

## In the reference

```json
{"cmd": "set_occurrence_origin_visible", "occurrence": "O1", "visible": true}
{"cmd": "set_occurrence_origin_visible", "occurrence": "Arm:1/Pin:2", "visible": false}
```

## Also described in

- [An occurrence's origin drawn by its eye](../topics/an-occurrences-origin-drawn-by-its-eye.md)
- [Visibility and display › The eyes of a component's folders](../topics/visibility-and-display.md#the-eyes-of-a-components-folders)
