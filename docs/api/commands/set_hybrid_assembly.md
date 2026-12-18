# `set_hybrid_assembly`

Allows components beside modelled bodies in the root (a hybrid assembly) without asking again, or asks again.

A command of [Moving features and occurrences between components › Moving features into components](../topics/moving-features-and-occurrences-between-components.md#moving-features-into-components). Run as `{"cmd": "set_hybrid_assembly", …}`.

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

**The hybrid assembly prompt.** The application asks before it makes a component in a root with modelled bodies: Move into a New Component, Continue as Is or Cancel. "Don't ask again for this design" runs `set_hybrid_assembly` (undo step `Allow Hybrid Assembly`); the `document` query then has `"hybrid_assembly": true`, and the design file keeps `"hybrid_assembly": true`; `"allowed": false` makes the application ask again.

## Also described in

- [Moving features and occurrences between components › Moving features into components](../topics/moving-features-and-occurrences-between-components.md#moving-features-into-components)
