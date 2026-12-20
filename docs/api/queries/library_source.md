# `library_source`

Gives the design file of a library source as the design keeps it, at the version its components are pinned to.

A query of [Options of inserted components](../topics/options-of-inserted-components.md). Asked as `{"query": "library_source", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `source` |  |  |  |  | (`S1`, a derived part's `source`) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "library_source",
  "source": "S1"
}
```

## Result

`source`, `name`, `library` (its id), `version` (`v1.0.0 (3f9a2c1)`), `sha256` and `text`: the source's design file as the design keeps it, at the version its parts are pinned to (null while it is a reference into the project's store not read yet); an unknown source is refused. Class `model`

## Refusals and errors

- `source`, `name`, `library` (its id), `version` (`v1.0.0 (3f9a2c1)`), `sha256` and `text`: the source's design file as the design keeps it, at the version its parts are pinned to (null while it is a reference into the project's store not read yet); an unknown source is refused.

## In the reference

**A library source's design.** `library_source` gives the design a derived part is made from; the application's Open Source Design writes the `text` to a file of its cache and opens that read-only.

## Also described in

- [Options of inserted components](../topics/options-of-inserted-components.md)
