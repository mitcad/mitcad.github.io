# `stitch`

The bodies' faces sewn together where their edges meet within `tolerance` (mm; 0 for the kernel's own precision, 1e-6 mm).

A feature definition of type `stitch` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › stitch](../topics/feature-definitions.md#stitch).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `keep_appearances` | boolean |  | `false` | no | (default false, left out when false; the panel's Keep Appearances): the faces of the bodies sewn into the first keep their looks ([Faces keeping tool appearances](../topics/faces-keeping-tool-appearances.md)). |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "bodies": [
      "F2.b0",
      "F4.b0",
      "F6.b0"
    ],
    "tolerance": 0.01,
    "type": "stitch"
  }
}
```

## In the reference

```json
{"type": "stitch", "bodies": ["F2.b0", "F4.b0", "F6.b0"], "tolerance": 0.01}
```

The bodies' faces sewn together where their edges meet within `tolerance` (mm; 0 for the kernel's own precision, 1e-6 mm). Inputs and code: as [patch](../topics/feature-definitions.md#patch)'s.

- The first body keeps its uid and becomes the sewn body: a solid where the faces close up (a closed shell), else a surface body; the others are consumed. The faces keep their names. Faces that meet nothing stay as they are, in the same body.
- Only open edges (a surface body's) are sewn. Several bodies none of which is sewn to another, one of them closed (a solid, or a surface without open edges), fail with `the bodies share no open edges to sew; to join solids use Combine`, and the bodies stay as they were: solids that touch or overlap, or a solid and a surface body that meet nowhere, are refused, not given as one body of a solid and pieces it does not touch. Solids are joined by `combine` with `"operation": "join"`.
- One body alone is no refusal, and neither are surface bodies alone whose edges meet nowhere (farther apart than the tolerance): they become one surface body of their pieces, which a design may sew to other faces with a later stitch.
- `keep_appearances` (default false, left out when false; the panel's Keep Appearances): the faces of the bodies sewn into the first keep their looks ([Faces keeping tool appearances](../topics/faces-keeping-tool-appearances.md)).
- Refused when added: no bodies (`no bodies to stitch selected`), a body twice (`body … is listed more than once`), a negative tolerance (`the stitch tolerance must not be negative, got …`).
- The `.solidcraft` import maps SolidCraft's stitches onto it.
