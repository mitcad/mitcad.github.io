# `build_mount_shaft_preview`

Previews mounting a component as a shaft into a hole: where it goes, the shaft's and the hole's diameters, the depth and the fit warnings, without changing the design.

A query of [Mount Component: a shaft into a hole](../topics/mount-component-a-shaft-into-a-hole.md). Asked as `{"query": "build_mount_shaft_preview", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `build_mount_shaft` |  |  |  |  | 's fields, and `point` (top level: the pointer, in the Build host) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "component": "Rod",
  "point": [
    20,
    203,
    1
  ],
  "query": "build_mount_shaft_preview",
  "shaft": {
    "body": "F4.b0",
    "face": "F4:side0"
  }
}
```

## Result

the shaft mount previewed without changing the design: `component`, `name`, `kind` `shaft`, `placed` (whether a hole places it), `placement` (`origin`, `x`, `y`, `z` in the design), `shaft_diameter`, `hole_diameter`, `hole_length`, `blind`, `depth`, `mouth` and `inward` (in the design), `joint`, `warnings`; `moved` (the move from where the component is drawn now, as rows) and `occurrence` (its path from the root) when it has an occurrence in the Build host. With no `hole` and a `point`, the shaft's ghost with its tip at the point, turned as it is now
