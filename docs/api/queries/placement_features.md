# `placement_features`

Lists, in timeline order, the features that insert, move or join the given occurrences and bodies: what made, links or patterns an occurrence, Move/Copy and Capture Position of it or of the body, joints and rigid groups that use it; and the timeline's entries of the occurrences. Nothing changes.

A query of [Queries › The features that insert, move or join picks](../topics/queries.md#the-features-that-insert-move-or-join-picks). Asked as `{"query": "placement_features", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `picks` |  |  |  | no | each `occurrence` (a path from the root; `""` or left out for the root) and optionally `body` |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "picks": [
    {
      "occurrence": "O1"
    },
    {
      "body": "F2.b0",
      "occurrence": "O2"
    }
  ],
  "query": "placement_features"
}
```

## Result

`features`: the uids of the features that insert, move or join one of the picks, each once, in Timeline order (below); `entries`: the occurrences among the picks that have a Timeline entry, in Timeline order

## In the reference

Nothing changes.

```json
{"query": "placement_features",
 "picks": [{"occurrence": "O1/O4", "body": "F2.b0"}, {"occurrence": "O2"}]}
→ {"features": ["F5", "F9", "F12"], "entries": ["O2"]}
```

## Also described in

- [Queries](../topics/queries.md)
- [Queries › The features that insert, move or join picks](../topics/queries.md#the-features-that-insert-move-or-join-picks)
