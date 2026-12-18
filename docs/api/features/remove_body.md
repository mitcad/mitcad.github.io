# `remove_body`

Takes the bodies out of the design (`RemoveBody<n>`): the features before it keep their results, and a later feature that refers to a removed body fails.

A feature definition of type `remove_body` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › remove_body](../topics/feature-definitions.md#remove_body).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "bodies": [
      "F4.b1"
    ],
    "type": "remove_body"
  }
}
```

## In the reference

```json
{"type": "remove_body", "bodies": ["F4.b1"]}
```

Takes the bodies out of the design (`RemoveBody<n>`): the features before it keep their results, and a later feature that refers to a removed body fails. A body is listed once. A listed piece of a split that the split no longer makes after an upstream edit is passed by with a warning ([Body ids of a split's pieces](../topics/feature-definitions.md#body-ids-of-a-splits-pieces)).
