# `ruled_surface`

A new surface body: strips `distance` wide (more than 0) off chains of the body's edges (`edges` and the free edges of `openings` together, each run of them joined end to end a chain, open or closed; none branches).

A feature definition of type `ruled_surface` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › ruled_surface](../topics/feature-definitions.md#ruled_surface).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `normal` |  |  |  | no | (the default): along that face's normal; |
| `tangent` |  |  |  |  | continuing the face, square to the edge, away from it; |
| `angle` | value | rad |  |  | at `angle` (radians) from the face's normal (or from `direction` when given), turned towards the tangent mode's direction; |
| `direction` |  |  |  |  | along the fixed `direction`; |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "angle": 0.5,
    "body": "F2.b0",
    "corners": "mitre",
    "direction": [
      0,
      0,
      1
    ],
    "distance": 3,
    "edges": [
      "E{…|…}"
    ],
    "face": "F2:end(r{…})",
    "flip": false,
    "mode": "tangent",
    "openings": [],
    "type": "ruled_surface"
  }
}
```

## In the reference

```json
{"type": "ruled_surface", "body": "F2.b0", "edges": ["E{…|…}"], "openings": [],
 "face": "F2:end(r{…})", "distance": 3, "mode": "tangent", "angle": 0.5,
 "direction": [0, 0, 1], "flip": false, "corners": "mitre"}
```

A new surface body: strips `distance` wide (more than 0) off chains of the body's edges (`edges` and the free edges of `openings` together, each run of them joined end to end a chain, open or closed; none branches). Each edge leaves the face beside it (`face` where an edge lies between two faces), and the strip goes

- `normal` (the default): along that face's normal;
- `tangent`: continuing the face, square to the edge, away from it;
- `angle`: at `angle` (radians) from the face's normal (or from `direction` when given), turned towards the tangent mode's direction;
- `direction`: along the fixed `direction`;

and the other way with `flip`. At a sharp corner of the chain the neighbouring strips are `mitre`d (the default: their ends lean to meet along the corner's bisector) or joined by a `round` sector turned about the corner. Faces `<feature>:ruled(<edge>)`, for a free edge `<feature>:ruled(<face>)` after the face it leaves (`#k` pieces), and `<feature>:corner(<vertex>)`; the strips are sewn into one body.

Refused: no edges (`no edges selected`), a distance of 0 or less (`the ruled surface's distance must be greater than zero, got …`), the direction mode without `direction` (`a ruled surface along a direction needs the direction`), the angle mode without `angle` (`a ruled surface at an angle needs the angle`), a direction of no length (`the direction must have some length, got …`); the kernel fails edges that branch (three at a vertex) and an edge between two faces without `face`. Inputs, code and tests: [Surface modelling](../topics/surface-modelling.md), [Chains of edges](../topics/surface-modelling.md#chains-of-edges).
