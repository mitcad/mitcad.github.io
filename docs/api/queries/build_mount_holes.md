# `build_mount_holes`

Lists the holes of a component's mount face with their centres and diameters (with like, those of a picked hole's size) and tells whether the component has its mount setup.

A query of [Mount Component](../topics/mount-component.md). Asked as `{"query": "build_mount_holes", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` |  |  |  |  |  |
| `face` |  |  |  | no | (optional) |
| `like` |  |  |  | no | (optional, a hole pick) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "component": "Bracket",
  "face": {
    "body": "F3.b0",
    "face": "F3:bottom"
  },
  "query": "build_mount_holes"
}
```

## Result

`holes`: the round hole faces of the face whose axes cross it square and open on it, each once, with `centre` (the component's coordinates), `world` (where the component is first placed), `diameter`, `edge` (the rim on the face) and `face`; a slot once with `slot: true`, `face` one of its walls and no `edge`; with `like`, those of its diameter (within 0.01 mm): picking one hole offers all holes of its size. `count`; `setup` (whether the component has its mount setup: a face frame and a hole frame with a diameter); without `face` only `setup`, with no holes

## Also described in

- [Mount Component › Mount setup](../topics/mount-component.md#mount-setup)
