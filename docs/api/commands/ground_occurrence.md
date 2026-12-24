# `ground_occurrence`

Grounds an occurrence where it is (joints and drags do not move it), or frees it.

A command of [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries). Run as `{"cmd": "ground_occurrence", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` | string |  |  | yes | The occurrence: its uid (O3), name (Bracket:1) or path from the root (O1/O4) |
| `grounded` | boolean |  | `true` | no | true grounds it, false frees it |

## Example

```json
{
  "cmd": "ground_occurrence",
  "occurrence": "O1"
}
```

```json
{
  "cmd": "ground_occurrence",
  "grounded": false,
  "occurrence": "Bracket:1"
}
```

## Result

none

## Also described in

- [Components and occurrences › Component commands and queries › Occurrences and placements in commands](../topics/components-and-occurrences.md#occurrences-and-placements-in-commands)
- [Joints › What recompute does](../topics/joints.md#what-recompute-does)
- [Joints › Joints in library designs](../topics/joints.md#joints-in-library-designs)
- [Ground first component](../topics/ground-first-component.md)
- [The first inserted occurrence grounded](../topics/the-first-inserted-occurrence-grounded.md)
