# Draft: a pull direction of its own, and fixed edges without a plane

GitHub mitcad/: the drafted face's other edge was an arc, and no plane on the body was square to the direction the reporter wanted to pull in.

```json
{"type": "draft", "body": "F2.b0", "faces": ["F2:side(c1[c4,c2])"],
 "plane": {"body": "F2.b0", "face": "F2:start(…)"}, "angle": 0.0873,
 "pull": {"body": "F2.b0", "edge": "E{F2:side(c4[c3,c1])|F2:side(c1[c4,c2])}"}}
{"type": "draft", "body": "F2.b0", "faces": ["F3:end(…)"], "angle": 0.0873,
 "fixed_edges": ["E{F3:end(…)|F4:side(…)}"], "pull": "z"}
```

`pull` (optional) is the pull direction apart from the fixed plane: a plane or a planar face gives its normal (a face's into its material, as a face picked as the plane does), an origin or construction axis, a straight edge, a sketch line or a fixed axis its direction, a cylinder's, cone's or torus' face or a circular edge its axis. The faces still turn about the plane (or their fixed edges); `flip` reverses the pull direction either way. Without `pull` the pull direction is the plane's normal as before, so stored drafts read, write and rebuild unchanged.

`plane` may be left out only with `fixed_edges` and `pull`: the pull direction then gives the direction, and the kernel gets the plane through the origin square to it. The refusals, before anything is built: `a draft needs the fixed plane its faces turn about` (neither plane nor fixed edges), `a draft about fixed edges needs a fixed plane or a pull direction`, `the pull direction: … is not …` (a body, a point), and from the kernel `a draft on both sides of the fixed plane needs a pull direction that crosses the plane, not one that lies in it` (Symmetric or Two Sides with the pull direction in the plane). The fixed edges' own refusals stay ("… must be straight", "… runs along the pull direction", one edge per face, one side only).

A pattern's or mirror's copies of such a draft pull along the image of its pull direction, measured where the original is.
