# `set_print_bed_face`

Sets the planar face of a body that lies on the print bed, or takes it away.

A command of [Print bed faces](../topics/print-bed-faces.md). Run as `{"cmd": "set_print_bed_face", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` | string |  |  | yes | The body (its uid, F2.b0) |
| `face` | string or null |  |  | no | A planar face of the body at the marker by its topological name; null or left out takes it away |

## Example

```json
{
  "cmd": "set_print_bed_face",
  "face": "F1:top",
  "uid": "F2.b0"
}
```

## Result

undo step `Set Print Bed Face of Body1` / `Clear Print Bed Face of Body1` unless nothing changes; it recomputes nothing but print-shaped and print-bridged holes ([hole](../topics/feature-definitions.md#hole) `print_shape` and `print_bridging`, whose roofs point away from the bed and whose recesses that open toward it are bridged) and [splits for the print bed](../topics/split-for-the-print-bed-split_for_bed.md), which lay their bodies by it. A body that is not there or is no solid or mesh body (a surface body is not printed), a name that is no face name or names no face of the body, and a face that is not planar are refused

## Refusals and errors

- A body that is not there or is no solid or mesh body (a surface body is not printed), a name that is no face name or names no face of the body, and a face that is not planar are refused

## In the reference

```json
{"cmd": "set_print_bed_face", "uid": "F2.b0", "face": "F2:end(r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]})"}
{"cmd": "export", "path": "print.3mf", "bodies": ["F2.b0"], "on_bed": true, "dialect": "bambu_studio"}
```

Print Analysis starts from the bed face as the export does ([Print analysis](../topics/print-analysis.md)).

## Also described in

- [Feature definitions › hole](../topics/feature-definitions.md#hole)
- [Print bed faces](../topics/print-bed-faces.md)
- [A body's print orientation](../topics/a-bodys-print-orientation.md)
