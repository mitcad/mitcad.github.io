# `set_sketch_place`

Keeps the occurrence a sketch of a component placed several times was made on, saved with the design: the application draws the sketch there while that occurrence is shown. Display state: an undo step that recomputes nothing. The timeline gives it as the sketch's place.

A command of [Where a sketch of a component placed several times was made](../topics/where-a-sketch-of-a-component-placed-several-times-was-made.md). Run as `{"cmd": "set_sketch_place", …}`.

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

## Refusals and errors

- Refused: a sketch that is not there, a feature that is no sketch, a path that is not one (`Bolt:2`) or does not lead to the sketch's component.

## In the reference

A component placed several times has one set of sketches, which the application draws at one of its occurrences: where the sketch was made (app/COMMANDS.md "A finished sketch stays where it was made"). A sketch whose plane or projections use another component's geometry finds that occurrence through its links (the timeline's `geometry_links`). For a sketch without links (on an origin plane, on its own component's face) the model keeps it, as display state saved with the design:

```json
{"cmd": "set_sketch_place", "sketch": "F4", "occurrence": "O2"}
```

- `sketch`: a sketch of either kind (`sketch`, `spatial_sketch`).
- `occurrence`: the occurrence path from the root (`O2`, `O1/O4`, as `set_isolation` names occurrences) that leads to the sketch's component, each occurrence placed in the one before it; empty or left out: none kept. A root's sketch takes only an empty one.
- An undo step `Place Sketch4` that recomputes nothing, unless nothing changes. The application sends it at Finish Sketch before the edit's steps are merged (`merge_undo`), so it is part of the edit's one step.
- Refused: a sketch that is not there, a feature that is no sketch, a path that is not one (`Bolt:2`) or does not lead to the sketch's component. Answer `{}`.
- The `timeline` gives the place kept as the sketch's `place` (`"O2"`) while the path is still in the design and leads to the sketch's component (an occurrence deleted: none, again after Undo). The file has it under `display` as `sketch_places` (`{"F4": "O2"}`); a design saved before has none, and the application draws its sketches as before.
