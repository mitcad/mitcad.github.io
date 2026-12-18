# Guide curves of a loop

```json
{"type": "boundary_surface",
 "boundary": [{"sketch": "F1", "curves": ["c1", "c5", "c9", "c13", "c17", "c21", "c25"]}],
 "guides": [{"sketch": "F2", "curves": ["c3"]}, {"sketch": "F4", "curves": ["c2", "c6"]}]}
```

- The loop alone bounds the face: its edges are the loop's curves, and no guide bounds or splits it (the guides are the filling's free constraints).
- Each guide entry is one sketch's curves (planar or 3D), one entry per sketch; each curve is a guide of its own, so the curves need not join each other or the loop (they usually end on it). A guide has no continuity and no `chain`; edges and points are no guides. A guide may also be a curve feature's curve, `{"feature": "F8"}`, one continuous guide of all its pieces (Fill a Loop through curve features).
- The face must lie within 0.01 mm (`kGuideTolerance`) of every guide and of the loop's curves. Refused at evaluation, in words: `the surface does not run through a guide curve (a guide must lie inside the loop)`, its detail naming the guide and its gap (`the face runs 0.0345 mm off guide curve 2 (c6) at its farthest, more than 0.01 mm`), its places the guide painted and the farthest point last; `the surface through the guide curves does not follow the loop closely enough`; `the loop could not be filled through its guide curves`.
- Refused when added: guides of a network (`guide curves are for a boundary loop; a network runs through its curves`), a guide that is not sketch curves or has no curves, a guide with a continuity, and a curve that is both one of the loop's and a guide (`c5 is both a boundary curve and a guide curve of the loop`).
- The guides are references of the feature: an edited guide sketch makes the face again; a loop without `guides` fills as before.

In the application (app/COMMANDS.md, "Surface modelling"): Fill a Loop has Guide Curves (`guides`, one entry per sketch in the order its first curve was picked); editing the feature restores them. Patch with sketch curves alone (no edges) says: "Sketch curves alone do not make a patch. Select the enclosed profile for a flat patch, or use Boundary Surface with Type Fill a Loop for a loop picked as curves." A loop of sketch curves whose sketch has other curves joined to it (a handle beside a bowl's rim) is picked with Chain Selection off.
