# 2D drafting: the Quick Select and Image Adjust dialogs

The Drawing workspace offers Quick Select and Image Adjust as dialogs too (app/COMMANDS.md "2D drafting: the Quick Select and Image Adjust dialogs"); they run the same commands as the command line's `qselect`, `imageadjust` and `pdfadjust`:

- **Quick Select** asks `drafting_quick_select_choices` (below) for what each choice offers and selects with `drafting_select` `how` `filter`. Its *Append to current selection* is the filter's **`append`**: `true` adds what `apply` `include` or `exclude` finds to the selection instead of replacing it (`apply` `append` stays `include` with it).

```json
{"cmd": "drafting_select", "drawing": "D1", "how": "filter",
 "filter": {"type": "CIRCLE", "property": "layer", "operator": "equals",
            "value": "Holes", "apply": "exclude", "append": true}}
```

- **Image Adjust** changes the selected images or PDF underlays with `drafting_adjust_image` while its values change (the view shows them at once), then merges those steps into one with `merge_undo`; Cancel takes them back with `undo` (`keep_redo` false).
- **On the command line** (`drafting_command_line`) a dash before a command's name (`-qselect`, `-imageadjust`) runs its steps, as typed without it: the app opens the dialog for the name typed alone and runs the steps for the name with the dash.

## `drafting_quick_select_choices` query

```json
{"query": "drafting_quick_select_choices", "drawing": "D1",
 "scope": "space", "type": "CIRCLE", "property": "layer"}
```

- `drawing`, `sheet` (its paper space; left out, the model space) as `drafting_select`; `scope` (`space`, the default, or `selection`), `type` (a DXF type; left out or `multiple`, every type) and `property` (left out, or one the type has not: the type's first) as Quick Select's `filter` has them.
- Answer: `drawing`; `selected` (how many entities are selected in the space: *Current Selection* is offered when there are some); `scope`; `types` (the object types of the space or the selection, each `type` and `name` as the Properties palette names it); `type` (the type chosen, null for every type); `properties` (`id`, `label`: the common ones, the type's name or style, its own values); `property` (the one chosen); `operators` (`id`, `label`: those that compare it); `values` (the texts the value can be chosen from, each as Quick Select reads it: the drawing's layers; `ByLayer`, `ByBlock` and the line types; the line weights `ByLayer`, `ByBlock`, `Default` and the standard weights in millimeters; the colors `ByLayer`, `ByBlock`, the standard colors by name and the other colors the entities of the type there have; a transparency's `ByLayer` and `ByBlock`; a block reference's blocks, a hatch's patterns, an image's files; the type's styles; empty where the value is typed: numbers, texts, points, more than 1 000 values).
- It changes nothing and makes no undo step.
