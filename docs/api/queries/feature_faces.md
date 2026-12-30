# `feature_faces`

Lists the faces a feature makes or changes on the bodies at the timeline marker, by body, as the Timeline's hover highlights them and an appearance that follows the feature paints them.

A query of [Appearances that follow a feature's faces](../topics/appearances-that-follow-a-features-faces.md). Asked as `{"query": "feature_faces", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  | (a feature) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "feature_faces",
  "uid": "F4"
}
```

## Result

`uid`, `name`, `bodies`: `[{"body", "faces" (indices in the body's face order), "names" (a name of each face: the feature's own where it has one)}]`, empty when the feature has no faces at the marker; `appearance` when one follows its faces

## In the reference

```json
{"cmd": "set_feature_appearance", "features": ["F4"], "appearance": "paint_red"}
{"query": "feature_faces", "uid": "F4"}
{"cmd": "set_feature_appearance", "features": ["F4"], "appearance": null}
```

- Only a body the linked feature or a later one set has its face names read for a link (a body's shape at the marker is its last setter's): the `bodies` query and `feature_faces` leave the other bodies' faces unread.

## Also described in

- [Deleting Build operations](../topics/deleting-build-operations.md)
- [Appearances that follow a feature's faces](../topics/appearances-that-follow-a-features-faces.md)
