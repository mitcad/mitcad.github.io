# `thread_conversion`

The faces are replaced by the cylinder of `diameter` about the axis as Replace Face replaces faces with a face of any surface type: the region between them and the cylinder, closed by the…

A feature definition of type `thread_conversion` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Recognize Threads › thread_conversion](../topics/recognize-threads.md#thread_conversion).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F1.b0",
    "diameter": 4.917468,
    "direction": [
      1,
      0,
      0
    ],
    "faces": [
      "F1:import(7)",
      "F1:import(8)"
    ],
    "groove_diameter": 6.0,
    "length": 9.0,
    "origin": [
      6.0,
      0,
      0
    ],
    "type": "thread_conversion"
  }
}
```

## In the reference

```json
{"type": "thread_conversion", "body": "F1.b0", "faces": ["F1:import(7)", "F1:import(8)"],
 "origin": [6.0, 0, 0], "direction": [1, 0, 0], "length": 9.0, "diameter": 4.917468,
 "groove_diameter": 6.0}
```

| Field | Value |
|---|---|
| `body` | the body |
| `faces` | the thread's faces: flanks, crests and roots, and the grooves' ends inside the material |
| `origin`, `direction` | the axis where the span starts, and its unit direction to where it ends |
| `length` | the span along the axis (mm) |
| `diameter` | the plain face's: an internal thread's minor diameter (the tapped hole's bore), an external one's major diameter (mm) |
| `groove_diameter` | how far the grooves reach from it: an internal thread's roots, an external one's (mm) |

The faces are replaced by the cylinder of `diameter` about the axis as Replace Face replaces faces with a face of any surface type: the region between them and the cylinder, closed by the neighbouring faces continued along their surfaces, is added or taken away, so a cross bore, a chamfer and every other face beside the grooves stay. Beside a shank as thick as the thread the plain face continues the shank's cylinder; beside a thicker one it ends at the shoulder. The new face is `<feature>:plain` (pieces `#k`). Where the thread's crests, or else a face of the body beside it (the plain stretch of the bore or shaft), lie on a cylinder about the axis within 0.01 mm of that diameter, the plain face takes that cylinder exactly and continues them without a step. It fails, and the body stays as it was, when the new face would not be one cylinder of that diameter about the axis, when a face beside the grooves would go, or when the volume would change by more than the band between the two diameters holds along the span. Its values are measured, not sizes of the user's: none becomes a parameter.
