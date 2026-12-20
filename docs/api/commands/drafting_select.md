# `drafting_select`

Changes the selection of a drawing's model space or a sheet's paper space, which a drafting command started takes: a click (the entity nearest to at within tolerance; cycle goes through overlapping ones, nearest first), a window (wholly inside) or crossing (touching) by corners through the spatial index, all, previous (what the last command took), clear, or set, add and remove by handles; filter (Quick Select, the entities of a type meeting a condition on one property) and similar (Select Similar: every entity of the type of handles, or of the selection, alike in compare). rule mitcad (the default): a click replaces the selection, ctrl or shift toggles; classic: a click adds, shift removes. While a command asks for a selection there, clicks and windows add. Entities hidden, on a layer off or frozen, or on a locked layer are never selected. No undo step.

A command of [2D drafting › `drafting_select`](../topics/2d-drafting.md#drafting_select). Run as `{"cmd": "drafting_select", …}`.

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

## Refusals and errors

- `how`: `click` (`at`, `tolerance` in the space's unit, the view's 5 pixels; `cycle` from 0 among the entities under it, nearest first, around again; `replacing`: the handle a cycled click takes the place of), `window` (`corners`: where the drag started and ended; `kind` `window` or `crossing`, left out by the drag's direction), `all`, `previous`, `clear`, `set`, `add` and `remove` (`handles`; set and add refuse an entity the space does not have or that cannot be selected).

## In the reference

```json
{"cmd": "drafting_select", "drawing": "D1", "how": "window",
 "corners": [[0, 0], [100, 50]]}
```

- `drawing`; `sheet` (from 0): that sheet's paper space, left out the model space.
- `how`: `click` (`at`, `tolerance` in the space's unit, the view's 5 pixels; `cycle` from 0 among the entities under it, nearest first, around again; `replacing`: the handle a cycled click takes the place of), `window` (`corners`: where the drag started and ended; `kind` `window` or `crossing`, left out by the drag's direction), `all`, `previous`, `clear`, `set`, `add` and `remove` (`handles`; set and add refuse an entity the space does not have or that cannot be selected).
- `ctrl`, `shift`: the keys held; `rule`: `mitcad` (the default) or `classic`.
- Answer: `drawing`, `count`, `handles` (the first 1000), `previous` (how many), `selecting` (a command asks for a selection on the space now); a click's `picked` (or null) and `under` (how many entities are under it); a window's `kind` and `found`.

## Also described in

- [2D drafting: what new entities take, the drawing panel's defaults](../topics/2d-drafting-what-new-entities-take-the-drawing-panels-defaults.md)
