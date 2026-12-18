# `auto_explode`

Auto Explode: steps that move the chosen occurrences (the component's top-level ones by default) out from the assembly's centre, each along a slider or cylindrical joint's axis where one lets it slide, else along the main axis of the line from the centre to it, by its size times factor, the outermost first. Replaces the named view's steps (after them with append), or makes a new view. One undo step.

A command of [Exploded views](../topics/exploded-views.md). Run as `{"cmd": "auto_explode", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `append` | boolean |  | `false` | no | After the view's steps instead of in their place |
| `component` | string |  |  | no | A new view's component (uid or name); the root when left out |
| `factor` | number |  | `1` | no | Each part moves by its size (its box's diagonal) times this |
| `name` | string |  |  | no | The view; a new one (this name, or Explode<n>) when there is none of this name |
| `occurrences` | array of string |  |  | no | The occurrences it moves, paths from the component; its top-level ones when left out |

## Example

```json
{
  "cmd": "auto_explode",
  "factor": 1.5
}
```

## Result

name, steps (the count).

Effect: undo step `Auto Explode Explode1`; result `name`, `steps` (the count)

## In the reference

In the application: Explode (the Assemble group) and the Browser's Exploded Views folder (app/COMMANDS.md "Exploded views").

## Also described in

- [Exploded views](../topics/exploded-views.md)
