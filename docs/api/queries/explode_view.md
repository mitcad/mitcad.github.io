# `explode_view`

Gives an exploded view at a time of its animation: how far each step has gone and on request where the bodies are.

A query of [Exploded views › Explode view commands and queries](../topics/exploded-views.md#explode-view-commands-and-queries). Asked as `{"query": "explode_view", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` |  |  |  |  |  |
| `time` |  |  |  |  | (seconds into its animation; every step done when left out) |
| `placements` |  |  |  |  | (also where the bodies are in the design) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "name": "Explode1",
  "query": "explode_view",
  "time": 1.5
}
```

## Result

`name`, `component`, `seconds`, `time`; `steps`: each with `fraction` (how far it has gone at the time), `distance` (mm), `direction`, `angle` (radians) and `angle_degrees`, `axis` (`point`, `direction`), `translation`, and `offsets` (each part it moves with the step's motion as a 4 x 4 `transform`); `parts`: each part the steps move with its whole offset (`translation`, `transform`), in the component's coordinates; `trails` (`step`, the part, `from`, `to`); `warnings`; with `placements`: `placements` (`path` from the root, `transform` in the design) of the occurrences that move, `body_placements` (`path`, `body`, `transform`) of the bodies that move by themselves (the component's own, and single placed ones: theirs goes before their occurrence's entry in `placements`), and `design_trails` (`[from, to]` in the design), at each placement of the component

## In the reference

- **A step that cannot be worked out:** a step whose value or geometry cannot be read, or whose parts are all gone, moves nothing, and the `explode_view` query says why in its `warnings` (`Explode1, Step 2: its direction cannot be found (…)`).

## Also described in

- [Exploded views › Explode view commands and queries](../topics/exploded-views.md#explode-view-commands-and-queries)
- [Exploded views › Explode views and edits of the design](../topics/exploded-views.md#explode-views-and-edits-of-the-design)
