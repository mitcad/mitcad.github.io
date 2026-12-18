# `build_host`

Gives the BUILD host: the component new BUILD parts go into.

A query of [BUILD: profile assemblies › Queries](../topics/build-profile-assemblies.md#queries). Asked as `{"query": "build_host", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "build_host"
}
```

## Result

the BUILD host (*Where parts go*): `component` (its uid), `name`, `path` (its first occurrence path from the root, uids joined by `/`, `""` for the root) and `active` (the active component); the app gives paths from it and points in its coordinates

## Also described in

- [BUILD: profile assemblies › Placement](../topics/build-profile-assemblies.md#placement)
