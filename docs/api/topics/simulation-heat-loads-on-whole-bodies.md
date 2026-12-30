# Simulation: heat loads on whole bodies

A `convection` or `radiation` thermal condition also takes `bodies`: whole bodies by uid, each one of the study's bodies. A body stands for all its outer faces, in every placement the study has it in. The condition keeps the body, not a list of faces, so it follows the body's faces when the model changes. Where a bonded contact that is not suppressed covers a face, on either side, the condition does not act: only the area outside the contacts loses or takes heat, whether the faces are named or a body's. A body whose only convection or radiation is inside a joint has no temperature determined by it. `faces` and `bodies` can be given together, and a face both names counts once. One of the two must name something: "Heat: Air: it names no face or body". A `heat_flux` still takes faces only, and a `temperature` faces, edges or vertices; neither names bodies ("only a heat generation, a convection or a radiation names bodies").

```json
{"name": "Air", "type": "radiation", "bodies": ["F1.b0"],
 "emissivity": 0.8, "ambient": 20.0}
```

In the app, the Faces field of Convection and Radiation also takes a body. The Convection panel starts at a `coefficient` of 5 W/(m²·K), still air on most parts; a command always gives its own.
