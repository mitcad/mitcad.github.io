# `set_print_orientation`

Sets how a body lies on the print bed: a planar face of it that goes down, or a direction in the body's own coordinates that points down onto the bed (it needs no face, so it stays where an option of the design changes the body's faces; a move or an align that turns the body turns it too). It replaces the body's print bed face or direction; neither takes it away. The 3MF, STL and OBJ exports on the bed, the print plates and Print Analysis lay the body so.

A command of [A body's print orientation](../topics/a-bodys-print-orientation.md). Run as `{"cmd": "set_print_orientation", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` | string |  |  | yes | The body (a solid or mesh body) (its uid, F2.b0) |
| `down` | array of number |  |  | no | A direction (any length) in the body's own coordinates pointing down onto the bed, e.g. [0, 0, 1] to print the body upside down |
| `face` | string |  |  | no | A planar face of the body at the marker by its topological name |

## Example

```json
{
  "cmd": "set_print_orientation",
  "down": [
    0,
    0,
    1
  ],
  "uid": "F2.b0"
}
```

```json
{
  "cmd": "set_print_orientation",
  "face": "F2:end(r{c1})",
  "uid": "F2.b0"
}
```

```json
{
  "cmd": "set_print_orientation",
  "uid": "F2.b0"
}
```

## Result

print_orientation (face and faces, or down; error when it cannot be used), null when taken away.

`print_orientation` as the `bodies` query gives it (null when taken away); undo step `Set Print Orientation of Body1` / `Clear Print Orientation of Body1` unless nothing changes; it recomputes what `set_print_bed_face` recomputes: print-shaped and print-bridged holes and splits for the print bed

## In the reference

```json
{"cmd": "set_print_orientation", "uid": "F2.b0", "down": [0, 0, 1]}
→ {"print_orientation": {"down": [0.0, 0.0, 1.0]}}
{"cmd": "set_print_orientation", "uid": "F2.b0", "face": "F2:end(r{c1})"}
{"cmd": "set_print_orientation", "uid": "F2.b0"}
```

The application: the Make tab's body card shows and sets it (**On the bed**, **Lay Flat**, app/COMMANDS.md); the Browser's tooltip of a body with a direction says *Printed with a chosen side down*. MCP: `set_print_orientation` and the 3D printing guide.

## Also described in

- [A body's print orientation](../topics/a-bodys-print-orientation.md)
- [Simulation: print strength](../topics/simulation-print-strength.md)
