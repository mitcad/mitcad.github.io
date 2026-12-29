# `cam_turn_face`

Gives where a face picked for lathe threading lies in a lathe setup's work coordinates: its start and end along the axis and its diameter, without changing the design.

A query of [Turn Threading from the thread table and the picked face](../topics/turn-threading-from-the-thread-table-and-the-picked-face.md). Asked as `{"query": "cam_turn_face", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "input": {
    "body": "F2.b0",
    "face": "F2:side(c1)",
    "kind": "face"
  },
  "query": "cam_turn_face",
  "setup": 2
}
```

## Result

Arguments: `setup` (a lathe setup), `input` (`{"kind": "face", "body", "face", "occurrence"}`), `inside` (false), `sub_spindle` (false: the main spindle's work coordinates)

The face in the setup's work coordinates as the generation measures a threaded face for the values left out, and as the panel fills Z Start, Z End and X1 from it: `z_start` (towards the face), `z_end` (towards the chuck), `diameter` (the largest outside, the smallest in a bore); `thread` when the model has one on the face ([The threads CAM reads from the design](../topics/the-threads-cam-reads-from-the-design.md)). Refused in words: a setup not on a lathe, a body not in the design, a face not on the turned profile

## Refusals and errors

- Refused in words: a setup not on a lathe, a body not in the design, a face not on the turned profile

## Also described in

- [The threads CAM reads from the design](../topics/the-threads-cam-reads-from-the-design.md)
