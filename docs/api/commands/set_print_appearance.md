# `set_print_appearance`

Gives a solid body a print appearance: the height images of its faces' appearances come into the 3D print as relief, outwards from planes and cylinders. It is kept with the body; the body's shape, volume and drawings stay as they are, and only an export with print_textures writes the relief. The print_appearance query tells what a setting does on each face first. One undo step.

A command of [Print appearances](../topics/print-appearances.md). Run as `{"cmd": "set_print_appearance", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` | string |  |  | yes | The solid body |
| `setting` | object or null |  |  | no | The print appearance; null or left out takes the body's own away |

## Example

```json
{
  "cmd": "set_print_appearance",
  "setting": {
    "depth": 0.6
  },
  "uid": "F2.b0"
}
```

```json
{
  "cmd": "set_print_appearance",
  "setting": {
    "depth": 0.4,
    "detail": 0.3,
    "exclude": [
      "holes",
      "threads",
      "emboss"
    ],
    "faces": [
      "F2:end(r{c1})"
    ]
  },
  "uid": "F2.b0"
}
```

```json
{
  "cmd": "set_print_appearance",
  "setting": null,
  "uid": "F2.b0"
}
```

## Result

print_appearance (the setting in force, null without one).

`print_appearance` as the `bodies` query gives it; one undo step unless nothing changes

## In the reference

`setting`:

```json
{"cmd": "set_print_appearance", "uid": "F1.b0", "setting": {"depth": 0.4, "faces": ["F1:top"]}}
{"cmd": "set_print_appearance", "uid": "F1.b0"}
{"query": "print_appearance", "body": "F1.b0", "setting": {"depth": 0.4, "detail": 1}, "mesh": 50000}
{"cmd": "export", "path": "plate.3mf", "bodies": ["F1.b0"], "print_textures": true}
```

## Also described in

- [Print appearances](../topics/print-appearances.md)
