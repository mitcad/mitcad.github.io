# Profile offset of a body face's extrusion

Cloud report. A solid `extrude` of a planar `profile_face` takes `profile_offset` as one of sketch profiles does (the section "Profile offsets of a solid Extrude and Revolve"):

```json
{"type": "extrude", "profile_face": {"body": "F2.b0", "face": "F2:end(r{...})"},
 "extent": {"type": "distance", "distance": -5}, "operation": "cut",
 "profile_offset": {"distance": "3 mm", "inward": true}}
```

- **What is offset.** The face's area as found on its body at each recompute, in the face's plane, before it is swept: without `inward` its outer boundary moves out and its holes shrink (a hole the offset closes goes), with `inward` the outer boundary moves in and the holes grow; corners stay sharp, as for sketch profiles (which the sketch profiles' `offset_regions` uses too). The body keeps its face.
- **Names.** Each side face is named after the body edge it comes from, `<feature>:side(<edge>)`, and the caps after the face, as without an offset, so references to them stay when the offset changes.
- **Extents.** Every extent a face's extrusion has (distances, two sides, symmetric, tapers, a start offset, up to an object, through all, To Next): the offset face is what is swept and trimmed, so a side up to a face or a body, and To Next, end where the offset footprint meets them, in the preview as in the committed feature.
- Zero, or no `profile_offset`, sends 0 and builds exactly what was built before.
- **Refused, in words:** a face that is not planar ("… is not planar: a profile offset takes a planar face"), an inward offset that leaves nothing of the face ("the inward profile offset is larger than the profile allows: nothing of it would be left"), one that splits it ("the inward profile offset splits the face into separate pieces: use a smaller offset"), one that grows a hole of the face until it reaches the outline ("the inward profile offset makes a hole reach the face's outline from 2.5 mm on, which would open up or split the face: use a smaller offset"), another the kernel cannot make ("the profile offset cannot be made at this distance: try a smaller one"). With `thin`, and for a `revolve` of a face, `profile_offset` is still refused ("a profile offset applies to the sketch profiles of a solid extrusion or revolution and to the body face of a solid extrusion, not to thin walls, a surface, a wrapped extrusion or a revolved body face").
