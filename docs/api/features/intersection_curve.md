# `intersection_curve`

GitHub mitcad/.

A feature definition of type `intersection_curve` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Projected Curve: sketch curves projected onto faces](../topics/projected-curve-sketch-curves-projected-onto-faces.md).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "both_sides": false,
    "direction": "z",
    "first": {
      "chain": true,
      "curves": [
        "c1"
      ],
      "sketch": "F2"
    },
    "flip": true,
    "second": {
      "geometry": [
        {
          "body": "F1.b0",
          "face": "F1:side0"
        }
      ]
    },
    "type": "intersection_curve"
  }
}
```

## In the reference

GitHub mitcad/. An `intersection_curve` whose one input is a chain of sketch curves (`{"sketch", "curves", "chain"}`, of a planar or a 3D sketch) and the other faces or bodies (`{"geometry": [...]}`) is a Projected Curve. Two sketches' curves, two sets of faces and bodies, and a plane with faces or bodies are taken as before, and saved designs read as they were.

```json
{"type": "intersection_curve",
 "first": {"sketch": "F2", "curves": ["c1"], "chain": true},
 "second": {"geometry": [{"body": "F1.b0", "face": "F1:side0"}]},
 "direction": "z", "both_sides": false, "flip": true}
```

- **The curve.** The chain is swept along the direction, far enough to pass through the faces and bodies from every point of the curves (as a split's tool sweeps), into a surface, and the surface is sectioned with the faces picked, or with the whole body where a body is picked. The pieces are joined into one curve (`joined_curve`'s rules and tolerance), which runs from its end nearer to where the chain starts. It is the feature's curve as every curve feature's: a path `{"feature": "F5"}`, its pieces `F5:curve1`, …; Project and Intersect take it; the `feature_curves` query lists it (the Construction folder).
- **`direction`** (optional, a reference): an axis, a straight edge or a sketch line (its direction), or a plane or a planar face (its normal), resolved as Emboss's projection direction. Absent: the sketch's normal (a 3D sketch's support plane's). A direction in a planar sketch's own plane is refused: "the projection direction lies in the sketch's plane".
- **`both_sides`** (default true): false sweeps only along the direction, from where the curves lie. **`flip`** (default false) reverses the direction. Both are written only when they differ from the default.
- **Refusals**, in words, naming no face: a direction, one side or a flip on an intersection curve that is no projection ("taken only when sketch curves are projected onto faces or bodies"); a plane as the faces ("not onto a plane"); curves that miss the faces ("projected along the direction, the curves do not meet the faces or bodies", one way: "project the other way, or both ways"); a result in several pieces ("the curves fall in N separate pieces: … project one way only …") or one that branches.
- **The name.** A new Projected Curve is `ProjectedCurve<n>` (`document.rs#name_base`); the type stays `intersection_curve`.
- **The app.** Solid › Create › Curves › Projected Curve (`solid.projected_curve`, after Intersection Curve; a repeat in the Surface tab's Curves group), app/COMMANDS.md "Projected Curve".
- Left out: projection along the faces' normals (the closest points).
