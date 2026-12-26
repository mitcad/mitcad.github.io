# When components were made and copied

An operation that places a component without a feature of its own leaves an **entry** in the timeline, between the features: `timeline` lists them, `set_marker` and `reorder_feature` can go between two of them. An entry evaluates nothing and counts as no feature: `marker`, `position` and `index` stay feature counts, and rolling the marker back before an entry hides no component.

The `timeline` query, when the design has any:

- `entries`, in timeline order, each with
  - `occurrence`: the occurrence the operation placed (one entry each);
  - `kind`: `new_component` (`create_component`), `paste` (`copy_occurrence`), `paste_new`, `move_features` and `move_to_component` (`move_to_component` without and with a new `destination`; `move_history_into_component` is `move_features`, in the place of the feature it takes away), `insert_component` and `insert_from_library` (`insert_component` with `link` false, or of a component the design has already in the same values);
  - `name`: the occurrence's name now (`Bolt:2`); `component`: what it places; `parent`: the component it is placed in;
  - `position`: the number of features before it. Several entries can have the same one; `paste_new` is right before the features it copied;
  - `before_marker`: whether it is before the timeline marker.
- `marker_entries`: of the entries at the marker's `position`, how many are before the marker.

What a feature says already has no entry: a component made by a feature, a linked design or library part (its bodies are a feature), a pattern's or a mirror's copies, and a mount (its joint).

`set_marker` with `entries` puts the marker after that many of the entries at `position`; what is added next goes there. Not with `temporary`, `hold_results` or `hold_placements`. More than there are is refused. Without `entries` the marker goes after them all, except when it comes back to where a command rolled it back from: then to the side it was on. `reorder_feature` takes `entries` the same way for the moved feature.

```json
{"cmd": "copy_occurrence", "occurrence": "O1"}
{"cmd": "copy_occurrence", "occurrence": "O1"}
{"query": "timeline"}
→ {"marker": 3, "marker_entries": 3, "entries": [
     {"occurrence": "O1", "kind": "new_component", "name": "Bolt:1", "component": "C1",
      "parent": "C0", "position": 3, "before_marker": true},
     {"occurrence": "O2", "kind": "paste", "name": "Bolt:2", …},
     {"occurrence": "O3", "kind": "paste", "name": "Bolt:3", …}], "features": […]}
{"cmd": "set_marker", "position": 3, "entries": 2}
{"cmd": "sketch.create"}
```

The new sketch is after Bolt:2's entry and before Bolt:3's.

An entry goes with its occurrence, follows its name, and keeps its place when features are added, deleted or moved: one before the marker stays right after the feature it was after, one after the marker right before the feature it was before. Undo and Redo restore entries with the rest of the design. The design file keeps them in `timeline_entries` (`kind`, `occurrence`, `after`: the feature it is after, left out before them all) and `marker_before_entry` (the entry right after the marker, when both are after the same feature). Designs saved before have none, and none are made up for them.
