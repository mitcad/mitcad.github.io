# Body edges as the profile of Extrude and Revolve

```json
{"type": "extrude", "profile_edges": {"body": "F2.b0",
  "edges": ["E{F2:end(r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]})|F3:hole0.csink}"]},
 "extent": {"type": "distance", "distance": 5}, "operation": "new_body"}
```

- The edges are found by their topological names on every recompute (a renamed one found again with the usual warning; one that is gone fails the feature with the edge's refusal and suggestions, nothing else taken instead), joined end to end, and placed in the plane Thin Extrude finds for its edges: that of the first planar face of the body holding them all (its outward normal), else the plane they span (its normal away from the middle of the body's box).
- **Closed loops in one plane** bound regions as a sketch's closed curves do: a loop inside another is its hole. A solid extrusion sweeps them along the plane's normal with every extent, start offset, `direction` and `flip` a sketch profile takes; a revolution turns them about its axis with every extent (angles, full, up to an object). With `surface` their loops are swept or turned as a surface instead.
- **Open chains, or chains in no one plane**, make a surface only: without `surface` the feature fails with `open or non-planar edges make a surface only: use Surface Extrude` (`… use Surface Revolve` for a revolution). A surface extrusion sweeps them along their plane's normal, or along its own `direction`; edges in no one plane only along a `direction` (`the selected edges do not lie in one plane: a surface of them is extruded along a direction; choose one` without one). A surface revolution turns them where they lie.
- The curves are named `c1`, `c2`, … in the order of the listed edges, so the result's faces are named as a sketch profile's: the walls `F5:side(c1[c4,c2])` (a closed edge's `F5:side(c1)`), the caps by the region's key, a surface's `F5:side(c1)`.
- Refused in words beside them: profiles, a face, curves or a wrap (`a profile of body edges goes alone: …`), thin walls (`… thin walls follow edges as thin.edges`), a start object, `cut_scope`, Taper Edges, a profile offset, a surface that is not a new body or component, no edges (`select the edges of the profile`), and for a revolution `project_axis`.
- A pattern's copy of an extrusion finds the edges as the original did and moves their plane as a sketch's; a revolution's copy is the moved tool.
