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

`features`, `marker`, `bodies` (count), `undo`, `redo` (labels or null), `redo_revision` (the revision of the state Redo brings back, which no other state had, or null), `undo_depth`, `pose_undo` and `pose_redo` (a drag's pose that comes first, only while there is one: [The history of drag poses](../topics/the-history-of-drag-poses.md)), `units` {`length`, `angle`, `length_display` ([Fractional inch display and input](../topics/values.md#fractional-inch-display-and-input)), `sketch_length_decimals` (the places of sketch lengths in the design's unit), `sketch_length_decimals_by_unit` (the places of every length unit by its symbol, 4 for one without a choice), `sketch_length_trim`, `sketch_angle_decimals`, `sketch_angle_trim` (`set_units`)}, `warnings` (what loading the file changed, such as renamed parameters), `revision`, `modified` (not the state last marked saved), `names_replaced` (true, only while the design is modified by nothing but its opening: [`mark_saved`](../topics/commands.md#undo-revisions-and-the-saved-state)), `display` {`origin`, `isolated`}, `export_on_save` (the formats a save writes too, only while any is ticked: [Export on Save](../topics/export-on-save.md)); with components `components`, `occurrences` (counts), `active_component`

## Also described in

- [Values › Fractional inch display and input](../topics/values.md#fractional-inch-display-and-input)
- [Caches › Memory cache and diagnostics](../topics/caches.md#memory-cache-and-diagnostics)
- [Commands › Undo, revisions and the saved state](../topics/commands.md#undo-revisions-and-the-saved-state)
- [Files and version history › Design files](../topics/files-and-version-history.md#design-files)
- [Files and version history › Comparison of versions](../topics/files-and-version-history.md#comparison-of-versions)
- [Export on Save in the design file](../topics/export-on-save-in-the-design-file.md)
- [Parameters › Parameter limits](../topics/parameters.md#parameter-limits)
- [Sketch-wide behaviour › Sketch length decimal places](../topics/sketch-wide-behaviour.md#sketch-length-decimal-places)
- [Show Dimensions of a sketch](../topics/show-dimensions-of-a-sketch.md)
- [Center of Mass](../topics/center-of-mass.md)
- [Components and occurrences › Selectable of a whole occurrence](../topics/components-and-occurrences.md#selectable-of-a-whole-occurrence)
- [Moving items between components › Moving features into components](../topics/moving-items-between-components.md#moving-features-into-components)
- [Joints › Joints drawn in the view](../topics/joints.md#joints-drawn-in-the-view)
- [An occurrence's origin drawn by its eye](../topics/an-occurrences-origin-drawn-by-its-eye.md)
- [The history of drag poses](../topics/the-history-of-drag-poses.md)
- [Mount frames › Origins of inserted components](../topics/mount-frames.md#origins-of-inserted-components)
- [Import and export › .f3d import with the timeline › Components of other documents in an .f3d design](../topics/import-and-export.md#components-of-other-documents-in-an-f3d-design)
- [Visibility and display](../topics/visibility-and-display.md)
- [Visibility and display › View › Show of the whole design](../topics/visibility-and-display.md#view--show-of-the-whole-design)
- [Visibility and display › The eyes of a component's folders](../topics/visibility-and-display.md#the-eyes-of-a-components-folders)
