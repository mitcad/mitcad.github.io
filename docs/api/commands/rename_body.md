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

- [Reference Faces and Reference Edges](../topics/reference-faces-and-reference-edges.md)
- [Reference Geometry collections](../topics/reference-geometry-collections.md)
- [Copies' looks and body names of a linked design](../topics/copies-looks-and-body-names-of-a-linked-design.md)
- [Names by formulas](../topics/names-by-formulas.md)
- [Folders of the Bodies folder](../topics/folders-of-the-bodies-folder.md)
