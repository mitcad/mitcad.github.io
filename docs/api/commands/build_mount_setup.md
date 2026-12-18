# `build_mount_setup`

Gives a component of the design its mount setup for Mount Component: the flat face it lies on and its mount holes, picked on its bodies, stored as mount:<name> joint origins of the component (a face frame, and hole frames with their diameters). One undo step.

A command of [Mount Component](../topics/mount-component.md). Run as `{"cmd": "build_mount_setup", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The component (uid or name) |
| `face` | object |  |  | yes | The flat face it lies on: {"body", "face"} of one of its bodies |
| `holes` | array of object |  |  | yes | Its mount holes on that face: each a round edge (its rim, {"body", "edge"}) or a hole's face ({"body", "face"}) |
| `name` | string |  |  | no | The face frame's name; left out: base (the holes are hole_1, hole_2, ...) |

## Example

```json
{
  "cmd": "build_mount_setup",
  "component": "Bracket",
  "face": {
    "body": "F2.b0",
    "face": "F2:bottom"
  },
  "holes": [
    {
      "body": "F2.b0",
      "face": "F3:side1"
    }
  ]
}
```

## Result

component, face (feature, name), holes (feature, name, diameter). Refusals in words: no bodies or only meshes, a face that is not flat, a hole not square to the face, a hole picked twice, a face name in use. The build_mount_holes query lists the face's holes. model_reference {"section": "Mount Component"}.

`{component, face: {feature, name}, holes: [{feature, name, diameter}]}`; one undo step `Mount Setup of <name>` ([Mount setup](../topics/mount-component.md#mount-setup))

## Refusals and errors

- Refusals in words: no bodies or only meshes, a face that is not flat, a hole not square to the face, a hole picked twice, a face name in use.

## Also described in

- [Mount Component](../topics/mount-component.md)
- [Mount Component › Mount setup](../topics/mount-component.md#mount-setup)
- [Mount Component › The preview](../topics/mount-component.md#the-preview)
- [Mount Component › The mounts listed](../topics/mount-component.md#the-mounts-listed)
- [Mount Component › Replace Component of a Build part or a mounted component](../topics/mount-component.md#replace-component-of-a-build-part-or-a-mounted-component)
- [Mount Component: a shaft into a hole](../topics/mount-component-a-shaft-into-a-hole.md)
