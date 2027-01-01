# `link_items`

Lists what a page's link can be about, by the words of its name, or what is at a spot of the model, with the link to write for each.

A query of [Notebook](../topics/notebook.md). Asked as `{"query": "link_items", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `text` |  |  |  |  |  |
| `component` |  |  |  |  |  |
| `at` |  |  |  |  | (what is at that spot) |
| `limit` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "link_items",
  "text": "rib"
}
```

## Result

`items`, each with its `target` and the `link` to write; `total`

## In the reference

A target is `{"item": …}` with a [comment's target](../topics/comments.md), `{"component": "C2"}`, `{"annotation": 3}`, `{"place": 2}`, `{"todo": 12}`, `{"page": 1}`, `{"file": 1}` or `{"drawing": …}`, as `link_items` gives it.

## Also described in

- [Notebook](../topics/notebook.md)
