# `sketch_surface`

Gives a sketch's points on the face it lies on, front and back, for the view and the pointer.

A query of [Sketch queries](../topics/sketch-queries.md). Asked as `{"query": "sketch_surface", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` |  |  |  |  | any of `points` (sketch points `[[u, v], …]`) |
| `rays` |  |  |  |  | (`[{"origin": […], "direction": […]}, …]`) |
| `near` |  |  |  |  | (model points `[[x, y, z], …]`) |
| `around` |  |  | `the origin` | no | (a sketch point `[u, v]`, default the origin: rays and model points are taken on the turn of the face nearest to it, so that a pointer going on past the far side keeps going on in the sketch) |
| `curves` |  |  |  |  | (true) |
| `segment` | value | mm | `0.5` | no | (mm, default 0.5) |
| `only` |  |  |  |  | (`["c3", …]`) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "points": [
    [
      0,
      0
    ],
    [
      10,
      5
    ]
  ],
  "query": "sketch_surface",
  "sketch": "F3"
}
```

## Result

a sketch's points on its face and back, for the view and the pointer; always `surface` (as the `sketch` query's; on a plane `{"kind": "plane", "frame": …}`, a sketch on a plane answering the same way on its plane); `points`: each `{"at": [x, y, z], "normal": […]}` (the face's outward normal there); `rays`: each `{"hit": true, "point": [u, v], "at": […], "normal": […], "distance": d}` for the nearest place ahead where the ray meets the unbounded cylinder or cone (a cone's other nappe left out), else `{"hit": false}`; `near`: each the sketch point of the face's point nearest to it, null on the axis (snaps to body vertices and edges); `curves`: each of the sketch's curves (those of `only` when given) `{"id": "c3", "polyline": [[x, y, z], …], "length": L}` on the face, in pieces at most `segment` long, with its length on the face; see [Sketches on cylindrical and conical faces](../topics/sketch-commands.md#sketches-on-cylindrical-and-conical-faces) and, for general cones and cylinders, [Surface Loft to a point from curves or edges; sketches on general cones and cylinders](../topics/surface-modelling.md#sketches-on-general-cones-and-cylinders)

## Also described in

- [Sketch commands › Sketches on cylindrical and conical faces](../topics/sketch-commands.md#sketches-on-cylindrical-and-conical-faces)
- [Surface modelling › Sketches on general cones and cylinders](../topics/surface-modelling.md#sketches-on-general-cones-and-cylinders)
