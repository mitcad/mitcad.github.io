# `placeholder`

An item skipped because it was suppressed or failed in the file (the `.f3d` import's `suppressed in the file`, `the file keeps no result for it ...`, `failed in the file: ...`; FreeCAD's `suppressed`…

A feature definition of type `placeholder` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Import and export › The import's outcomes on the timeline › Placeholders: placeholder](../topics/import-and-export.md#placeholders-placeholder).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "item_type": "ExtrudeFeature",
    "type": "placeholder"
  }
}
```

## In the reference

An item skipped because it was suppressed or failed in the file (the `.f3d` import's `suppressed in the file`, `the file keeps no result for it ...`, `failed in the file: ...`; FreeCAD's `suppressed in FreeCAD`) becomes a placeholder at its place, suppressed, named after the item (when the name is free, else `Placeholder<n>`), its note the report's note:

```json
{"type": "placeholder", "item_type": "ExtrudeFeature"}
```

It builds nothing; unsuppressed, it warns that it builds nothing. A placeholder of an item the file suppressed only through an item it depends on has a note ending `(suppressed through an item it depends on)`.
