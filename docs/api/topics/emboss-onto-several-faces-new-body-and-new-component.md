# Emboss onto several faces, New Body and New Component

An emboss takes `more_faces`: further faces of the body of its `face`, by name, which the profiles are projected onto together with `face`. The faces of one body share their edges, so a projected profile may cross the edges between them (the faces of a body revolved from a spline of several pieces): its piece of the faces runs on across them, and it is raised from them or sunk into them along each face's normals into one solid. A profile is refused, named, only when it falls partly or wholly off all of the faces (`the profile r{…} falls partly off faces F2:side(c1), F2:side(c2) along the projection …`; the person reads `… falls partly off the faces …`, every face painted). `more_faces` implies the projection, as `direction` does: a wrap and a planar face take one face. Each face is listed once and comes from a feature before the emboss; a list without `face` is refused as a projection without a face. Left out when empty (one face, as before). Each further face is followed as `face` is when the body changes.

`mode` takes `new_body` and `new_component` besides `raise` and `sink`: the profiles are raised as for `raise`, and the raised shape is made a body of its own, in a new component for `new_component` (`new_component()`); the face's body is left as it is. Participants are refused with them, as for any new body.

```json
{"type": "emboss", "profiles": [{"sketch": "F4", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
 "face": {"body": "F2.b0", "face": "F2:side(c1)"}, "more_faces": ["F2:side(c2)"],
 "depth": 1, "mode": "new_component"}
```

Extrude's `wrap` wraps onto a cylinder or a cone only and has no projection, so it takes one face as before.
