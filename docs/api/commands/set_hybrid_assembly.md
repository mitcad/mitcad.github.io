# `set_hybrid_assembly`

Allows components beside modelled bodies in the root (a hybrid assembly) without asking again, or asks again.

A command of [Moving features into components](../topics/moving-features-into-components.md). Run as `{"cmd": "set_hybrid_assembly", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `allowed` | boolean |  | `true` | no | Allowed |

## Example

```json
{
  "cmd": "set_hybrid_assembly"
}
```

```json
{
  "allowed": false,
  "cmd": "set_hybrid_assembly"
}
```

## In the reference

The application asks before it makes a component in a root with modelled bodies: Move into a New Component, Continue as Is or Cancel. "Don't ask again for this design" runs `set_hybrid_assembly` (undo step `Allow Hybrid Assembly`); the `document` query has `"hybrid_assembly": true` then, and the design file keeps `"hybrid_assembly": true`.

## Also described in

- [Moving features into components](../topics/moving-features-into-components.md)
