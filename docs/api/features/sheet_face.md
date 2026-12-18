# `sheet_face`

Face: the base face of a sheet-metal body.

A feature definition of type `sheet_face` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › sheet_face](../topics/feature-definitions.md#sheet_face).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "cmd": "add_feature",
    "def": {
      "profiles": [
        {
          "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}",
          "sketch": "F1"
        }
      ],
      "rules": "F2",
      "type": "sheet_face"
    }
  }
}
```

## In the reference

Face: the base face of a sheet-metal body. A `sheet_face` refers to an earlier [`sheet_rules`](../topics/feature-definitions.md#sheet_rules) feature and closed regions of one sketch in its owning component; without `body` it makes bodies of its own and does not join existing solids. A base Face makes no bend or relief.

```json
{"cmd": "add_feature","def":{"type":"sheet_face","rules":"F2",
 "profiles":[{"sketch":"F1","region":"r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}]}}
```

| Field | Meaning |
|---|---|
| `rules` | The rules feature's uid; in `add_feature` and its `preview` also an inline rules definition (below). |
| `profiles` | Closed regions of one sketch (`{"sketch", "region"}`). |
| `body` | Optional: a sheet body the Face joins, in a panel's plane or (with `bend_edges`) by a bend. |
| `panel_slots` | The settled panel slots of the profiles (`{"profile", "slot"}`), written by the model. |
| `thickness_side` | `"default"` (left out when saved), `"flipped"` or `"symmetric"`. |
| `bend_edges` | `true` with `body`: a face in no panel's plane joins the sheet by a bend. |

The Face keeps exact line, arc, ellipse and spline boundaries, holes and separate islands. Adjacent selected regions form one solid while keeping their semantic panel identities, also after later folded features, whatever curve they meet along (an arc or a spline as well as a line). A solid's body index is its smallest contributing panel slot. Semantic face names include `F3:sheet_front(0)` and `F3:sheet_back(0)` ([Sheet-metal bodies](../topics/sheet-metal-bodies.md)).

#### Face: panel slots

Initial panel slots follow canonical profile-key order. Settled `panel_slots` in saved definitions keep removed references as tombstones, so editing the selection order does not reassign a panel. An edit may rename a reference and keep its panel: a `panel_slots` entry given in the edited definition with the number of a settled slot and a profile of that definition takes the slot's place (its body index, face names and what names them stay); other given entries are ignored, no slot is made up and every settled slot stays. A definition given without `panel_slots`, or with them as they were, keeps them as settled.

#### Face: a changed profile

A changed profile is followed as Extrude follows its profiles: a region key is built from the curves around the region, so an edit of the outline (a corner rounded, a curve replaced, moved or added) gives the same region another key. Each profile reference then finds the region inside the outline its stored key traces on the changed curves, else the region with the most curves in common, and the Face warns `region r{…} found as r{…} after a change in Sketch1` (the notice points at the region). The region found keeps the reference's panel slot, so the panel's identity, its face names and the later folds, flanges and other sheet features that name it keep working; the walls are named by the region's current curve segments, so a wall along a curve the edit left as it was keeps its name.

- A reference that finds no region (its curves deleted) fails with `Sketch1 has no profile r{…}`. Curves are known by their ids, which continue from the highest one in use: a curve drawn into a sketch emptied of its curves and points takes the id `c1` again, and a reference with a `c1` then finds that curve's region, as an extrusion's profile does.
- A reference whose region the edit split into pieces fails with `region r{…} is split into r{…} + r{…} after a change in Sketch1; select the profiles again`, unless each piece other than the main one (the one with the most curves in common) is selected by a reference of its own: then the main piece keeps the reference's slot and each other piece the slot settled for its own reference. The pieces get no slots made up at evaluation (panel slots are settled in the definition when the Face is edited; a slot given at evaluation could be handed to another region by a later edit, renaming panels and bodies without notice). So the Face fails until the pieces are selected, and selecting the other pieces (the stored reference still selects the main piece) keeps the existing panel's slot and names.
- Two references that find the same region (an old key and the current one) make one panel, under the reference that names it by its own key.
- A joined Face (`body`) finds its profiles in the same way, but adds every piece of a split region (with the warning naming them), as its material has no panel identity of its own.

#### Face: joined in a panel's plane

```json
{"cmd": "add_feature","def":{"type":"sheet_face","rules":"F2","body":"F3.b0",
 "profiles":[{"sketch":"F4","region":"r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}]}}
```

A Face with `"body": "F3.b0"` whose sketch lies on the front or back surface of a planar panel of the body is joined to that sheet in the panel's plane: it uses the body's rules, and its regions are added to that panel's material through the thickness (one union, so the regions must touch or overlap the panel; touching several coplanar panels is refused). The added material has no panel identity of its own: its sketch curves are the panel's boundaries (lineage), as a coplanar join leaves no seam. Such a face takes the panel's thickness and refuses any thickness side but the default: `a face joined in the plane of a panel takes the panel's thickness; leave its thickness side at the default`. A face in a panel's plane is joined there whatever `bend_edges` says.

#### Face: thickness side

`thickness_side` says which side of the sketch plane the material lies on. The default is the rules' `reference_side` (front: offsets 0 to `+t` along the sketch normal; back: `-t` to 0); `flipped` is the other side; `symmetric` is `-t/2` to `+t/2`. A flipped panel keeps its front surface on the sketch plane with its material running the other way (a chart whose `front_to_back_sign` is negative), so the panel's reference surface stays the sketch plane; a symmetric one has its front surface `t/2` below it.

#### Face: Bend Edges

```json
{"cmd": "add_feature","def":{"type":"sheet_face","rules":"F1","body":"F3.b0",
 "bend_edges":true,"profiles":[{"sketch":"F6","region":"r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}]}}
```

With `body` and `bend_edges: true`, a face whose sketch is in no panel's plane is joined to the sheet by a bend of the rules' radius (Bend Edges). Without `body` it is refused: `Bend Edges join a face to a sheet: choose the sheet the face joins`.

- **Parts.** The face's regions joined to each other along whole sides (the seams a Face makes between its own panels) are one part. Each part has exactly one straight edge along a free straight edge of a planar panel of the body (parallel to it, overlapping it, and on the edge's end face or within the sheet's thickness of it) and is joined there by a bend of its own. The parts are bent one after another, each finding its edge of the sheet again, so two tabs along one edge are two bends on the pieces the first one leaves.
- **The bend.** The face's regions become panels of the sheet, as a Face's own body's would (slots from the settled `panel_slots`), on the side of the sketch plane `thickness_side` says, and a bend joins them to that edge as Bend joins two placed sheets: the bend's angle is the angle between the panel and the face (towards the face's side of the edge), its radius and allowance the rules'; both keep their planes, the panel is cut back to the bend's tangent line on it and the face to the bend's tangent line on the face (unless the face already starts there); the face's panels take the bend's front and back surfaces. So a 90-degree face drawn upright on a panel's edge with its material over the panel (`y = 0..2` at the edge `y = 0` of a `t = 2`, `r = 3` sheet) cuts the panel back by `r + t` and starts `r + t` above it; with its material outside the edge, by `r`.
- **Numbering.** The `k`th part (in the order of its first panel's identity) makes the Face's bend slot `k`, the curves it generates numbered from `100 k`: the panel's cut `10 + 100 k` to `13 + 100 k` (the cut back to the tangent line `13 + 100 k`), the reliefs `20 + 100 k` and `30 + 100 k`, the bend's strip `40 + 100 k` to `43 + 100 k`, the face's cut back to the bend `50 + 100 k` (`53` for one part), the cuts beside the bend `60 + 100 k` and `70 + 100 k`.
- **A face edge shorter than the sheet's edge** (a tab on part of it): the bend runs only where the face's edge is; at an end of the face's edge inside the sheet's edge, the panel takes the rules' bend relief beside the bend's end (`bend_relief`: its width beside the end, its depth past the bend's tangent line), as a flange with an offset end does.
- **A face edge longer than the sheet's edge**: the bend runs over the whole sheet's edge (its ends follow the panel's sides on to the setback line, as a flange's whole ends do), and the face is cut back beside the bend, where it passes an end of the sheet's edge, by the depth of the rules' bend relief, as a flange's wall wider than its edge.
- A face edge that stops short of an end of the sheet's edge by no more than the modelling rounding is taken as reaching it. One that stops short of where the panel's slanted side meets the setback line is refused (`the face's edge at the bend stops short of an end of the sheet's edge where the bend starts; …`).
- **A face one bend radius out from the sheet's edge** (its inner surface `r` from the edge's end face, within the sheet's thickness of it, so `r <= t`) is bent from the sheet's edge itself: the panel is not cut back to a setback line, and a tab on part of the edge only takes the rules' bend reliefs beside the bend's ends inside the edge (their depth from the edge). The bend then runs over the piece of the sheet's edge between the reliefs, which `bend_part` finds among the panel's free edges on the edge's line after the cut, as a flange at position `edge` does.

So, with `t = 2`, `r = 3` and a rectangular relief 2 wide and 3 deep, a tab 15 wide drawn upright on the middle of a 40 mm edge cuts the panel back by `r + t = 5` over the tab's width and takes a 2 x 8 relief beside each end of the bend; a face 50 wide on the same edge bends over all 40 mm and is cut back 3 mm beside the bend over the 5 mm it passes each end.

Refused in words: no such edge (`the face has no straight edge on or near a free straight edge of the sheet, where Bend Edges would join it`), a part along no edge of the sheet (`a part of the face meets no edge of the sheet; Bend Edges join each separate part of the face at an edge of the sheet`), a part along several edges (bends at two edges of one part would close a loop of the sheet no flat pattern opens), a part whose edge an earlier part's bend relief took, a face across the edge's line, a face farther out than the bend reaches, and a panel or face shorter than the bend's setback. Unfold, Refold, the Flat Pattern and later flanges treat the bend as any other.

The rules' bend relief beside a bend that ends inside the sheet's edge is cut whatever its type, a Tear too ([Bend reliefs](../topics/sheet-metal-bodies.md#bend-reliefs)). Where the face's edge ends inside the sheet's edge and that relief would reach the seam of a bend with the panel (a neighbour past its Tear slit, or the bend of another part of the face), the Face is refused in words before anything is cut: `the bend relief beside an end of the face's bend reaches into a bend beside it on the sheet's edge: a face whose edge stops further from that bend, or a narrower bend relief in the sheet's rules, leaves that bend whole`. Where the cut back itself crosses a bend's seam, it goes on through that bend.

#### Face: rules of its own

```json
{"cmd": "add_feature","def":{"type":"sheet_face",
 "profiles":[{"sketch":"F1","region":"r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "rules":{"thickness":"2 mm","bend_radius":"1 mm","allowance":{"type":"k_factor","k":0.44},
          "reference_side":"front","bend_relief":{"type":"round","width":1,"depth":2},
          "corner_relief":{"type":"round","width":1,"depth":2}}}}
```

In `add_feature` and its `preview`, a `sheet_face` whose `rules` is a rules definition (`type` `sheet_rules` may be left out) adds a `sheet_rules` feature just before the Face and the Face using it: one undo step named after the Face (`Add SheetFace1`), one recompute, the Face's `uid` and `name` and the rules' `rules` uid in the answer. The preview evaluates both on a copy and reports the Face. A saved Face always refers to its rules by uid; `edit_feature` takes no inline rules (editing the rules is editing their feature, which every Face using them follows).

#### Face: in the application

The desktop Face panel (`sheetFaceCommand`; app/COMMANDS.md, "Face: Join, Thickness Side and Bend Edges") sends `body` with the target's rules, `bend_edges` and `thickness_side`.
