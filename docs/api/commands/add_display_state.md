# `add_display_state`

Saves the display as it is now as a Display State in the design: View > Show's kinds (the whole design's and each occurrence's), the folders' eyes, Isolate, the Origin folder and the light bulbs of features, bodies and occurrences. One undo step unless nothing changes.

A command of [Display States](../topics/display-states.md). Run as `{"cmd": "add_display_state", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | no | Its name; the next free DisplayState<n> when left out |
| `replace` | boolean |  | `false` | no | Replace a state of the same name instead of refusing |

## Example

```json
{
  "cmd": "add_display_state",
  "name": "Review"
}
```

## Result

name.

`name`; undo step `Add Display State Review` (`Change Display State Review` when replaced) unless nothing changes

## Refusals and errors

- `name` (the next free `DisplayState<n>` when left out), `replace` (default false: a name in use is refused)

## Also described in

- [Display States › Display States in renders, drawing views and exports](../topics/display-states.md#display-states-in-renders-drawing-views-and-exports)
