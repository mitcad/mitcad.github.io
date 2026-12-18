# A mirror's images round only the edges they have by name

A mirror of features takes `"edges_by_name": true` (default false, written only when set):

```json
{"type": "mirror", "objects": {"type": "features", "features": ["F61", "F62", "F64"]},
 "plane": {"origin": [0, 250, 0], "normal": [0, -1, 0]}, "edges_by_name": true}
```

The images of the fillets and chamfers among its features then round only the edges the images have by their names: each edge's name with the mirrored features' faces renamed as their images (`<mirror>:inst1(…)`), the faces of other features kept. An edge between a mirrored boss and a face of another feature that the image does not stand on (at the mirrored place the boss stands on another face, the opposite side wall) is left out at the image, without a warning; by default such an edge is looked for at its mirrored place (the edge whose middle, direction and length are the original's mirrored) and rounded there. A fillet none of whose edges the images have by name is repeated nowhere, which is no failure. Drafts and threads among the features are repeated as before.

The `.ipt` import tries its mirrors of features that hold a fillet or a chamfer so first, then as before (the history tells): a part's mirror of two bosses rounded where they meet one side wall has, in the file, no rounding where their images meet the opposite wall.
