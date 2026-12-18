# `sheet_face`

A `sheet_face` (Sheet rules and base Face) takes two more optional fields:

A feature definition of type `sheet_face` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Face options: thickness side and Bend Edges](../topics/face-options-thickness-side-and-bend-edges.md).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `thickness_side` |  |  |  | no | `"default"` (left out when saved), `"flipped"` or `"symmetric"`: which side of the sketch plane the material lies on. |
| `bend_edges` |  |  |  |  | `true` with `body`: a face whose sketch is in no panel's plane is joined to the sheet by a bend of the rules' radius (Bend Edges). |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "cmd": "add_feature",
    "def": {
      "bend_edges": true,
      "body": "F3.b0",
      "profiles": [
        {
          "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}",
          "sketch": "F6"
        }
      ],
      "rules": "F1",
      "type": "sheet_face"
    }
  }
}
```

## In the reference

A `sheet_face` (Sheet rules and base Face) takes two more optional fields:

- `thickness_side`: `"default"` (left out when saved), `"flipped"` or `"symmetric"`: which side of the sketch plane the material lies on. The default is the rules' `reference_side` (front: offsets 0 to `+t` along the sketch normal; back: `-t` to 0); flipped is the other side; symmetric is `-t/2` to `+t/2`. A flipped panel keeps its front surface on the sketch plane with its material running the other way (a chart whose `front_to_back_sign` is negative), so the panel's reference surface stays the sketch plane; a symmetric one has its front surface `t/2` below it. A face joined in a panel's plane (`body`, below) takes the panel's thickness and refuses any side but the default: `a face joined in the plane of a panel takes the panel's thickness; leave its thickness side at the default`.
- `bend_edges`: `true` with `body`: a face whose sketch is in no panel's plane is joined to the sheet by a bend of the rules' radius (Bend Edges). Without `body` it is refused (`Bend Edges join a face to a sheet: choose the sheet the face joins`). A face in a panel's plane is joined there as before, whatever `bend_edges` says.

```json
{"cmd":"add_feature","def":{"type":"sheet_face","rules":"F1","body":"F3.b0",
 "bend_edges":true,"profiles":[{"sketch":"F6","region":"r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}]}}
```

Bend Edges (`bend_face`): one straight edge of the face's regions runs along a free straight edge of a planar panel of the body (parallel to it, overlapping it, and on the edge's end face or within the sheet's thickness of it). The face's regions become panels of the sheet, as a new body's would (slots from the settled `panel_slots`), on the side of the sketch plane `thickness_side` says, and a bend joins them to that edge as Bend joins two placed sheets: the bend's angle is the angle between the panel and the face (towards the face's side of the edge), its radius and allowance the rules'; both keep their planes, the panel is cut back to the bend's tangent line on it (the Face's generated curve 13, unless the face already starts there) and the face to the bend's tangent line on the face (generated curve 53). The bend is slot 0 of the Face, its strip curves 40 to 43; the face's panels take the bend's front and back surfaces. So a 90-degree face drawn upright on a panel's edge with its material over the panel (`y = 0..2` at the edge `y = 0` of a `t = 2`, `r = 3` sheet) cuts the panel back by `r + t` and starts `r + t` above it; with its material outside the edge, by `r`. Refused in words: no such edge (`the face has no straight edge on or near a free straight edge of the sheet, where Bend Edges would join it`), several, a face across the edge's line, a face farther out than the bend reaches, and a panel or face shorter than the bend's setback. Unfold, Refold, the Flat Pattern and later flanges treat the bend as any other. A face edge shorter or longer than the sheet's edge, and one bend per separate part of the face: "Face Bend Edges: partial-width bends and several bends in one feature" below.

The desktop Face panel (`sheetFaceCommand`; app/COMMANDS.md, "Face: Join, Thickness Side and Bend Edges") sends `body` with the target's rules, `bend_edges` and `thickness_side`.
