# `support_regions`

A `support_regions` feature marks areas of a solid or mesh body as **support enforcers** (the slicer adds supports there whatever its overhang angle) or **support blockers** (it adds none there),…

A feature definition of type `support_regions` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Support Regions: support_regions](../topics/support-regions-support_regions.md).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "cmd": "add_feature",
    "def": {
      "body": "F2.b0",
      "regions": [
        {
          "profiles": [
            {
              "region": "r{c1}",
              "sketch": "F30"
            }
          ],
          "state": "enforcer"
        },
        {
          "faces": [
            "F5:split(...)#1"
          ],
          "state": "enforcer"
        },
        {
          "faces": [
            "F2:start(r{...})"
          ],
          "state": "blocker"
        }
      ],
      "type": "support_regions"
    }
  }
}
```

## In the reference

A `support_regions` feature marks areas of a solid or mesh body as **support enforcers** (the slicer adds supports there whatever its overhang angle) or **support blockers** (it adds none there), written by the 3MF export for a slicer as that slicer's per-triangle support painting. The feature changes no geometry: the body stays as it is, a solid stays a solid.

```json
{"cmd": "add_feature", "def": {"type": "support_regions", "body": "F2.b0",
  "regions": [
    {"state": "enforcer", "profiles": [{"sketch": "F30", "region": "r{c1}"}]},
    {"state": "enforcer", "faces": ["F5:split(...)#1"]},
    {"state": "blocker", "faces": ["F2:start(r{...})"]}]}}
```

| Field | Value |
|---|---|
| `body` | a solid or mesh body |
| `regions` | 1 to 100 regions, in order; a later region overrides an earlier one where they overlap |
| `regions[].state` | `enforcer` or `blocker` |
| `regions[].faces` | whole faces of the body by their names (they follow the design's changes as other features' faces do) |
| `regions[].profiles` | sketch profiles (`{"sketch", "region"}`, of a sketch of the body's own component; `r{t<n>}` a whole text's letters) projected along the sketch's normal onto the body |

A region needs faces, profiles or both; with both it takes what its profiles cover of its faces (a sketch profile projected onto a face). A profile covers the triangles of the body whose middles lie inside it seen along the sketch's normal and that the sketch's plane sees through it: nothing of the body lies between such a triangle and the plane. That is the side of the body facing the plane when the plane lies outside it (a circle sketched on or below the downward face of a part printed upright marks that face's area under it, not the faces above it), and the surfaces on both sides when the plane passes through the body. A triangle on the plane is seen, and hides those behind it; one standing across the plane is not seen.

**The build** meshes a solid as the 3MF export's Medium refinement does (a mesh body's triangles as stored), finds the faces by their names (a face renamed by a change is found as other features find it) and the profiles in their sketches, and marks the triangles. It refuses in words (the feature fails, the body as it was): a face that is not on the body ("the body has no such face", or why it is gone: "a face no longer exists after Fillet2"), a profile that meets none of the body ("Region 1: a sketch profile it marks meets none of the body where its sketch's plane sees the body through it"; with faces, "none of its faces"), a region that takes nothing, a body that is neither a solid nor a mesh body. The definition itself is refused when it has no region, a region without picks, or a profile of another component's sketch. The feature informs "Marked 2 regions of the body for the slicer's supports".

**Shown in the view.** The build keeps the outlines of the marked areas (each state's apart, the borders between a marked triangle and one not marked alike) as the feature's inputs: `feature_inputs` answers them as `edges` (polylines in the body's component's coordinates), which the view draws while the feature is selected or hovered on the timeline ([Feature inputs](../topics/feature-inputs.md)). A preview of the feature answers them as `support_outlines` (the same polylines; only for a Support Regions feature), which its panel draws while it is open.

**The 3MF export** (`export` with `format` `3mf` and a `dialect`) meshes each body as it does without marks (with each triangle's face, as for faces coloured on their own) and marks that mesh's triangles by the body's Support Regions features that are built and before the timeline marker, in timeline order (a suppressed or rolled-back feature marks nothing): the faces found by their names on the body as exported, the profiles from their sketches as built. Each marked triangle is written whole in its state:

| `dialect` | Attribute of the `<triangle>` | Enforcer | Blocker |
|---|---|---|---|
| `bambu_studio`, `orcaslicer`, `qidi_studio` | `paint_supports` | `4` | `8` |
| `prusaslicer` | `slic3rpe:custom_supports` (the model declares `xmlns:slic3rpe="http://schemas.slic3r.org/3mf/2017/06"`) | `4` | `8` |

A 3MF without a dialect, the `cura` dialect (Cura has no such painting), OBJ and STL get no support marks; a body without marks is written without them. Colours of faces coloured on their own stay the triangles' base materials beside the support painting. A pick that is not there at the export (a face a later feature took away) marks nothing, with the export's warning "some faces or sketch profiles of support regions are no longer on their bodies, so the slicer does not get their marks".

**The slicers' format** (shared with the colour painting of faces coloured on their own: `paint_color`, `slic3rpe:mmu_segmentation`). The value is the slicers' text for a painted triangle: a stream of bits for the triangle (2 bits of how many of its sides are split, 0 for a whole triangle, then for a state below 3 its 2 bits, else `11` and 4 bits of the state less 3), four bits to a hexadecimal digit with the first bit the lowest, each digit written before those of the bits before it. A whole enforcer (state 1) is `4`, a blocker (state 2) `8`, filament 3 `0C`, filament 4 `1C` (`whole_triangle`, `whole_triangle_state`). The states of the support painting are 0 for none, 1 for an enforcer and 2 for a blocker; PrusaSlicer 2.9.2 and Bambu Studio write the value in the same way.
