# `build_mount_preview`

Previews mounting a component on a BUILD profile's side or a flat face of a solid body: where it goes and how far from which edges, the holes there it fits, each hole made with its size, depth and screw length, whose the holes are, what does not fit and the warnings, without changing the design.

A query of [Mount Component](../topics/mount-component.md). Asked as `{"query": "build_mount_preview", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `build_mount` |  |  |  |  | 's fields |
| `setup` |  |  |  |  | (`{face, holes}`: the picks `build_mount_setup` would take, for a component without its setup) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "at": {
    "from": "a",
    "occurrence": "O1",
    "offset": 100,
    "point": [
      10,
      1.5,
      150
    ]
  },
  "component": "Bracket",
  "hole": {
    "kind": "drill"
  },
  "query": "build_mount_preview",
  "repeat": {
    "count": 3,
    "distance": 120
  }
}
```

```json
{
  "at": {
    "geometry": {
      "body": "F5.b0",
      "face": "F5:top"
    },
    "occurrence": "O2",
    "point": [
      60.5,
      40.2,
      10
    ],
    "snap": 4
  },
  "component": "Bracket",
  "query": "build_mount_preview"
}
```

```json
{
  "at": {
    "geometry": {
      "body": "F5.b0",
      "face": "F5:top"
    },
    "occurrence": "O2",
    "point": [
      60.5,
      40.2,
      10
    ]
  },
  "component": "Bracket",
  "measure_from": {
    "edge": {
      "body": "F5.b0",
      "edge": "E{F5:side1|F5:top}"
    }
  },
  "query": "build_mount_preview"
}
```

## Result

what `build_mount` would do, nothing changed: `component`, `name`, `target` and `target_name` (the component it goes on), `profile`, `side`, `from` and `offset` (null on a flat face), `on_face`, `holes_in`, `holes_in_assembly`, `holes_note`, `blocked` ([Mount Component on a flat face](../topics/mount-component-on-a-flat-face.md)), `face`, `from_ends` (`{a, b}`: where the profile's end A and end B are), `lift`, `placement` (`origin`, `x`, `y`, `z` in the design), `holes` (each `frame`, `diameter`, `kind`, `size`, `drill`, `thread`, `depth`, `over_slot`, `at`, `screw_length`, `crossings`, `hardware`, `rivet_nut`, `existing`, `fit`), `warnings`; `moved` and `occurrence` for a component in the design; `copies` with `repeat` ([The preview](../topics/mount-component.md#the-preview))

## Also described in

- [Mount Component › Mounting](../topics/mount-component.md#mounting)
- [Mount Component › The preview](../topics/mount-component.md#the-preview)
- [Mount Component on a flat face › The preview's `on_face`](../topics/mount-component-on-a-flat-face.md#the-previews-on_face)
- [BUILD: profile assemblies › A part's automatic name › The standard a part is named by](../topics/build-profile-assemblies.md#the-standard-a-part-is-named-by)
