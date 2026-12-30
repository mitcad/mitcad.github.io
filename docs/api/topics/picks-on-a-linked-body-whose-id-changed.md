# Picks on a linked body whose id changed

A linked body keeps its id while it comes from the same body of the linked design ([Names and ids of a linked design's bodies](../topics/names-and-ids-of-a-linked-designs-bodies.md)). When the feature that made it there is replaced by another (an Extrude Cut that cut a sheet metal part in two by a Sheet Cut), the body comes from another body, so it gets a new id and the old one stays unused. Whatever used the old id, a joint's or constraint's origin, a sketch's projection, any feature's pick with its `links`, a drawing's annotation, a comment, follows it to the new body when the linked file is read again (`update_link`, `update_links`, `link_update_preview`, Edit in Place).

A pick is followed as a whole: its body and every face, edge and vertex of it that it names. It goes to a new body when

- that body is in the same link and in the same occurrence of the linked design as the old one (`O3/F2.b0`: in `O3`), never in another placement of the same part;
- it has every picked face, by a name that only that face had on the old body and only one face has on the new one, on a surface of the same type; a name that a rebuilt sheet gave anew is looked through (below);
- a picked edge or vertex is there between those faces: as many edges between the two as before, on curves of the same type;
- it did not have these faces before the update, no other body has them all now that did not then, and no other body that went had them.

A sheet feature rebuilds the sheet, and its faces get other names: a piece of the front that a cut had split (`F3:sheet_front(0)#1`) is whole again (`F3:sheet_front(0)`), and the wall of a hole (`F5:side0`) lies along a curve of the sheet (`F3:sheet_side0(F5:sheet_curve(0))`). Such a face is the one that the same feature made, on the same surface at the same place (within 0.01 mm). A curve's number only counts the curves its feature made, so it tells a hole that moved only where that feature made no other. A hole that moved in the same update as its name changed is not told: `owner_changed`.

The order of bodies and faces and a hole's size decide nothing. A body named alone (a Combine's tool, a drawing view's body) goes to the one new body with any of the names that only the old one had.

A pick that goes nowhere is marked as a gone face is (`F3:replaced(…)`), and the update's `messages` say why, one line per feature:

| What became of it | The message | In `broken` |
|---|---|---|
| a face is gone | `Joint1: a face it uses on Board is no longer in the linked design; it stays, marked as broken, until it is given another face` |  |
| the faces are there, their edge is not (`an edge`, `a vertex`) | `Joint1: an edge it uses on Board is no longer in the linked design; …` |  |
| the body is gone with all of it | `Joint1: the body it uses on Board is no longer in the linked design; …` |  |
| several bodies have it, or another than its own | `Joint1: the geometry it uses on Board may be on another body of the linked design now, and which one could not be told for certain; it stays, marked as broken, until you edit it and pick the geometry again` | `"reason": "owner_changed"` |

A joint on such geometry has an error that says to pick it again: `the edge it uses was not found when the linked design of Board was read again: pick the edge again`, or, when its body is not there, `the body it uses is no longer in the linked design of Board: another body may have its geometry now, so pick the geometry again`. Neither says that the geometry was deleted. The ids are in the error's detail. `edit_feature` with another `geometry` in the broken origin repairs the joint; everything else of it and its dependents stay.
