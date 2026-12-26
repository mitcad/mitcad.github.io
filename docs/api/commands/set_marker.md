# `set_marker`

Moves the timeline marker: the features from position on are rolled back.

A command of [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters). Run as `{"cmd": "set_marker", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `position` | integer |  |  | yes | The number of features before the marker |
| `entries` | integer |  |  | no | Of the timeline's entries (made and copied components) at that position, how many are before the marker, so that what is added next goes between two of them; all when left out. Not with temporary, hold_results or hold_placements |
| `hold_placements` | boolean |  | `false` | no | For a sketch edit, with what hold_results does: the occurrences are shown where they were before the move until the marker leaves the sketch, also those only a rolled-back joint places |
| `hold_results` | boolean |  | `false` | no | For a sketch edit: the results of the features rolled back stay in memory until the marker is back where it was, so moving it back evaluates none of them again |
| `temporary` | boolean |  | `false` | no | For a command's preview only: no undo step, no new revision; the marker must be put back before anything is committed or saved |

## Example

```json
{
  "cmd": "set_marker",
  "position": 2
}
```

```json
{
  "cmd": "set_marker",
  "entries": 1,
  "position": 2
}
```

## In the reference

- `set_marker` with `"temporary": true` evaluates a command editor's rollback without adding an undo step, dropping redo or changing the revision. The editor must restore the original marker with the same flag before committing an edit or saving. Cancellation leaves the marker, history, revision and displayed results unchanged. Ordinary marker moves keep their existing undo behavior.

## Also described in

- [Commands](../topics/commands.md)
- [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters)
- [Sketch-wide behaviour › A sketch edit's rolled-back results held](../topics/sketch-wide-behaviour.md#a-sketch-edits-rolled-back-results-held)
- [Where a sketch edit shows the components](../topics/where-a-sketch-edit-shows-the-components.md)
- [Geometry a later feature moves](../topics/geometry-a-later-feature-moves.md)
- [When components were made and copied](../topics/when-components-were-made-and-copied.md)
