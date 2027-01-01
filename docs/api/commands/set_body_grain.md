# `set_body_grain`

Sets the way a body's wood grain runs: a direction in the body's own coordinates (the coordinates of the component its shape is modeled in), kept as a unit vector; without along it is cleared and the grain runs along each face's longest side again (or along a Build panel's own Grain). Textures laid along the grain (the woods, plywoods and panels) follow it in the views, the renders and the exports: faces within 60 degrees of it take it, the faces across it show end grain. A move or an align that turns the body turns it too. Nothing is recomputed; one undo step unless nothing changes.

A command of [A body's grain direction](../topics/a-bodys-grain-direction.md). Run as `{"cmd": "set_body_grain", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` | string |  |  | yes | The body (its uid, F2.b0) |
| `along` | array of number |  |  | no | A direction (any length) in the body's own coordinates the grain runs along, e.g. [0, 1, 0] |

## Example

```json
{
  "along": [
    0,
    1,
    0
  ],
  "cmd": "set_body_grain",
  "uid": "F2.b0"
}
```

```json
{
  "cmd": "set_body_grain",
  "uid": "F2.b0"
}
```

## Result

grain (the body's own direction), null when cleared.

`grain`: the body's own direction after it (null when cleared); undo step `Set Grain Direction of Body1` / `Clear Grain Direction of Body1` unless nothing changes; it recomputes nothing

## In the reference

```json
{"cmd": "set_body_grain", "uid": "F2.b0", "along": [0, 300, 0]}
→ {"grain": [0.0, 1.0, 0.0]}
{"cmd": "set_body_grain", "uid": "F2.b0"}
→ {"grain": null}
```

The application: the Appearance tool's **Grain** and **Grain Direction** rows (app/COMMANDS.md, *Appearance tool: grain direction*) send it in the tool's one undo step; the Browser's tooltip of a body with one says *Grain along a chosen direction*. MCP: `set_body_grain`.

## Also described in

- [Component libraries › Materials of inserted components](../topics/component-libraries.md#materials-of-inserted-components)
- [BUILD: profile assemblies › Classes](../topics/build-profile-assemblies.md#classes)
- [A body's grain direction](../topics/a-bodys-grain-direction.md)
- [Appearances › Textures](../topics/appearances.md#textures)
