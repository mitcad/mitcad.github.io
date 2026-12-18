# `edge_continuity`

Measures the continuity across edges of bodies (gaps, tangent angles and changes of curvature) at samples along each edge.

A query of [Continuity analysis](../topics/continuity-analysis.md). Asked as `{"query": "edge_continuity", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "angle": 0.1,
  "bodies": [
    {
      "body": "F2.b0",
      "edges": [
        "E{…|…}"
      ],
      "faces": [
        "F5:fillet(…)"
      ],
      "occurrence": "O1"
    }
  ],
  "curvature": 2,
  "gap": 0.01,
  "query": "edge_continuity",
  "samples": 16
}
```

## Refusals and errors

- A body that is not there, an edge or face name that finds nothing on it ("an edge asked about is not on the body"), settings out of range and unknown fields are refused.

## In the reference

How smoothly a body's faces meet across its edges, for Inspect › Continuity Analysis. It is an analysis only: nothing in the design changes, nothing is kept. Each edge is sampled along its length, its ends included, between its two faces on the exact geometry: at each sample the edge's parameter is taken on both faces through their curves on the surfaces, and

| Value | What it measures | Class |
|---|---|---|
| `gap` | the distance between the two faces' points, mm | G0: the faces touch |
| `angle` | the angle between the faces' normals out of the material, degrees | G1: tangent |
| `curvature` | the difference of the faces' normal curvatures across the edge (square to it in the first face's tangent plane), 1/mm, compared only where the normals agree within the `angle` tolerance (elsewhere the edge is G0 at best; 0 when they agree nowhere); `curvature_percent` the same as a share of the larger of the two curvatures, or of 1 / the body's size (its box's diagonal) where both are flatter | G2: curvature continuous |

The worst value of each along the edge is kept, with where it is. An edge reaches the highest class whose tolerance it keeps together with every class before it: `g2` needs `g1` and `g0`, `g1` needs `g0`; `none` is a gap wider than its tolerance. A seam (where a closed face meets itself) is measured between its two sides. A free edge (one face) and an edge none of whose samples has a normal on both faces (a pole) are `unmeasured`. Degenerate edges are left out.

```json
{"query": "edge_continuity",
 "bodies": [{"body": "F2.b0", "occurrence": "O1", "edges": ["E{…|…}"], "faces": ["F5:fillet(…)"]}],
 "samples": 16, "gap": 0.01, "angle": 0.1, "curvature": 2}
```

| Field | Value |
|---|---|
| `bodies` | at least one: `body` (uid), `occurrence` (the path from the root that places it, by ids or names; left out, its only placement, none in the root), `edges` (edge names) and `faces` (face names: every edge of each, once); neither: every edge of the body |
| `samples` | samples along each edge, 1 to 1000 (16): the points are one more |
| `gap` | mm, 0 or more (0.01) |
| `angle` | degrees, from 0 to less than 90 (0.1) |
| `curvature` | percent, 0 or more (2) |

Result: the settings (`samples`, `gap`, `angle`, `curvature`), `edges` (each edge measured, in each body's edge order: `body`, `name` (the body's), `occurrence` (when placed by one), `edge` (its name), `sides` (`shared`, `seam` or `open`), `class` (`none`, `g0`, `g1`, `g2` or `unmeasured`), `samples` (those measured), `points` (the edge's points at the samples, in order along it); measured ones also `gap`, `angle`, `curvature`, `curvature_percent`, `gap_at`, `angle_at`, `curvature_at`), `counts` (edges per class) and `worst` (`gap`, `angle`, `curvature_percent` over the edges measured). Points are in design coordinates. A body that is not there, an edge or face name that finds nothing on it ("an edge asked about is not on the body"), settings out of range and unknown fields are refused.

A box's edges are `g0` at 90°; a tangent rounding's edges along its faces `g1` (0°, the curvature jumping by 1 / its radius: 100 %); a curvature continuous rounding's `g2`; a cylinder's seam `g2`.

In the application: Inspect › Continuity Analysis ("Continuity Analysis").

## Also described in

- [Patch, Stitch and Thicken › patch](../topics/patch-stitch-and-thicken.md#patch)
