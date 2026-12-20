# `release_pattern_copy`

Releases one copy made by a Rectangular, Circular or Path Pattern, a Mirror or a Pattern at Points of components: it becomes an ordinary occurrence at its current placement, which can be moved, jointed, deleted or made unique, and the pattern no longer makes it, also after its quantities change. One undo step; undo gives the copy back to the pattern.

A command of [Datums and patterns of components in an assembly › Release a copy from its pattern](../topics/datums-and-patterns-of-components-in-an-assembly.md#release-a-copy-from-its-pattern). Run as `{"cmd": "release_pattern_copy", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` | string |  |  | yes | The copy: an occurrence uid (O7), name (Bolt:3) or path from the root (O1/O7) |

## Example

```json
{
  "cmd": "release_pattern_copy",
  "occurrence": "O7"
}
```

## Result

occurrence, name, pattern.

`occurrence`, `name`, `pattern` (the feature it was released from)

## In the reference

```json
{"cmd": "release_pattern_copy", "occurrence": "O7"}
```

## Also described in

- [Splits › Mirrored components of asymmetric components](../topics/splits.md#mirrored-components-of-asymmetric-components)
- [Datums and patterns of components in an assembly › Release a copy from its pattern](../topics/datums-and-patterns-of-components-in-an-assembly.md#release-a-copy-from-its-pattern)
