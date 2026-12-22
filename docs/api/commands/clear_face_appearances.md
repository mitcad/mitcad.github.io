# `clear_face_appearances`

Takes every face appearance of a body away.

A command of [Appearances › Appearances of faces](../topics/appearances.md#appearances-of-faces). Run as `{"cmd": "clear_face_appearances", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` | string |  |  | yes | The body |

## Example

```json
{
  "cmd": "clear_face_appearances",
  "uid": "F2.b0"
}
```

## Result

undo step `Clear Face Appearances of Body1` unless the body has none

## Also described in

- [Appearances that follow a feature's faces › Filament materials of single faces](../topics/appearances-that-follow-a-features-faces.md#filament-materials-of-single-faces)
