# `sheet_rules`

`sheet_rules` owns fabrication parameters.

A feature definition of type `sheet_rules` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Sheet rules and base Face](../topics/sheet-rules-and-base-face.md).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "cmd": "add_feature",
    "def": {
      "allowance": {
        "k": 0.4,
        "type": "k_factor"
      },
      "bend_radius": 2,
      "bend_relief": {
        "depth": 3,
        "type": "round",
        "width": 1
      },
      "corner_relief": {
        "depth": 3,
        "type": "rectangular",
        "width": 1
      },
      "reference_side": "front",
      "thickness": 1,
      "type": "sheet_rules"
    }
  }
}
```

## In the reference

`sheet_rules` owns fabrication parameters. A `sheet_face` refers to an earlier rules feature and closed regions of one sketch in its owning component. Rule features may be shared across components. Rules use ordinary numeric or named parameter inputs; `allowance.k` is dimensionless, all other rule values below are lengths. Editing a shared rule changes all of its consumers.

```json
{"cmd":"add_feature","def":{"type":"sheet_rules","thickness":1,
 "bend_radius":2,"allowance":{"type":"k_factor","k":0.4},
 "reference_side":"front","bend_relief":{"type":"round","width":1,"depth":3},
 "corner_relief":{"type":"rectangular","width":1,"depth":3}}}
