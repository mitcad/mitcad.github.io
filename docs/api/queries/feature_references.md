# `feature_references`

Lists the features a feature definition refers to and the components they are in.

A query of [Moving features and occurrences between components › Moving features into components](../topics/moving-features-and-occurrences-between-components.md#moving-features-into-components). Asked as `{"query": "feature_references", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `def` |  |  |  |  | (a definition as `add_feature` takes it) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "def": {
    "extent": {
      "distance": 10,
      "type": "distance"
    },
    "operation": "join",
    "profiles": [
      {
        "region": "r{c1}",
        "sketch": "F1"
      }
    ],
    "type": "extrude"
  },
  "query": "feature_references"
}
```

## Result

`features` it refers to, `components` they are in

## In the reference

- **`feature_references`** tells what a definition (a command panel's, before it is added) refers to: the features and the components they are in.

## Also described in

- [Moving features and occurrences between components › Moving features into components](../topics/moving-features-and-occurrences-between-components.md#moving-features-into-components)
