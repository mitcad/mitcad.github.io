# `cam_table`

Gives the table of a CAM setup's machine (T-slot table, grid plate with named holes, or a flat bed) in the setup's work coordinates, as the simulation draws it: at its known position on the machine, otherwise centered under the stock.

A query of [CAM: tool shapes, holders, machine tables and fixtures](../topics/cam-tool-shapes-holders-machine-tables-and-fixtures.md). Asked as `{"query": "cam_table", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "cam_table",
  "setup": 1
}
```

## Result

The table of a milling setup's machine as Simulate draws it: `{setup, table}`, `table` null when the machine has none, else `{kind, origin, placed, boxes, holes, hole_diameter, counterbore, mesh}` in the setup's work coordinates (mm): `kind` "t_slot", "grid_plate", "bed" or "part"; `origin` the top's front left corner; `placed` "position" (the table's `position` and the setup's `placement` both known) or "under_stock" (centered under the stock, touching its bottom); `boxes` its material as `{min, max}`; `holes` a grid plate's, `{name, at: [x, y]}`, named by column letter and row number ("A1" front left); `hole_diameter` and `counterbore` (`[diameter, depth]`) or null. `mesh` a part file's own shape (its `boxes` empty): `{vertices, triangles}`, or null. Nothing is checked against the table