```

```json
{"cmd":"add_feature","def":{"type":"sheet_face","rules":"F2",
 "profiles":[{"sketch":"F1","region":"r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}]}}
```

Lengths must be finite and exceed the modelling tolerance, `1e-7 mm`; K must be finite in `[0,1]`. `bend_relief` takes `rectangular`, `round` or `slit` (Tear, no material removed, its width and depth may be 0) and is used where a flange, bend or fold ends inside the sheet. `corner_relief` also takes `tear` (and not `slit`). It supplies the Corner Relief feature when that has no override, and a Flange cuts it by itself where its bend meets another bend at a corner ([Corner relief at flange corners](../topics/sheet-unfold-refold-and-flat-pattern.md#corner-relief-at-flange-corners)). The walls of a flange on several edges still meet by their miters and corner gaps. Corner relief uses width for rectangular and round shapes. Its `depth` field is retained for saved definitions. The optional `flange_corner_relief` (true or false) turns the corner relief at flange corners on or off. `add_feature` and `edit_feature` of `sheet_rules` set it to true unless the definition gives `false`, so rules keep their old corners until they are edited. Base Face does not create a bend or relief. With `front`, material runs from sketch offset 0 to `+thickness`; with `back`, it runs from `-thickness` to 0 along the sketch normal. Face creates new bodies; it does not join existing solids.

Face retains exact line, arc, ellipse and spline boundaries, holes and separate islands. Adjacent selected regions form one solid while keeping their semantic panel identities, also after later folded features, whatever curve they meet along (an arc or a spline as well as a line). Initial panel slots follow canonical profile-key order. Settled `panel_slots` in saved definitions retain removed references as tombstones, so editing selection order does not reassign a panel. An edit may rename a reference and keep its panel: a `panel_slots` entry given in the edited definition with the number of a settled slot and a profile of that definition takes the slot's place (its body index, face names and what names them stay); other given entries are ignored, no slot is made up and every settled slot stays. A definition given without `panel_slots`, or with them as they were, keeps them as settled. A solid's body index is its smallest contributing panel slot. Semantic face names include `F3:sheet_front(0)` and `F3:sheet_back(0)`; source curve aliases remain on walls.

A changed profile is followed as Extrude follows its profiles: a region key is built from the curves around the region, so an edit of the outline (a corner rounded, a curve replaced, moved or added) gives the same region a new key. Each profile reference then finds the region inside the outline its stored key traces on the changed curves, else the region with the most curves in common, and the Face warns `region r{…} found as r{…} after a change in Sketch1` (the notice points at the region). The region found keeps the reference's panel slot, so the panel's identity, its face names and the later folds, flanges and other sheet features that name it keep working; the walls are named by the region's current curve segments, so a wall along an unchanged curve keeps its name. A reference that finds no region (its curves deleted) fails with `Sketch1 has no profile r{…}`. Curves are known by their ids, which continue from the highest one in use: a curve drawn into a sketch emptied of its curves and points takes the id `c1` again, and a reference with a `c1` then finds that curve's region, as an extrusion's profile does. A reference whose region the edit split into pieces fails with `region r{…} is split into r{…} + r{…} after a change in Sketch1; select the profiles again`, unless each piece other than the main one (the one with the most curves in common) is selected by a reference of its own: then the main piece keeps the reference's slot and each other piece the slot settled for its own reference. The pieces get no slots made up at evaluation: panel slots are settled in the definition when the Face is edited, and a slot given at evaluation could be handed to another region by a later edit, renaming panels and bodies without notice. So the Face fails until the pieces are selected, and selecting the other pieces (the stored reference still selects the main piece) keeps the existing panel's slot and names. Two references that find the same region (an old key and the current one) make one panel, under the reference that names it by its own key. A joined Face (`body` below) finds its profiles in the same way, but adds every piece of a split region (with the warning naming them), since its material has no panel identity of its own.

A Face with `"body": "F3.b0"` is joined to that sheet in a panel's plane: its sketch lies on the front or back surface of a planar panel of the body, it uses the body's rules, and its regions are added to that panel's material through the thickness (one union, so the regions must touch or overlap the panel; touching several coplanar panels is refused). The added material has no panel identity of its own: its sketch curves are the panel's boundaries (lineage), as a coplanar join leaves no seam. A face in no panel's plane joins by a bend with `bend_edges`, and a Face's material may lie on either side of its sketch plane or both (`thickness_side`): Face options: thickness side and Bend Edges.

```json
{"cmd":"add_feature","def":{"type":"sheet_face","rules":"F2","body":"F3.b0",
 "profiles":[{"sketch":"F4","region":"r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}]}}
```

```json
{"query":"sheet_state","body":"F3.b0"}
```

The body query returns `body`, `owner`, `status`, hex `version` and `shape_generation`, `rules`, `rules_version`, exact `panels`, `invalidated`, `blockers` and textual `diagnostics`. Each panel has `id:{feature,slot}`, a component-local sketch `frame`, and `region.loops`, each with named exact curve segments. Omitting `body` returns an array of current sheet entries. A missing or unavailable body returns `{body,status:"unavailable"}`. `status` is `valid`, `invalid` after an operation without a sheet adapter, or `blocked` when a failed operation retained geometry but prevents using it as valid material. Invalidity takes precedence when both causes exist; `blockers` still reports every responsible failed feature. `invalidated` names the first operation that took the sheet meaning away; later operations on the invalid body do not replace it.

`{"query":"sheet_rules","feature":"F2"}` returns `{feature,status,version,rules}` with resolved numeric rules. An unavailable rule returns `{feature,status:"unavailable"}`. Omitting `feature` returns all available rule outputs. Both queries are available through MCP's read-only query interface. Feature previews additionally report `sheet_states` from the preview result; querying the committed document does not publish the preview.

Shape and sheet domains are one evaluated result, including cache restoration. Ordinary Booleans, scales and face operations invalidate affected sheet meaning; they retain the solid. An ordinary feature (or a base feature) that replaces a valid sheet's body goes through the sheet-domain adapter first: where its result is still the sheet's material changed through the thickness of planar charts (a cut, a hole, a mirror or pattern of them, a rounded or bevelled contour corner), each planar chart's new outline is read from the result's faces on its front surface, the material it lost is removed from the domains as `sheet_cut` removes regions (new curves are generated curves of the feature, `F<feature>/g<k>`), and the rebuilt sheet must have the result's volume, area and centre of mass; the body then stays a valid sheet. Material it added in a panel's plane, through the thickness with walls normal to it and touching the panel's material (an Extrude Join of a sketch on the sheet's face by its thickness into it) is united with that panel, and its edges on the Extrude's profile curves keep those sketch curves' identities (Extend and Joins that stay sheet). Otherwise (material added outside a panel's plane or thickness or touching no panel, a bend changed, walls not normal to the material, faces on the surfaces broken by a dressup) the sheet is invalidated with that reason (`ordinary modelling replaced this body and the sheet-domain adapter could not re-derive its material: …`). An ordinary fillet or chamfer the domains cannot hold (a countersink at a hole's edge, a rounded surface edge) is instead kept as a `change` overlay of the sheet (`sheet_state.overlays`: `{"feature", "type": "change", "placement", "removed"}`): every later sheet feature rebuilds the solid from the domains and makes the material it changed again (its body before it against its result, moved with the body), and the developed form (Unfold, Refold, Fold, Bend, Flat Pattern) is refused, as for straight cuts. `sheet_reference` names an edge such an ordinary feature named (a thickness edge at a panel corner) by where it runs: the corner whose vertex it joins on the front and back surfaces. A straight edge such a feature named on a panel's front or back surface (the outline of material a Join added to a panel in its plane) is the boundary it runs along: the answer of a picked wall (`boundary`, `pieces`, `straight`, `axial`) with its `domain` and the `surface` it lies on (`front`, `back`), when exactly one straight boundary piece of the panels' charts holds both its ends; a planar face such a feature named, with `at`, is the panel whose surface holds that point on its material (`domain`).

An ordinary Fillet of constant radii, or Chamfer of equal distances, whose edges are all thickness edges at panel corners of a valid sheet, one at least beside a bend (a wall's side meeting its bend), rounds or bevels them as `sheet_corner_round` and `sheet_corner_chamfer` do in the developed outline, so the body stays a sheet whose Flat Pattern has them; the feature warns `Fillet1 rounds a corner beside a bend: rounded through the thickness in the sheet's flat outline, as Corner Round does` (`bevels … as Corner Chamfer does`), and a corner it cannot trim there fails with the reason in words. `sheet_reference` on the edge between a panel's wall and a bend's side (`E{F6:sheet_bend_side0(…)|F6:sheet_side0(…)}`) answers the panel's corner between that wall and its tangent line to the bend. Corners away from every bend go the same way without the warning (Fillet and Chamfer on sheet corners away from bends).

An ordinary feature that only removes material across one or more folded bends (an extrusion cut through both flanges at a bend, a hole reaching a bend) is applied as `sheet_cut` applies its profiles: every chart's footprint is read from the result's faces on its front surface (a panel's plane, a bend's cylinder, whose faces' own parameter curves map exactly into the bend's developed coordinates), the material each chart lost there is mapped into the developed plane of a panel with the touched bends opened, removed from every chart in that plane in one trim whose seams are the registered ports, and the bends are folded again. The sheet stays valid: Unfold, Refold and Flat Pattern work, and the flat pattern shows the cut's developed outline. In a bend the cut then runs through the thickness normal to the material, not along the feature's walls: where the rebuilt sheet differs from the feature's result (only inside the bends it crosses, and only where the feature cut through the material there), the body becomes the rebuilt sheet and the feature has a warning (`Extrude2 cuts across a bend: cut normal to the sheet there, as Sheet Cut does`). Material added across a bend, a cut in a bend that does not go through the material, or walls in a panel that are not normal to it invalidate the sheet with that reason as before. A sheet feature on an invalid sheet (Unfold, a flange) fails naming the feature that took the sheet meaning away and its reason in words, without internal ids, and points to Sheet Cut; on a blocked sheet it names the failed feature.

A pattern or mirror of features may repeat sheet features (a joined `sheet_face`, `sheet_flange`, `sheet_cut`, corner rounds, chamfers and reliefs) together with ordinary ones on one valid sheet body. The copies are made one after another in timeline order and keep the body a sheet: a flange is built again on the copy of its boundary (the panel boundary of the current sheet that the element's transform carries the original's boundary onto), its bend turning to the side the transform carries the original's side to, its offsets and width turned with the boundary; every other feature repeats the material it changed (what it added joined, what it removed cut, both moved by the transform), after which the sheet's domains are re-derived as above. A straight `sheet_cut` is cut again from the copy of its sketch's plane along the copy of its direction (re-derived, or an overlay where it crosses a bend), and the copy of a feature the sheet keeps as a `change` overlay (an ordinary fillet or chamfer, also on its own in the pattern) is kept as one too, the original's change moved by the transform. Each copy's domains and curves carry the pattern's identity, numbered per copy (slots offset by 100000 for each). Copies of features on several bodies, or on a body that is not a valid sheet, are made as for ordinary features (the material they changed, without re-deriving the sheet). A rigid Move or Align transforms the domains, and Component from Bodies changes their owner atomically. Occurrence placements do not change component-local domains. Generic body copies and split pieces without a sheet adapter report invalid sheet semantics. A failed operation blocks only its intended sheet targets; suppression, rollback and Undo remove that failure when it no longer applies. An automatic participant set is a dependency even when empty. Assembly-scoped cuts track target BodyUid ownership and exclusions.

Paste New copies the sheet rules and their parameter-expression dependency closure, including rules outside the component subtree. The copied rules are independent by default and precede their consumers. Feature, sketch, body and panel provenance references are remapped. Save/reopen recomputes definitions or restores matching geometry and sheet deltas together; old designs without sheet features retain ordinary-solid behaviour. Rules, Face and the folded operations below are native model features. Production Unfold/Refold, Flat Pattern, sheet Cut and DXF follow the sheet-metal contract.
