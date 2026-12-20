# `add_named_view`

Saves a camera as a named view.

A command of [Named views](../topics/named-views.md). Run as `{"cmd": "add_named_view", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `eye` | array of number | mm |  | yes | Where the camera is, mm |
| `height` | number | mm |  | yes | The height the view shows, mm |
| `target` | array of number | mm |  | yes | What it looks at, mm |
| `up` | array of number |  |  | yes | Its up direction |
| `display_state` | string |  |  | no | A Display State by its name that the view brings with its camera; left out: the camera alone |
| `name` | string |  |  | no | Its name; the next free NamedView<n> when left out |
| `orthographic_faces` | boolean |  | `false` | no | Perspective with Orthographic Faces: orthographic while the view looks along a face direction |
| `perspective` | boolean |  | `false` | no | A perspective view (else orthographic) |
| `replace` | boolean |  | `false` | no | Replace a view of the same name instead of refusing |

## Example

```json
{
  "cmd": "add_named_view",
  "eye": [
    0,
    -200,
    0
  ],
  "height": 120,
  "name": "Front",
  "target": [
    0,
    0,
    0
  ],
  "up": [
    0,
    0,
    1
  ]
}
```

## Result

name.

`name`; undo step `Add Named View Detail` (`Change Named View Detail` when replaced) unless nothing changes

## Refusals and errors

- `name` (the next free `NamedView<n>` when left out), `eye`, `target` (points, mm), `up`, `perspective` (default false), `orthographic_faces` (default false: Perspective with Orthographic Faces, perspective but orthographic while the view looks along one of the six face directions; `perspective` then says what the view was saved in), `height` (mm of the model the view shows at the target), `replace` (default false: a name in use is refused), `display_state` (optional: a [Display State](../topics/display-states.md) by its name that the view brings with its camera; one that is not there is refused)
