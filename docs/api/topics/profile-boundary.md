# Profile Boundary

The face's outline a sketch got when it was made (a projection with `"automatic": true`) is an automatic boundary: it does not split an area the sketch's own curves close (Profile selections). With bosses standing on the face, the outline holds their circles, and an inset of the outline (drawn, or an offset of its lines) is then one profile with the bosses' footprints inside it. Profile Boundary chooses curves of the outline that bound profiles as the user's own curves do, while they stay curves of the linked outline:

| Command | Fields | Result |
|---|---|---|
| `sketch.set_profile_boundary` | `sketch`; `curves` (curves of the sketch's automatic outline, `c12`); `boundary` (default true: they bound profiles; false: they are automatic boundaries again) | the editing commands' fields; one undo step `Profile Boundary in Sketch3`; a curve that is not of the automatic outline (a drawn curve, a projection the user made, which bounds profiles already) is refused in words (`only curves of the face's outline that the sketch got when it was made can be chosen to bound profiles`, the curve's id in the detail) and nothing changes |

- The choice is the projection's `boundaries` (`["c12", "c14"]`, sorted, left out when empty), saved with the design and shown in the `sketch` query's `projections`.
- A chosen curve is an own curve of the sketch: a chosen circle inside an own area makes a hole in it, and the circle's disc is a profile of its own (`r{c12}`); choosing only some circles leaves only their footprints out. The area keeps its key (a region is keyed by its outer loop), so an Extrude that uses it takes the holes too. Without an own area around them (no inset), the face-bounded region around the footprints stays as it was, with its key.
- The curves follow the face's edges as the outline does (they stay its entities), and stay chosen. Project Again carries the choice to the curves the old ones went to; a curve the outline no longer lists (deleted, converted with Convert to Unlinked Sketch Geometry, which makes it the user's anyway) leaves the list.
- 3D sketches have no automatic outline and no Profile Boundary.

The application's Profile Boundary (`sketch.profile_boundary`, SKETCH › MODIFY) sends it with the selected outline curves.
