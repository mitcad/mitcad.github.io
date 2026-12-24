# `infill_zones`

An `infill_zones` feature gives zones of a solid or mesh body infill densities of their own, for the slicer.

A feature definition of type `infill_zones` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Infill Zones: infill_zones](../topics/infill-zones-infill_zones.md).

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
      "type": "infill_zones",
      "zones": [
        {
          "density": 40,
          "share": 0.25,
          "triangles": [
            [
              0,
              2,
              1
            ],
            [
              0,
              1,
              3
            ],
            [
              0,
              3,
              2
            ],
            [
              1,
              2,
              3
            ]
          ],
          "vertices": [
            [
              0,
              0,
              0
            ],
            [
              10,
              0,
              0
            ],
            [
              0,
              10,
              0
            ],
            [
              0,
              0,
              10
            ]
          ]
        }
      ]
    }
  }
}
```

## In the reference

An `infill_zones` feature gives zones of a solid or mesh body infill densities of their own, for the slicer. The feature changes no geometry: the body stays as it is. A print strength study's [`use_simulation_infill`](../topics/simulation-studies-an-optimized-infill.md) makes it, a 3MF import of a slicer's modifier volumes makes it, and it can be written with `add_feature` and `edit_feature`.

```json
{"cmd": "add_feature", "def": {"type": "infill_zones", "body": "F2.b0",
  "zones": [{"density": 40, "share": 0.25,
             "vertices": [[0, 0, 0], [10, 0, 0], [0, 10, 0], [0, 0, 10]],
             "triangles": [[0, 2, 1], [0, 1, 3], [0, 3, 2], [1, 2, 3]]}]}}
```

| Field | Value |
|---|---|
| `body` | a solid or mesh body |
| `zones` | 1 to 20 zones, in order: where two overlap the later one counts |
| `zones[].density` | the infill density, 0 to 100 % |
| `zones[].share` | its part of the infill's volume, 0 to 1, for the estimate; left out, worked out from the zones' volumes |
| `zones[].vertices`, `zones[].triangles` | a closed mesh facing outwards, mm in the body's component's coordinates |

It is refused in words: no zone or too many, a density or share out of range, a mesh that is not closed or faces inwards ("zone 2: its mesh is not closed"), a body that is neither a solid nor a mesh body.

**Which zones count.** The body's last Infill Zones feature that is built, not suppressed and before the timeline marker. Outside its zones the body's own `fill_density` stays. The zones go with the body and its plate; they stay where they were made when a later feature changes the body. `print_settings` of the body gives them as `infill_zones` (`{feature, name, zones: [{density, share}], mean}`), and `print_estimate` counts them and gives the same per body.

**Shown in the view.** The build keeps contour lines of the zones as the feature's inputs (`feature_inputs`, `edges`), of every zone but the first when there are several (the first is most often the whole part); a preview gives them as `support_outlines`. The timeline's entry has `infill_zones` (`{body, densities}`).

**The 3MF export** with a `dialect` writes each zone as the slicer's modifier volume, which sets the density alone:

| `dialect` | The zone | Its density |
|---|---|---|
| `prusaslicer` | a `<volume>` of the object with `volume_type` `ParameterModifier` in `Metadata/Slic3r_PE_model.config` | `fill_density` |
| `bambu_studio`, `orcaslicer`, `qidi_studio` | a mesh object of its own, a `<part subtype="modifier_part">` in `Metadata/model_settings.config` | `sparse_infill_density` |
| `cura` | a mesh object with `cura:infill_mesh`, its place in the order in `cura:infill_mesh_order`, no walls, top or bottom of its own | `cura:infill_sparse_density` |

A 3MF without a dialect is written without the zones and says so in the export's `warnings`; STL and OBJ have none.

**Read back.** A 3MF import takes modifier volumes that set an infill density out of the bodies and makes them Infill Zones of the body they belong to, in the import's undo step; zones the feature refuses (a mesh that is not closed) are left out with a warning.

Limits: in the Bambu family's slicers and in Cura a modifier also changes another part it overlaps in the same object, and a zone may reach a voxel outside its body; a modifier volume without an infill density is read as before.
