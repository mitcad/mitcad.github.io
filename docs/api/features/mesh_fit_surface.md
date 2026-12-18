# `mesh_fit_surface`

`surface`: `auto` (the default, written only otherwise), `plane`, `cylinder`, `cone`, `sphere` or `bspline`.

A feature definition of type `mesh_fit_surface` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Mesh tools for reverse engineering › Fit Surface: mesh_fit_surface](../topics/mesh-tools-for-reverse-engineering.md#fit-surface-mesh_fit_surface).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F7.b0",
    "surface": "cylinder",
    "tolerance": 0.05,
    "type": "mesh_fit_surface"
  }
}
```

## In the reference

```json
{"type": "mesh_fit_surface", "body": "F7.b0", "surface": "cylinder", "tolerance": 0.05}
```

`surface`: `auto` (the default, written only otherwise), `plane`, `cylinder`, `cone`, `sphere` or `bspline`.

- Plane: through the points' mean, square to the direction they spread least along; the rectangle of their extent.
- Cylinder: the axis first where the triangles' normals are square to it, then the axis, its place and the radius refined by least squares on the vertices' distances (Levenberg-Marquardt); a cone likewise with its half angle (its tip may not lie inside the region); a sphere by the algebraic fit, refined. Each is bounded by the vertices' extent along its axis and around it; a gap round the axis of less than 45 degrees closes it all the way round. Faces of revolution are split into pieces of at most half a turn that share their edges; a sphere's face reaches at most 89.4 degrees above and below its equator, which runs through the middle of the region.
- B-spline: a bicubic surface (4 to 12 control points each way) over the vertices' mean plane, fitted by least squares to their heights over it with a little smoothing, untrimmed; the region must face one side of that plane (`the region folds over …`).
- The deviation is the largest distance of a vertex from the surface. `auto` takes the first of plane, cylinder, sphere, cone and B-spline within `tolerance` and is refused when none is (`no surface lies within the tolerance 0.05 mm of the region; the closest, cylinder, lies up to 0.3 mm from it`); a chosen kind is built anyway and warns when it lies farther than the tolerance.
- Information: `Fitted a cylinder of radius 10.002 mm; the mesh lies within 0.012 mm of it`. Default name `FitSurface<n>`.
