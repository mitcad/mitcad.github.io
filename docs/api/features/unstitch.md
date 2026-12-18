# `unstitch`

A body taken apart into surface bodies: each face in `faces` its own new body (`<feature>.b0`, `.b1`, … in the order named) and the faces left one surface body that keeps the body's id.

A feature definition of type `unstitch` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › unstitch](../topics/feature-definitions.md#unstitch).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F1.b0",
    "faces": [
      "F1:end(r{…})"
    ],
    "type": "unstitch"
  }
}
```

## In the reference

```json
{"type": "unstitch", "body": "F1.b0", "faces": ["F1:end(r{…})"]}
```

A body taken apart into surface bodies: each face in `faces` its own new body (`<feature>.b0`, `.b1`, … in the order named) and the faces left one surface body that keeps the body's id. Without `faces` every face comes apart: the first stays the body, each other one a new body. A solid comes apart into surfaces; the faces keep their names. A face taken out and its body removed can be patched back into a solid ([patch](../topics/feature-definitions.md#patch)'s `stitch`). Inputs, code and tests: [Surface modelling](../topics/surface-modelling.md).
