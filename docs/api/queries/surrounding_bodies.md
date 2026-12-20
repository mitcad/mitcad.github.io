# `surrounding_bodies`

Lists the bodies placed within a distance (1 mm by default) of one body where its occurrence places it, measured exactly between the placed shapes, touching ones included, each with whether it is shown and its distance.

A query of [Surrounding bodies](../topics/surrounding-bodies.md). Asked as `{"query": "surrounding_bodies", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` |  |  |  |  | (uid) |
| `occurrence` |  |  |  |  | (the path from the root by ids, `"O1/O4"`, that places it; none or `""` for a body of the root, and none for a component placed once) |
| `within` | value | mm | `1` | no | (mm, default 1, 0 or more) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "body": "F2.b0",
  "occurrence": "O1",
  "query": "surrounding_bodies",
  "within": 2
}
```

## Result

`within`; `anchor` {`body`, `occurrence`, `name`}; `bodies`: every other placed body whose shortest distance to it is at most `within`, the nearest first (then by body and occurrence), each `body`, `occurrence` (ids, `""` in the root), `name`, `visible` (as the `instances` query says: its own light bulb, its component's Bodies folder and every occurrence on its path), `distance` (mm, 0 for touching or overlapping bodies); `measured` (the pairs the kernel measured)

## In the reference

The 3D view's Show Surrounding Bodies (app/COMMANDS.md, "Show Surrounding Bodies") shows for a while the hidden bodies around a right-clicked body. The `surrounding_bodies` query says which bodies those are.

## Also described in

- [Surrounding bodies](../topics/surrounding-bodies.md)
