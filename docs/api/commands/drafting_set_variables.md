# `drafting_set_variables`

Sets variables of a drawing's 2D drafting by name, each value typed and checked as the command line's Variable (setvar) takes it, in one undo step; one refused sets none. What new entities take: CLAYER, CECOLOR, CELTYPE, CELTSCALE, CELWEIGHT, CETRANSPARENCY, TEXTSTYLE, TEXTSIZE, DIMSTYLE, CPLOTSTYLE; drafting_layers' variables gives them.

A command of [2D drafting: what new entities take, the drawing panel's defaults › `drafting_set_variables`](../topics/2d-drafting-what-new-entities-take-the-drawing-panels-defaults.md#drafting_set_variables). Run as `{"cmd": "drafting_set_variables", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `variables` | object | mm |  | yes | Each variable by its name without $ (any case), with its value as typed: CECOLOR ByLayer, ByBlock, a color's name, Color 30 or #rrggbb; CELWEIGHT ByLayer, ByBlock, Default or 0.35 mm; CETRANSPARENCY ByLayer, ByBlock or a percent 0 to 90; CPLOTSTYLE a named plot style in a drawing of named plot styles |

## Example

```json
{
  "cmd": "drafting_set_variables",
  "drawing": "D1",
  "variables": {
    "CECOLOR": "Red",
    "CELWEIGHT": "0.35 mm"
  }
}
```

## Result

drawing, variables (each set, its value as shown).

## Refusals and errors

- Each is checked as Variable checks it, in the order of their names; one refused (in Variable's words) sets none.
- Sets variables of a drawing's 2D drafting by name, each value typed and checked as the command line's Variable (setvar) takes it, in one undo step; one refused sets none.

## In the reference

```json
{"cmd": "drafting_set_variables", "drawing": "D1",
 "variables": {"CECOLOR": "Red", "CELWEIGHT": "0.35 mm", "CETRANSPARENCY": "40"}}
```

- `variables`: each variable by its name without `$`, in any case, with its value typed as the Variable command takes it (any variable it sets, not only those above); at least one. Each is checked as Variable checks it, in the order of their names; one refused (in Variable's words) sets none.
- One undo step, `Set CECOLOR of Drawing1` for one variable, `Set the variables of Drawing1` for more. Answer: `drawing`, `variables` (each set, its value now as shown).
