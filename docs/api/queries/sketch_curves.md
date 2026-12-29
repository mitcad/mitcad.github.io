# `sketch_curves`

Lists a sketch's curves as its last evaluation drew them, each with its id, type and whether it is a construction or center line, without the rest of the sketch.

A query of [A sketch's curves, listed alone](../topics/a-sketchs-curves-listed-alone.md). Asked as `{"query": "sketch_curves", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  | (a 2D sketch) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "sketch_curves",
  "uid": "F3"
}
```

## Result

`uid`, `curves`: each `{"id": "c5", "type": "line"}`, with `"construction": true` for a construction curve and `"centerline": true` for a centre line; the curves the sketch's last evaluation solved, in the order of its definition, without its points and the lines that stand for its axes; none for a sketch that is not evaluated. A 3D sketch is refused (the `sketch3d` query lists its curves)

## Refusals and errors

- A 3D sketch is refused (the `sketch3d` query lists its curves)

## In the reference

The `sketch_curves` query lists a sketch's curves and nothing else: what the Browser shows under a sketch's row while a command's input takes sketch curves. The `sketch` query answers far more (the sketch solved, its regions and dimensions); a sketch with projections is solved again for it, which takes long for a dense sketch.

```json
{"query": "sketch_curves", "uid": "F3"}
```

## Also described in

- [A sketch's curves, listed alone](../topics/a-sketchs-curves-listed-alone.md)
- [Copies placed by their parameter steps](../topics/copies-placed-by-their-parameter-steps.md)
- [Feature definitions › patch](../topics/feature-definitions.md#patch)
