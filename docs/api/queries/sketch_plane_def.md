# `sketch_plane_def`

Gives where a sketch lies as its definition stores it: its plane or face, a plane of another component, its own frame, its origin and its placement on the plane, without its geometry.

A query of [A sketch's plane, read alone](../topics/a-sketchs-plane-read-alone.md). Asked as `{"query": "sketch_plane_def", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  | (a 2D sketch) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "sketch_plane_def",
  "uid": "F3"
}
```

## Result

`uid`, `type` (`"sketch"`), `plane` (an origin plane, a construction plane, a face), and where the definition has them `plane_link` (a plane of another component), `frame` (the sketch's own frame), `origin` (the origin chosen on the plane) and `placement` (`offset`, `x`, `y`, `angle`, `flip`, as Redefine Sketch Plane stores them; a value that follows a parameter by the parameter's name): each as the `feature` query's `def` has it. A 3D sketch, which lies on no plane, and any other feature are refused

## Refusals and errors

- A 3D sketch, which lies on no plane, and any other feature are refused

## In the reference

The `sketch_plane_def` query gives what a 2D sketch's definition stores of where it lies, and nothing of its geometry: what the selection card, the Timeline's and the Browser's tooltips and the Sketch Palette need to say what the sketch lies on. The `feature` query gives the same fields inside its `def`, with every entity, constraint and dimension of the sketch: for a dense drawing that is written out and read again at each selection of the sketch and each entry into sketch mode.

```json
{"query": "sketch_plane_def", "uid": "F3"}
```

## Also described in

- [A sketch's plane, read alone](../topics/a-sketchs-plane-read-alone.md)
