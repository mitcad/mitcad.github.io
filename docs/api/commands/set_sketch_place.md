# `set_sketch_place`

Keeps the occurrence a sketch of a component placed several times was made on, saved with the design: the application draws the sketch there while that occurrence is shown. Display state: an undo step that recomputes nothing. The timeline gives it as the sketch's place.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "set_sketch_place", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The sketch (either kind) |
| `occurrence` | string |  |  | no | The occurrence path from the root that leads to the sketch's component (O2, O1/O4); empty or left out: none kept |

## Example

```json
{
  "cmd": "set_sketch_place",
  "occurrence": "O2",
  "sketch": "F2"
}
```

```json
{
  "cmd": "set_sketch_place",
  "sketch": "F2"
}
```

## Result

Notes: keeps the occurrence a sketch of a component placed several times was made at, display state saved with the design; an undo step `Place Sketch4` that recomputes nothing (none when nothing changes); refused for a sketch that is not there, a feature that is no sketch, or a path that is not one or does not lead to the sketch's component; answer `{}` (see [Where a sketch of a component placed several times was made](../topics/sketch-commands.md#where-a-sketch-of-a-component-placed-several-times-was-made))

## Refusals and errors

- keeps the occurrence a sketch of a component placed several times was made at, display state saved with the design; an undo step `Place Sketch4` that recomputes nothing (none when nothing changes); refused for a sketch that is not there, a feature that is no sketch, or a path that is not one or does not lead to the sketch's component; answer `{}` (see [Where a sketch of a component placed several times was made](../topics/sketch-commands.md#where-a-sketch-of-a-component-placed-several-times-was-made))

## Also described in

- [Sketch commands › Where a sketch of a component placed several times was made](../topics/sketch-commands.md#where-a-sketch-of-a-component-placed-several-times-was-made)
- [Links between components in copies and moves](../topics/links-between-components-in-copies-and-moves.md)
