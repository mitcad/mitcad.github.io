# `remove_body`

Takes bodies out of the design (`RemoveBody<n>`): a split's unwanted piece, or a tool body not wanted any more, without hiding it.

A feature definition of type `remove_body` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › remove_body](../topics/feature-definitions.md#remove_body).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | the bodies to remove, each listed once. |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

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

Takes bodies out of the design (`RemoveBody<n>`): a split's unwanted piece, or a tool body not wanted any more, without hiding it.

```json
{"type": "remove_body", "bodies": ["F4.b1"]}
```

- `bodies`: the bodies to remove, each listed once.

The features before it keep their results, and a later feature that refers to a removed body fails. A listed piece of a split that the split does not make any more after an upstream edit is passed by with a warning (`body F4.b1 is a piece Extrude2 no longer makes (its pieces changed): nothing to remove`; [Body ids of a split's pieces](../topics/splits.md#body-ids-of-a-splits-pieces)). Mesh bodies are removed as any body. Save Component as Design and Create Components from Bodies write a `remove_body` where they take a component's bodies out of the design ([Saving a component as a design](../topics/saving-a-component-as-a-design.md)).

A `remove_body` of every piece below a volume (`{"smaller_than": …}`) is not offered: a definition's values are lengths, angles or unitless numbers, and a size filter over a component's bodies would take small bodies that are no fragments as well; with the ids kept, the named pieces stay right.
