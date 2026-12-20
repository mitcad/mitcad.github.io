# `drafting_load_linetype`

Loads line types from the drawing's line type library (the ISO set for a metric drawing, the imperial one for inches and feet) by name, in one undo step; one the drawing has already stays.

A command of [2D drafting › `drafting_load_linetype`](../topics/2d-drafting.md#drafting_load_linetype). Run as `{"cmd": "drafting_load_linetype", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `names` | array of string |  |  | yes | Line type names of the library (drafting_layers lists them) |

## Example

```json
{
  "cmd": "drafting_load_linetype",
  "drawing": "D1",
  "names": [
    "HIDDEN"
  ]
}
```

## Result

drawing, linetypes (their handles).

## In the reference

```json
{"cmd": "drafting_load_linetype", "drawing": "D1", "names": ["HIDDEN"]}
```

- Loads line types of the drawing's library by name (the ISO set for a metric drawing, the imperial set for inches and feet; `drafting_layers` lists those not loaded); one already loaded stays. Answer: `drawing`, `linetypes` (handles).

## Also described in

- [2D drafting › 2D drafting: the command line's history, Undo and Redo typed, Line Type, Match Properties, Units and variables](../topics/2d-drafting.md#2d-drafting-the-command-lines-history-undo-and-redo-typed-line-type-match-properties-units-and-variables)
