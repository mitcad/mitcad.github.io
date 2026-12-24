# `simulation_topology_shape`

Gives the shape a topology study's optimization left: its surface as triangles at a density threshold, smoothed, with its volume, for showing it before it is made a body.

A query of [Topology studies](../topics/topology-studies.md). Asked as `{"query": "simulation_topology_shape", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `study` |  |  |  |  |  |
| `threshold` |  |  |  |  |  |
| `smoothing` |  |  |  |  | (the study's when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "simulation_topology_shape",
  "study": "Bracket",
  "threshold": 0.5
}
```

## Result

Answer: `{"solved": false}` before a solve; else `current`, `threshold`, `points` and `triangles` (flat lists, counter-clockwise from outside), `volume` (mm³), `dropped` (pieces smaller than eight voxels left out)
