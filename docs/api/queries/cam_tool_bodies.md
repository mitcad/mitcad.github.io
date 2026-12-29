# `cam_tool_bodies`

Gives what the simulation draws for each operation's tool of a setup: a milling tool's revolved outline with its holder or the spindle nose, a turning tool's insert and holder outlines with their thickness.

A query of [CAM: tool shapes, holders, machine tables and fixtures](../topics/cam-tool-shapes-holders-machine-tables-and-fixtures.md). Asked as `{"query": "cam_tool_bodies", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "cam_tool_bodies",
  "setup": 1
}
```

## Result

What Simulate's player draws for each operation's tool: `{setup, operations: [{id, tool, body}]}`. `body` of a milling tool: `{kind: "mill", profile, flute_length, stick_out, holder, spindle}`: its revolved outline (`[r, h]` mm from the tip up, as `cam_tool_shape`'s `profile`), its holder of the holder library as `cam_holders` gives it (its outline from the holder's nose, which sits at the stick-out) or null (a holder of the user's own: `{name, profile, gauge_length, nose_length, own: true, mesh: {vertices, triangles}}`, its picture the part's mesh as flat lists, `[x, y, h]` per vertex up from the nose's face, and no spindle nose), and without one the machine's spindle nose `{diameter, length}` (null when the machine has none). A turning tool or boring bar: `{kind: "turn", outline: {insert, holder}, inside, thickness, holder_size}`: the outlines as `cam_tool_shape`'s (`[x, z]` from the controlled point; an 80° insert in a 95° holder without codes), the insert's thickness (its code's, else 4.76 mm) and the holder's size (the tool's diameter). A grooving, parting or threading tool the same way from its own values. An operation whose tool is not in the library: null. Refused without a machine. Nothing is computed but the outlines

## Refusals and errors

- Refused without a machine.
