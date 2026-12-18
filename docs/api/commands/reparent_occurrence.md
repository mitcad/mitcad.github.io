# `reparent_occurrence`

Moves an occurrence (and others of the same parent) under another parent, staying where it is in space.

A command of [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries). Run as `{"cmd": "reparent_occurrence", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` | string |  |  | yes | The occurrence: occurrence ids from the root, "O1/O4"; "" the root itself |
| `parent` | string |  |  | no | The new parent's occurrence path from the root ("O1/O4"); "" or left out: the root |
| `with` | array of string |  | `[]` | no | More occurrences of the same parent that go along, by their paths from the root |

## Example

```json
{
  "cmd": "reparent_occurrence",
  "occurrence": "O3",
  "parent": "O1"
}
```

```json
{
  "cmd": "reparent_occurrence",
  "occurrence": "O1/O4",
  "with": [
    "O1/O5"
  ]
}
```

## Result

as model_reference {"section": "Moving an occurrence to another parent"} says.

see Moving an occurrence to another parent

## Also described in

- [Curve on Face over several faces through copies, moves, saves and replacements](../topics/curve-on-face-over-several-faces-through-copies-moves-saves-and-replacements.md)
- [Sketch profiles of other components through copies, moves, saves and replacements](../topics/sketch-profiles-of-other-components-through-copies-moves-saves-and-replacements.md)
- [Free Move by values](../topics/free-move-by-values.md)
- [Moving an occurrence to another parent](../topics/moving-an-occurrence-to-another-parent.md)
- [Folders of a component's occurrences](../topics/folders-of-a-components-occurrences.md)
- [Linked parts of a design](../topics/linked-parts-of-a-design.md)
- [Selection sets](../topics/selection-sets.md)
- [Interference checks kept in the document](../topics/interference-checks-kept-in-the-document.md)
