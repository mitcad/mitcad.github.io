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

merges the undo steps after `depth` into one step named `label` (clears redo), and, unless `sketch_steps` is false, the sketch work steps they recorded into one per sketch (The work steps of a sketch); `sketch_steps: false` leaves the work steps as recorded (a whole sketch edit at Finish Sketch or Cancel Sketch); `undo_depth`. Refuses a `depth` past the last step

## Refusals and errors

- Refuses a `depth` past the last step

## In the reference

- Every accepted command gives the state a new revision, also one that recomputes nothing (a rename, a named view); a rejected command, a command that changes nothing, a recompute and a preview keep it. Undo and redo take back the revision of the state they restore, so undoing to the saved state is unmodified again; `merge_undo` keeps the current revision. A new command after undo gets a new revision even when it makes the same definition. `update_links` gives a new revision when it takes new bodies (no undo step).

## Also described in

- [Commands › Undo, revisions and the saved state](../topics/commands.md#undo-revisions-and-the-saved-state)
- [Import and export › Design files of other formats as components](../topics/import-and-export.md#design-files-of-other-formats-as-components)
- [Insert DXF: splines the geometry kernel builds](../topics/insert-dxf-splines-the-geometry-kernel-builds.md)
- [Drawing annotation colors](../topics/drawing-annotation-colors.md)
- [Material targets](../topics/material-targets.md)
- [Several features in one preview](../topics/several-features-in-one-preview.md)
- [Construction points offset from a face and at coordinates](../topics/construction-points-offset-from-a-face-and-at-coordinates.md)
- [Where a sketch of a component placed several times was made](../topics/where-a-sketch-of-a-component-placed-several-times-was-made.md)
- [The sketch's axes and origin as entities](../topics/the-sketchs-axes-and-origin-as-entities.md)
- [Placement by picked geometry › Gear Pair](../topics/placement-by-picked-geometry.md#gear-pair)
- [Comments](../topics/comments.md)
- [3D sketches: `spatial_sketch` and `sketch3d`](../topics/3d-sketches-spatial_sketch-and-sketch3d.md)
- [The work steps of a sketch](../topics/the-work-steps-of-a-sketch.md)
