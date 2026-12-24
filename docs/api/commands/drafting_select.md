# `drafting_select`

Changes the selection of a drawing's model space or a sheet's paper space, which a drafting command started takes: a click (the entity nearest to at within tolerance; cycle goes through overlapping ones, nearest first), a window (wholly inside) or crossing (touching) by corners through the spatial index, all, previous (what the last command took), clear, or set, add and remove by handles; filter (Quick Select, the entities of a type meeting a condition on one property) and similar (Select Similar: every entity of the type of handles, or of the selection, alike in compare). rule mitcad (the default): a click replaces the selection, ctrl or shift toggles; classic: a click adds, shift removes. While a command asks for a selection there, clicks and windows add. Entities hidden, on a layer off or frozen, or on a locked layer are never selected. No undo step.

A command of [2D drafting: the Quick Select and Image Adjust dialogs](../topics/2d-drafting-the-quick-select-and-image-adjust-dialogs.md). Run as `{"cmd": "drafting_select", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `how` | one of `click`, `window`, `all`, `previous`, `clear`, `set`, `add`, `remove` |  |  | yes |  |
| `at` | array of number |  |  | no | A click's point, in the space's unit |
| `compare` | array of one of `color`, `layer`, `linetype`, `linetype_scale`, `lineweight`, `plot_style`, `object_style`, `name` |  |  | no | how similar (Select Similar): the properties compared besides the type; left out, layer and name |
| `corners` | array of array of number |  |  | no | A window's corners: where the drag started and ended |
| `ctrl` | boolean |  |  | no | Ctrl (Cmd on macOS) held |
| `cycle` | integer |  |  | no | Which of the entities under the click, from 0, nearest first, around again past the last |
| `filter` | object |  |  | no | how filter (Quick Select): the entities of a type that meet a condition on one property. Values are typed as the command line reads them, in the space's unit and the drawing's formats; names and texts in any case |
| `handles` | array of string |  |  | no | For set, add and remove; how similar: the entities whose like are selected (left out, the selection) |
| `kind` | one of `window`, `crossing` |  |  | no | Left out: a window when the drag goes right, a crossing when it goes left |
| `replacing` | string |  |  | no | The handle a cycled click takes the place of |
| `rule` | one of `mitcad`, `classic` |  |  | no | The click rule; mitcad by default |
| `sheet` | integer |  |  | no | A sheet (from 0): its paper space; left out, the model space |
| `shift` | boolean |  |  | no | Shift held |
| `tolerance` | number |  |  | no | How far from at an entity is taken, in the space's unit (the view: 5 pixels) |

## Example

```json
{
  "cmd": "drafting_select",
  "corners": [
    [
      0,
      0
    ],
    [
      100,
      50
    ]
  ],
  "drawing": "D1",
  "how": "window"
}
```

```json
{
  "at": [
    10,
    0
  ],
  "cmd": "drafting_select",
  "drawing": "D1",
  "how": "click",
  "shift": true,
  "tolerance": 0.5
}
```

```json
{
  "cmd": "drafting_select",
  "drawing": "D1",
  "filter": {
    "apply": "include",
    "operator": "equals",
    "property": "layer",
    "type": "CIRCLE",
    "value": "Holes"
  },
  "how": "filter"
}
```

## Result

count, handles (the first 1000), previous, selecting; a click's picked and under, a window's kind and found, a filter's or similar's found.

## In the reference

The Drawing workspace offers Quick Select and Image Adjust as dialogs too (app/COMMANDS.md "2D drafting: the Quick Select and Image Adjust dialogs"); they run the same commands as the command line's `qselect`, `imageadjust` and `pdfadjust`:

- **Quick Select** asks `drafting_quick_select_choices` (below) for what each choice offers and selects with `drafting_select` `how` `filter`. Its *Append to current selection* is the filter's **`append`**: `true` adds what `apply` `include` or `exclude` finds to the selection instead of replacing it (`apply` `append` stays `include` with it).

```json
{"cmd": "drafting_select", "drawing": "D1", "how": "filter",
 "filter": {"type": "CIRCLE", "property": "layer", "operator": "equals",
            "value": "Holes", "apply": "exclude", "append": true}}
```

- **Image Adjust** changes the selected images or PDF underlays with `drafting_adjust_image` while its values change (the view shows them at once), then merges those steps into one with `merge_undo`; Cancel takes them back with `undo` (`keep_redo` false).
- **On the command line** (`drafting_command_line`) a dash before a command's name (`-qselect`, `-imageadjust`) runs its steps, as typed without it: the app opens the dialog for the name typed alone and runs the steps for the name with the dash.

### `drafting_quick_select_choices` query

```json
{"query": "drafting_quick_select_choices", "drawing": "D1",
 "scope": "space", "type": "CIRCLE", "property": "layer"}
```

- `drawing`, `sheet` (its paper space; left out, the model space) as `drafting_select`; `scope` (`space`, the default, or `selection`), `type` (a DXF type; left out or `multiple`, every type) and `property` (left out, or one the type has not: the type's first) as Quick Select's `filter` has them.
- Answer: `drawing`; `selected` (how many entities are selected in the space: *Current Selection* is offered when there are some); `scope`; `types` (the object types of the space or the selection, each `type` and `name` as the Properties palette names it); `type` (the type chosen, null for every type); `properties` (`id`, `label`: the common ones, the type's name or style, its own values); `property` (the one chosen); `operators` (`id`, `label`: those that compare it); `values` (the texts the value can be chosen from, each as Quick Select reads it: the drawing's layers; `ByLayer`, `ByBlock` and the line types; the line weights `ByLayer`, `ByBlock`, `Default` and the standard weights in millimeters; the colors `ByLayer`, `ByBlock`, the standard colors by name and the other colors the entities of the type there have; a transparency's `ByLayer` and `ByBlock`; a block reference's blocks, a hatch's patterns, an image's files; the type's styles; empty where the value is typed: numbers, texts, points, more than 1 000 values).
- It changes nothing and makes no undo step.

## Also described in

- [2D drafting › `drafting_select`](../topics/2d-drafting.md#drafting_select)
- [2D drafting: what new entities take, the drawing panel's defaults](../topics/2d-drafting-what-new-entities-take-the-drawing-panels-defaults.md)
