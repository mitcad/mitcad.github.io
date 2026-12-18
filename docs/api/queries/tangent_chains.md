# `tangent_chains`

Lists the tangent chains of a body's edges at the timeline marker: what a pick takes with Tangent Chain on.

A query of [Queries › Tangent chains](../topics/queries.md#tangent-chains). Asked as `{"query": "tangent_chains", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` |  |  |  |  |  |
| `faces` | boolean |  | `false` | no | (default false), `edge` or `face` (optional) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "body": "F2.b0",
  "query": "tangent_chains"
}
```

## Result

`body` alone: `kind` `edges`, `chains`: the groups of two or more edges (names) that a fillet or chamfer with a tangent chain rounds together when one of them is selected. With `faces: true`: `kind` `faces`, `chains`: the groups of two or more faces (each by its first name) that a shell, draft, replace face or offset face with a tangent chain takes together. With `edge` (or `face`): `chain`, the chain that holds the edge (face), or the edge (face) alone, and `count`, its length. An edge or face the body lacks is an error; a missing edge's error lists existing edges that share a face with it ([Suggestions for an edge that is not found](../topics/identities-and-names.md#suggestions-for-an-edge-that-is-not-found))

## Refusals and errors

- An edge or face the body lacks is an error; a missing edge's error lists existing edges that share a face with it ([Suggestions for an edge that is not found](../topics/identities-and-names.md#suggestions-for-an-edge-that-is-not-found))

## Also described in

- [Identities and names › Suggestions for an edge that is not found](../topics/identities-and-names.md#suggestions-for-an-edge-that-is-not-found)
- [Queries](../topics/queries.md)
- [Feature definitions › Patterns › path_pattern](../topics/feature-definitions.md#path_pattern)
- [Feature definitions › What roundings and bevels share › Tangent chains of the dressups](../topics/feature-definitions.md#tangent-chains-of-the-dressups)
- [Feature definitions › offset_face](../topics/feature-definitions.md#offset_face)
