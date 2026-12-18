# A primitive on a face of another component's body

A box, cylinder, cone, sphere or torus may stand on a planar face of a body of another component: `"links": {"<body>": {"source": "<occurrence>", "target": "<occurrence>"}}` (an `OccurrenceLink` per body, as a construction plane's `links`, Geometry of other components) reads the body in its component and moves it into the primitive's coordinates by the occurrences' placements at the primitive's point of the timeline:

```json
{"type": "cylinder", "plane": {"body": "F2.b0", "face": "F2:end(r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]})"},
 "center": [0, 0], "diameter": 10, "height": 8, "operation": "new_body",
 "links": {"F2.b0": {"source": "O1"}}}
```

The primitive stands where the design places the face and follows when the occurrence moves. Without a link another component's body is out of reach, and the primitive fails. Copies, moves to another component, Save as Component, Replace Component and moved occurrences carry the links as they carry a construction plane's. The `.f3d` import gives a primitive these links when the face it stands on is a face of an inserted design's part.
