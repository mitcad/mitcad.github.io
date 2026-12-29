# `make_simulation_topology_body`

Makes a topology optimization's shape a solid body of the design: its current results' densities as a surface at the threshold, smoothed, added as a mesh body and converted to a solid (Convert Mesh, Faceted solid), which hides the mesh body. One undo step.

A command of [Topology studies](../topics/topology-studies.md). Run as `{"cmd": "make_simulation_topology_body", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The topology optimization |
| `smoothing` | integer |  |  | no | Smoothing steps; the study's when left out |
| `threshold` | number |  |  | no | The density of the shape's surface (0 to 1); the study's when left out |

## Example

```json
{
  "cmd": "make_simulation_topology_body",
  "name": "Bracket"
}
```

## Result

mesh_feature, feature, body, body_name, triangles, volume, dropped.

`mesh_feature`, `feature`, `body`, `body_name`, `triangles`, `volume`, `dropped`; undo step `Make Body from Arm`

## Refusals and errors

- Refused in words without current results, with no material above the threshold, or when the conversion fails; then, and when it is cancelled, the design, Undo and Redo are as before the command.

## In the reference

`make_simulation_topology_body` takes the study's current results' shape, adds it as a mesh body (a base feature `Arm Shape`, body `Arm Mesh`) and converts it to a solid with Convert Mesh's Faceted solid (feature `Arm Body`, vertices welded within a thousandth of a voxel), which hides the mesh body; both in one undo step. Refused in words without current results, with no material above the threshold, or when the conversion fails; then, and when it is cancelled, the design, Undo and Redo are as before the command.

## Also described in

- [Topology studies](../topics/topology-studies.md)
- [Simulation studies: the lightest shape and the lightest print](../topics/simulation-studies-the-lightest-shape-and-the-lightest-print.md)
