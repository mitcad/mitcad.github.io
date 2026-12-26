# `merge_undo`

Merges the undo steps made since an undo depth into one step with this label.

A command of [Commands › Undo, revisions and the saved state](../topics/commands.md#undo-revisions-and-the-saved-state). Run as `{"cmd": "merge_undo", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `depth` | integer |  |  | yes | The undo depth before the steps (at most the current depth) |
| `label` | string |  |  | yes | The merged step's label |
| `sketch_steps` | boolean |  | `true` | no | True makes the sketch work steps the merged commands recorded one step per sketch (one tool's commands); false leaves them as recorded (a whole sketch edit of several tools) |

- The live server makes each model_command call one undo step already.

## Example

```json
{
  "cmd": "merge_undo",
  "depth": 2,
  "label": "Draw the outline"
}
```

## Result

undo_depth.

`undo_depth`. The undo steps after `depth` become one step named `label`, and the redo steps are dropped; with no step after `depth` nothing changes. The state and its revision stay, unless the merge drops a parameter that a deletion among the steps left (below). Unless `sketch_steps` is false, the sketch work steps the merged commands recorded become one per sketch ([The work steps of a sketch](../topics/sketch-wide-behaviour.md#the-work-steps-of-a-sketch)); `false` leaves them as recorded (a whole sketch edit of several tools, at Finish Sketch or Cancel Sketch, keeps a work step per tool). A `depth` past the last step is refused: `undo depth 5 is past the last step (3)`

## Refusals and errors

- A `depth` past the last step is refused: `undo depth 5 is past the last step (3)`

## In the reference

**Merging steps.** One user action is often several commands (a rectangle snapped to the origin is `sketch.add_point`, `sketch.rectangle` and a `coincident` constraint; a drag a `sketch.drag` per mouse move). The caller reads `undo_depth` (`document` query) before the action, runs its commands and merges them with `merge_undo`, or undoes back to that depth to take the action back. The library files the merged steps wrote go with the merged step. MCP's live server makes each `model_command` call one undo step by itself. Features that several of the merged steps deleted (the selected features deleted together, a command each) went together: the own parameter of one that a step left as a user parameter only because a feature deleted by a later step used it goes at the merge, and the state gets a new revision then.

- Every accepted command gives the state a new revision, also one that recomputes nothing (a rename, a named view); a rejected command, a command that changes nothing, a recompute and a preview keep it. Undo and redo take back the revision of the state they restore, so undoing to the saved state is unmodified again; `merge_undo` keeps the current revision, unless it drops such a parameter. A new command after undo gets a new revision even when it makes the same definition. `update_links` gives a new revision when it takes new bodies (no undo step).
- Classes (Classes of commands and queries): `undo`, `redo` and `merge_undo` are model commands; `undo` or `redo` is file IO when the state it restores has a sketch text whose font file is not stored in the design (computing it reads the font). `mark_saved` is file IO; `begin_command`, `restore_command` and `discard_command` are internal (the application's own).

## Also described in

- [Commands › Timeline and parameters](../topics/commands.md#timeline-and-parameters)
- [Preview › Several features in one preview](../topics/preview.md#several-features-in-one-preview)
- [Commands › Undo, revisions and the saved state](../topics/commands.md#undo-revisions-and-the-saved-state)
- [Sketch-wide behaviour › The sketch's axes and origin as entities](../topics/sketch-wide-behaviour.md#the-sketchs-axes-and-origin-as-entities)
- [Sketch-wide behaviour › The work steps of a sketch](../topics/sketch-wide-behaviour.md#the-work-steps-of-a-sketch)
- [Sketch commands › Where a sketch of a component placed several times was made](../topics/sketch-commands.md#where-a-sketch-of-a-component-placed-several-times-was-made)
- [3D sketch commands › Drawing in a 3D sketch › The application's drawing tools](../topics/3d-sketch-commands.md#the-applications-drawing-tools)
- [Feature definitions › construction_plane, construction_axis, construction_point › Points offset from a face and at coordinates](../topics/feature-definitions.md#points-offset-from-a-face-and-at-coordinates)
- [Placement by picked geometry › Gear Pair](../topics/placement-by-picked-geometry.md#gear-pair)
- [Annotations on drawing views › Colours, letters and hidden annotations](../topics/annotations-on-drawing-views.md#colours-letters-and-hidden-annotations)
- [Import and export › Design files of other formats as components](../topics/import-and-export.md#design-files-of-other-formats-as-components)
- [Materials › Material targets](../topics/materials.md#material-targets)
- [Comments](../topics/comments.md)
- [2D drafting: the Quick Select and Image Adjust dialogs](../topics/2d-drafting-the-quick-select-and-image-adjust-dialogs.md)
