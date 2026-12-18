# `mirror`

A pattern of one copy, element 1 (`<mirror>:inst1(<face>)`).

A feature definition of type `mirror` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › mirror](../topics/feature-definitions.md#mirror).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "combine": false,
    "compute": "adjust",
    "objects": {
      "bodies": [
        "F2.b0"
      ],
      "type": "bodies"
    },
    "plane": "yz",
    "type": "mirror"
  }
}
```

## In the reference

```json
{"type": "mirror", "objects": {"type": "bodies", "bodies": ["F2.b0"]},
 "plane": "yz", "combine": false, "compute": "adjust"}
```

A pattern of one copy, element 1 (`<mirror>:inst1(<face>)`). Mirrored bodies are new bodies; `combine` joins each to its original when they touch, and with `combine_any` (as for patterns) to every mirrored body or image before it that it touches. `original_bodies`, and fillets and chamfers among the features, as for patterns.

Mirrored features take a pattern's `compute`. With `adjust` an extrusion whose end depends on bodies (to the next face, up to an object, through all bodies; a sketch profile or a body face) is built again at the image, as a pattern's copies are: its profile, start offset and direction reflected, its end found again there, so that the image of a boss extruded to the next face ends on the face below it on its side, however far the body's other side lies. So is a rib or a web whose tool depends on bodies (To Next, or Extend Ends), as at a pattern's copies: its curves and sketch plane reflected, its sides taken about the reflected plane so that the image grows and lies where the original's mirror image does (a rib's flip, direction and the far side of Normal to Curves are the images of the original's, its side 1 and side 2 change places in the reflected plane; a web, grown along the sketch normal, is flipped there), and its next faces found again at the image. Any other tool (an extrusion by distances, a primitive, a rib or web by a depth without Extend Ends, a hole, a revolution) is reflected as the finished body; `identical` and `optimized` reflect every one. An up to an object extent keeps its object, as in a pattern: the image of a boss up to a face on the original's side runs to that face too (choose `identical` to reflect it instead). A mirror of features added or edited without `compute` gets `adjust`, stored with it. A pattern with `adjust` whose features include a mirror with `adjust` stored builds the mirrored tool again at each of its copies as well, so that each copy of the image ends on that copy's bodies; where the mirror reflects its finished tool (saved without `compute`, or `identical`, `optimized`), the pattern moves that reflected tool, and a pattern with `identical` or `optimized` moves every tool. The `.f3d` import maps the file's compute option, as for patterns; the FreeCAD import gives its mirrors of features `identical`, as its patterns (FreeCAD reflects the features' shapes). `scale` and `scale_groups` as for patterns with two elements: the image scaled by the factor about its own centre (FreeCAD's Scaled transformation after a mirror).

The mirror image of a nearly symmetric body lies on the body almost everywhere, nearly but not exactly, and a boolean of the whole shapes intersects every such pair of faces (minutes for free-form faces, often with a wrong result). `combine` therefore joins an image that differs from its body in at most half of the faces of each only where they differ by more than 0.1 mm: material of the image within 0.1 mm of the body's faces is left out, and an image that differs nowhere by more gives the body unchanged. Any other image is joined whole. `MITCAD_NO_NEAR_COPIES=1` joins every image whole (for comparisons).
