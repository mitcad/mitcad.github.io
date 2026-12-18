# `document`

Gives the state of a document: its features and timeline marker, the number of bodies, the undo and redo labels, its units, its revision and whether it has unsaved changes.

A query of [Queries](../topics/queries.md). Asked as `{"query": "document", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "document"
}
```

## Result

`features`, `marker`, `bodies` (count), `undo`, `redo` (labels or null), `redo_revision` (the revision of the state Redo brings back, which no other state had, or null), `undo_depth`, `units` {`length`, `angle`}, `warnings` (what loading the file changed, such as renamed parameters), `revision`, `modified` (not the state last marked saved), `display` {`origin`, `isolated`}; with components `components`, `occurrences` (counts), `active_component`

## Also described in

- [Commands › Undo, revisions and the saved state](../topics/commands.md#undo-revisions-and-the-saved-state)
- [Import and export › .f3d import with the timeline › Components of other documents](../topics/import-and-export.md#components-of-other-documents)
- [Selectable bodies and sketches](../topics/selectable-bodies-and-sketches.md)
- [Fractional inch display and input](../topics/fractional-inch-display-and-input.md)
- [Selectable of a whole occurrence](../topics/selectable-of-a-whole-occurrence.md)
- [Sketch length decimal places](../topics/sketch-length-decimal-places.md)
- [New-design sketch display: lengths and angles](../topics/new-design-sketch-display-lengths-and-angles.md)
- [Systems on mount frames and grid boards edge to edge](../topics/systems-on-mount-frames-and-grid-boards-edge-to-edge.md)
- [Joints drawn in the view by their eyes](../topics/joints-drawn-in-the-view-by-their-eyes.md)
- [Files and version history › Design files](../topics/files-and-version-history.md#design-files)
- [Files and version history › Comparison of versions](../topics/files-and-version-history.md#comparison-of-versions)
- [Caches › Memory cache and diagnostics](../topics/caches.md#memory-cache-and-diagnostics)
- [Moving features into components](../topics/moving-features-into-components.md)
- [Parameter limits](../topics/parameter-limits.md)
- [Center of Mass](../topics/center-of-mass.md)
- [View › Show of the whole design](../topics/view--show-of-the-whole-design.md)
- [The eyes of a component's folders](../topics/the-eyes-of-a-components-folders.md)
- [Show Dimensions of a sketch](../topics/show-dimensions-of-a-sketch.md)
