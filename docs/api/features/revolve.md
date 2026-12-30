# `revolve`

A revolution: profiles turned about an axis into a solid (or, with `surface`, into walls without caps), joined to, cut from or intersected with bodies, or made a new body.

A feature definition of type `revolve` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › revolve](../topics/feature-definitions.md#revolve).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `profiles` |  |  |  |  | regions of one sketch, as for [extrude](../topics/feature-definitions.md#extrude). |
| `profile_curves` |  |  |  |  | sketch curves of one sketch or several as the profile, as an extrusion's: a solid revolution turns the areas their closed loops bound, a surface revolution their loops and open chains. |
| `profile_edges` |  |  |  |  | edges of one body as the profile ([Body edges as the profile of Extrude and Revolve](../topics/feature-definitions.md#body-edges-as-the-profile-of-an-extrusion-or-revolution)); no `project_axis` with them. |
| `profile_face` | value | mm |  | no | (optional): `{"body": "F2.b0", "face": "F2:side(c1[c4,c2])"}`, a planar face of a body as the profile instead of `profiles`, as an extrusion's `profile_face`: its bounded area, holes kept, turned about the axis. |
| `surface`, `curves` |  |  |  |  | a surface revolution, walls without caps, a new body or component (`a surface revolution is a new body or a new component`), of the profiles and of sketch curves or a curve feature's curve… |
| `axis` |  |  |  |  | a line reference: a sketch line `{"sketch": uid, "curve": "c4"}` (from its start to its end; any line, also a construction or centre line), an origin axis, a construction axis `"F7"`, a straight edge… |
| `extent` |  |  |  |  | (positive by the right hand rule about the axis direction): |
| `object_links` |  |  |  |  | the body of another component that the `to_object` object is or is a face of, with where it is seen, `{"F2.b0": {"source": "O1", "target": "O2"}}`, as an extrusion's `object_links`: the body is read… |
| `operation`, `participants` |  |  |  |  | as for extrude ([Extrude's operations](../topics/feature-definitions.md#extrudes-operations)), `new_bodies` and `new_components` too ([New Bodies and New Components](../topics/new-bodies-and-new-components.md)). |
| `cut_scope` |  |  |  | no | (optional): the bodies a Cut takes across the components of an assembly, as an extrusion's (Assembly scope for Extrude Cut): made in an assembly, it may machine the occurrences of linked and multiply… |
| `profile_offset` |  |  |  | no | (optional): the sketch profiles offset in their plane before they are turned, as an extrusion's, only with sketch profiles of a solid revolution (Profile offsets of a solid Extrude and Revolve, with… |
| `sheet_walls` |  |  |  | no | (optional, only with `cut`): `square` or `cutter`, the walls a cut leaves in a folded sheet's material, as an Extrude cut's (An Extrude cut's walls in sheet metal; across a bend *Sheet Walls of Hole… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "axis": "y",
    "extent": {
      "angle": 1.5708,
      "type": "angle"
    },
    "operation": "new_body",
    "profiles": [
      {
        "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}",
        "sketch": "F1"
      }
    ],
    "type": "revolve"
  }
}
```

## In the reference

A revolution: profiles turned about an axis into a solid (or, with `surface`, into walls without caps), joined to, cut from or intersected with bodies, or made a new body.

```json
{"type": "revolve",
 "profiles": [{"sketch": "F1", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "axis": "y",
 "extent": {"type": "angle", "angle": 1.5708},
 "operation": "new_body"}
```

- `profiles`: regions of one sketch, as for [extrude](../topics/feature-definitions.md#extrude).
- `profile_curves`: sketch curves of one sketch or several as the profile, as an extrusion's: a solid revolution turns the areas their closed loops bound, a surface revolution their loops and open chains. No `profiles`, `curves` or `profile_face` beside them.
- `profile_edges`: edges of one body as the profile ([Body edges as the profile of Extrude and Revolve](../topics/feature-definitions.md#body-edges-as-the-profile-of-an-extrusion-or-revolution)); no `project_axis` with them.
- `profile_face` (optional): `{"body": "F2.b0", "face": "F2:side(c1[c4,c2])"}`, a planar face of a body as the profile instead of `profiles`, as an extrusion's `profile_face`: its bounded area, holes kept, turned about the axis. The face is found by its topological name on every recompute; the feature depends on its body and on the features the name refers to. Extents `angle`, `full`, `symmetric`, `two_sides` (as for profiles: a negative single angle turns the other way, a side of nothing leaves one side) and `to_object` (the positive way up to the object as for profiles, with the same plane, face and body rules, `object_links` and refusals; the face's turn is trimmed where it first reaches the object, or with a body's `through` where it leaves the body for the last time, and the object's body is a dependency, so the turn follows a move of that body); no `profiles`, `surface`, `curves` or `project_axis` (refused: `a revolution of a body face takes no sketch profiles or edges`, `a revolution of a body face has no surface or curves`, `a revolution of a body face does not project its axis`). The face may touch the axis. A face that straddles the axis line is parted there as a sketch profile is (below), for every extent of less than half a turn and up to an object. A face that is gone, not planar, a mesh body's, names several faces, straddles the axis for half a turn or more (`the face reaches 0.64 mm past the revolve axis; it can only turn less than half a turn`; up to an object: `…, and the turn up to the object is half a turn or more`) or has the axis through it fails the feature, and so does an axis square to the face, beside it or at its rim, about which it turns within its own plane and sweeps no volume (`the revolve axis is square to the face`), and an object the turn does not reach with the whole face (`the target does not cut across the whole profile`); no other profile is taken instead. Faces: `side(<edge>)` from each edge of the face off the axis (by the edge's name in the body, an edge without one by its index among the face's edges), `start(<face>)` and `end(<face>)` keyed by the stored face reference (up to an object, the end is where the turn meets it); a full turn has no caps.
- `surface`, `curves`: a surface revolution, walls without caps, a new body or component (`a surface revolution is a new body or a new component`), of the profiles and of sketch curves or a curve feature's curve (`{"feature": "F7"}`, about the axis as it is, without `project_axis`); see [Surface extrusions, revolutions, sweeps and lofts](../topics/surface-modelling.md#surface-extrusions-revolutions-sweeps-and-lofts).
- `axis`: a line reference: a sketch line `{"sketch": uid, "curve": "c4"}` (from its start to its end; any line, also a construction or centre line), an origin axis, a construction axis `"F7"`, a straight edge `{"body": b, "edge": e}` or a fixed axis. `project_axis: true` projects it into the sketch plane.
- `extent` (positive by the right hand rule about the axis direction):
  - `{"type": "angle", "angle": a}`: one side; negative turns the other way; zero is refused (`the revolve angle must not be zero, got 0`);
  - `{"type": "full"}`;
  - `{"type": "symmetric", "angle": a}`: a to each side;
  - `{"type": "two_sides", "angle1": a1, "angle2": a2}`: a1 not negative; a negative a2 ends side two past the profile: the turn runs from -a2 to a1, so a1 + a2 must be more than zero (not for a body face);
  - `{"type": "to_object", "object": <object>}`: the positive way to the first face of the object reached (a plane, a face or a body, not a point or a line, [extrude](../topics/feature-definitions.md#extrude)'s `<object>`); with a body's `"through": true`, through the body to its last face, where the turn leaves it for the last time: the pieces of the turn are taken in the order of their angles about the axis up to the last one inside the body. A part of the profile that meets none of the object's faces fails as an extrusion's does ([A part of the profile without an end](../topics/feature-definitions.md#a-part-of-the-profile-without-an-end)).
- `object_links`: the body of another component that the `to_object` object is or is a face of, with where it is seen, `{"F2.b0": {"source": "O1", "target": "O2"}}`, as an extrusion's `object_links`: the body is read in its component and moved into the revolution's coordinates by the occurrences' placements at its point of the timeline. Without a link another component's body fails the revolution; a link for a body that is not the object's is refused (`body … is linked but not an object's`).
- `operation`, `participants`: as for extrude ([Extrude's operations](../topics/feature-definitions.md#extrudes-operations)), `new_bodies` and `new_components` too ([New Bodies and New Components](../topics/new-bodies-and-new-components.md)).
- `cut_scope` (optional): the bodies a Cut takes across the components of an assembly, as an extrusion's ([Assembly scope for Extrude Cut](../topics/feature-definitions.md#assembly-scope-for-extrude-cut)): made in an assembly, it may machine the occurrences of linked and multiply placed components it includes. Kept without effect for the other operations; not with a `participants` list, and a surface revolution takes none.
- `profile_offset` (optional): the sketch profiles offset in their plane before they are turned, as an extrusion's, only with sketch profiles of a solid revolution ([Profile offsets of a solid Extrude and Revolve](../topics/feature-definitions.md#profile-offsets-of-a-solid-extrusion-or-revolution), with the refusals at the axis).
- `sheet_walls` (optional, only with `cut`): `square` or `cutter`, the walls a cut leaves in a folded sheet's material, as an Extrude cut's ([An Extrude cut's walls in sheet metal](../topics/feature-definitions.md#an-extrude-cuts-walls-in-sheet-metal); across a bend *Sheet Walls of Hole and Revolve cuts* in sheet-metal.md); another operation with it is refused (`only a cut chooses the walls it leaves in sheet metal`).

The profile may touch the axis. Regions that touch are united into one face before the turn, so two parts of one surface that their shared edge would cut in two stay one face. A profile that straddles the axis line (an imported one: an edge on the axis with a part beyond it) is parted at the line and each part turns on its own side, for a turn of less than half a turn, and up to an object: each part turns up to the object (a plane through the axis is reached by the parts on both sides after the same angle) and the parts are fused. A part that reaches the object only after half a turn or more, and a turn of half a turn or more, would make the parts overlap: refused, saying how far the profile reaches past the axis (`a profile reaches 5 mm past the revolve axis; it can only turn less than half a turn`, up to an object `…, and the turn up to the object is half a turn or more`). An axis that passes through a profile is refused, and so is an axis square to the sketch plane, about which a profile turns within its own plane and sweeps no volume (`the revolve axis is square to the plane of profile <region>`). Faces are named as an extrusion's (a face across two regions carries both their segments' names); a full turn has no caps. An edit that gives a revolution a second angle (Two Sides, Symmetric) or takes it away swaps `start(` and `end(` of its cap names in what refers to them, as an extrusion's edit between one side and two does ([Extrude's faces](../topics/feature-definitions.md#extrudes-faces)). A pattern's copy of a revolution of body edges is the moved tool.
