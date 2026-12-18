# `add_glue_flap`

Adds a glue flap: a flange whose wall is a trapezoid, its ends slanting in by the taper, made from the flange's profile sketch, in one undo step.

A command of [Commands › add_glue_flap](../topics/commands.md#add_glue_flap). Run as `{"cmd": "add_glue_flap", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `def` | feature definition |  |  | yes | A feature definition: its `type` and that type's fields; see the [feature types](../index.md#feature-types). |
| `inset` | number | mm |  | no | How far the flap keeps in from each end of the edge, mm; 0 when left out |
| `taper` | number | ° |  | no | How far each end slants in, degrees; 15 when left out |

- def is a sheet_flange definition (model_reference {"feature": "sheet_flange"}).

## Example

```json
{
  "cmd": "add_glue_flap",
  "def": {
    "angle": 1.5,
    "body": "F3.b0",
    "boundary": {
      "curve": {
        "segment": "c6[c5,c7]",
        "sketch": "F2",
        "type": "sketch"
      },
      "panel": {
        "feature": "F3",
        "slot": 0
      }
    },
    "length": {
      "mode": "tangent",
      "value": 30
    },
    "position": "inside",
    "type": "sheet_flange"
  },
  "taper": 15
}
```

## Result

uid, profile.

## Refusals and errors

- A taper and inset that leave no flap are refused in words; a refused glue flap leaves nothing, not its profile's plane and sketch either.

## In the reference

A **Glue Flap** is a Flange whose wall is tapered, as glue flaps are:

```json
{"cmd": "add_glue_flap","taper":15,"inset":2,"def":{"type":"sheet_flange","body":"F3.b0",
 "boundary":{"panel":{"feature":"F3","slot":0},"curve":{"type":"sketch","sketch":"F2","segment":"c6[c5,c7]"}},
 "angle":1.5707963267948966,"length":{"mode":"tangent","value":30},"position":"inside"}}
```

`def` is a [sheet_flange](../topics/feature-definitions.md#sheet_flange) definition. `add_glue_flap` makes the flange's profile sketch on its wall ([sheet_flange_profile](../topics/commands.md#sheet_flange_profile)), turns its rectangle into a trapezoid (its root along the edge `inset`, default 0, in from each end, its sides slanting in by `taper` degrees, default 15, 0 to 60) and adds the flange with that `profile`, one undo step "Glue Flap". The answer has the flange's `uid` and its `profile`. A taper and inset that leave no flap are refused in words; a refused glue flap leaves nothing, not its profile's plane and sketch either. In the application, Glue Flap is offered for board only ([sheet_process](../topics/queries.md#sheet_process)).
