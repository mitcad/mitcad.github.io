# `rename_body`

Renames a body, by a name or by a text formula (one of the two). A name takes off the body's formula; a formula's value becomes the name and follows its parameters.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "rename_body", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` | string |  |  | yes | The body (its uid, F2.b0) |
| `formula` | string |  |  | no | A text formula giving the name, e.g. concat(Wood; ' top'): refused when it cannot be evaluated, gives an empty name or one another body of the component has; leave out with name |
| `name` | string |  |  | no | Its new name (unique in its component); leave out with formula |

## Example

```json
{
  "cmd": "rename_body",
  "name": "Lid",
  "uid": "F2.b0"
}
```

```json
{
  "cmd": "rename_body",
  "formula": "'Lid ' & Width",
  "uid": "F2.b0"
}
```

## Result

name.

with `formula`: `name`, the name it gives

## Also described in

- [Names by formulas](../topics/names-by-formulas.md)
- [Feature definitions › reference_faces, reference_edges › What a reference makes](../topics/feature-definitions.md#what-a-reference-makes)
- [Feature definitions › reference_faces, reference_edges › Reference Geometry in exported files](../topics/feature-definitions.md#reference-geometry-in-exported-files)
- [Bodies › Looks and body names of a linked design's bodies](../topics/bodies.md#looks-and-body-names-of-a-linked-designs-bodies)
- [Visibility and display › Folders of the Bodies folder](../topics/visibility-and-display.md#folders-of-the-bodies-folder)
