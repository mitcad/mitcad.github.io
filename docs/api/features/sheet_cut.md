# `sheet_cut`

A developed `sheet_cut` (the Type Profiles, Cut across bends) took a sketch on the front or the back surface of its `stationary` panel only; a sketch on a plane between a channel's two flanges was…

A feature definition of type `sheet_cut` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Sheet Cut from a sketch parallel to its face, on one face or two](../topics/sheet-cut-from-a-sketch-parallel-to-its-face-on-one-face-or-two.md).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F3.b0",
    "open_bends": [
      {
        "feature": "F4",
        "slot": 0
      },
      {
        "feature": "F5",
        "slot": 0
      }
    ],
    "profiles": [
      {
        "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}",
        "sketch": "F7"
      }
    ],
    "second_stationary": {
      "feature": "F5",
      "slot": 0
    },
    "stationary": {
      "feature": "F4",
      "slot": 0
    },
    "type": "sheet_cut"
  }
}
```

## In the reference

```json
{"type":"sheet_cut","body":"F3.b0","stationary":{"feature":"F4","slot":0},
 "second_stationary":{"feature":"F5","slot":0},
 "open_bends":[{"feature":"F4","slot":0},{"feature":"F5","slot":0}],
 "profiles":[{"sketch":"F7","region":"r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}]}
```

A developed `sheet_cut` (the Type Profiles, Cut across bends) took a sketch on the front or the back surface of its `stationary` panel only; a sketch on a plane between a channel's two flanges was refused ("the cut sketch … is not on a surface of the developed …"), so a cutout dimensioned once on the channel's mid-plane could not be cut across a flange's bend, and not into both flanges at once.

- **A sketch on any parallel plane.** Each sketch may lie on the `stationary` panel or on any plane parallel to it: in front of it, behind it, inside the material or between two walls (`sketch_parallel_map`). Its profiles are projected along the panel's normal into the panel's chart, which is the same map a sketch on the face had, and cut as before: the bends of `open_bends` developed, every chart in the panel's developed plane trimmed, the input configuration restored. A cut from a parallel plane therefore takes exactly what the same profiles drawn on the face take, across bends too; the Flat Pattern, Unfold and Refold follow it as they follow any developed cut. A sketch that is not parallel to the face is refused: "the cut's sketch is not parallel to the face it cuts: draw it on that face or on a plane parallel to it".
- **A second face.** `second_stationary` (optional; saved only when set) names a second flat panel, such as the other flange of a U-channel. The same profiles are projected onto it along its normal and cut there, after the first face, in the second panel's developed plane. Each bend of `open_bends` is developed with the face nearer to it through the sheet's seams (counted in material domains crossed; the first face on a tie or when neither reaches it, `bends_by_panel`), so a channel's flanges each open the bend that joins them to the web. Every sketch must be parallel to both faces. Refused: the same panel twice ("the sheet cut's two faces are the same face"), two faces in one plane ("… lie in one plane: one of them cuts both"), a second face on a lofted flange's sheet, and `second_stationary` with the modes `straight` and `plane`. Profiles that reach one face only give the warning "the cut profiles do not reach the material of one of its two faces"; profiles that reach neither keep the old warning.
- **Unchanged.** `sketch_surface_map`, which Perforate, Bead and Punch use, still takes a sketch on the front or back surface only; Sheet Cut's Types Straight (also with Symmetric) and To Plane, cuts without `second_stationary` and those the imports make read and evaluate as before. Patterns and mirrors repeat a developed cut's material change whatever plane its sketch lies on, and an edit of the sketch's plane offset leaves such a cut as it was.
