# `set_folder_visible`

The eye of a component's Bodies, Sketches or Construction folder, of its origin and joint origins (origins), or of the root's Annotations folder: a hidden folder hides all it holds. The Joints folder (joints) is hidden until shown: shown, it draws the frames of every joint of the component.

A command of [Visibility and display › The eyes of a component's folders](../topics/visibility-and-display.md#the-eyes-of-a-components-folders). Run as `{"cmd": "set_folder_visible", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `folder` | one of `bodies`, `sketches`, `construction`, `annotations`, `origins`, `joints` |  |  | yes | The folder |
| `visible` | boolean |  |  | yes | Shown or hidden |
| `component` | string |  |  | no | The component by uid or name; the root's when left out (the only one with annotations) |

## Example

```json
{
  "cmd": "set_folder_visible",
  "folder": "sketches",
  "visible": false
}
```

## Result

undo step `Hide Sketches` / `Show Bodies` / `Hide Construction` / `Hide Annotations` / `Show Origins of Plate` / `Hide Origins of Plate` (the root's without a name) / `Show Joints` / `Hide Joints`; a component that is not there is refused, and `annotations` of another component than the root (`only the root has an Annotations folder`)

## Refusals and errors

- undo step `Hide Sketches` / `Show Bodies` / `Hide Construction` / `Hide Annotations` / `Show Origins of Plate` / `Hide Origins of Plate` (the root's without a name) / `Show Joints` / `Hide Joints`; a component that is not there is refused, and `annotations` of another component than the root (`only the root has an Annotations folder`)

## Also described in

- [Options of inserted components](../topics/options-of-inserted-components.md)
- [Joints › Joints drawn in the view](../topics/joints.md#joints-drawn-in-the-view)
- [An occurrence's origin drawn by its eye](../topics/an-occurrences-origin-drawn-by-its-eye.md)
- [Mount frames › Origins of inserted components](../topics/mount-frames.md#origins-of-inserted-components)
