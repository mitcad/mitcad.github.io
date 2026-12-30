# `set_feature_appearance`

Gives features an appearance that follows their faces: the faces each feature makes or changes at the timeline marker (as the feature_faces query lists them) show it, found again after every edit; a face's own appearance still comes first. One undo step.

A command of [Appearances that follow a feature's faces](../topics/appearances-that-follow-a-features-faces.md). Run as `{"cmd": "set_feature_appearance", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `features` | array of string |  |  | yes | The features (F7) |
| `appearance` | string or null |  |  | no | An appearance's id; null or left out: the features' faces no longer follow one (Default) |

## Example

```json
{
  "appearance": "paint_red",
  "cmd": "set_feature_appearance",
  "features": [
    "F4"
  ]
}
```

## Result

undo step `Set Appearance of Emboss1` / `Set Appearance of 2 Features` / `Clear Appearance of Emboss1` unless nothing changes; a feature that is not there, or with an appearance one without faces at the marker, is refused

## Refusals and errors

- undo step `Set Appearance of Emboss1` / `Set Appearance of 2 Features` / `Clear Appearance of Emboss1` unless nothing changes; a feature that is not there, or with an appearance one without faces at the marker, is refused

## In the reference

```json
{"cmd": "set_feature_appearance", "features": ["F4"], "appearance": "paint_red"}
{"query": "feature_faces", "uid": "F4"}
{"cmd": "set_feature_appearance", "features": ["F4"], "appearance": null}
```

## Also described in

- [Discard History](../topics/discard-history.md)
- [Convert to Features](../topics/convert-to-features.md)
- [Component libraries › Materials of inserted components](../topics/component-libraries.md#materials-of-inserted-components)
- [Appearances › Appearances of faces](../topics/appearances.md#appearances-of-faces)
- [Appearances that follow a feature's faces](../topics/appearances-that-follow-a-features-faces.md)
