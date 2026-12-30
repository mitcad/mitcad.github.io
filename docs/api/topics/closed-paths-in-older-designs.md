# Closed paths in older designs

A `sweep` round a whole closed path has one face to each segment of its profile and curve of its path: round a circle or an ellipse `F5:side(c1)`. That was so where the path closes at the profile and its two ends lie on either side of the profile's plane by a rounding; a path that closes on the plane itself had one face to a side then too. The solid is the same.

`older_start` (optional, `true` or left out): such a side is two faces. It stays through edits that leave it out, saves, copies and scripts; `false` in an `edit_feature` takes it off, and what names one of the two faces may then find another part of the side or nothing. It changes nothing on an open path, or with the `parallel` orientation, twist, taper, an end scale, guide rails or guide surfaces.

The design file lists these sweeps (`sweeps_with_older_start`, `["F5"]`; an empty list when a design has solid sweeps and none is one). In a design without the list that was saved last by 0.97 or later, or by a program that writes no statistics (`mitcad-cli`), no sweep is one.

```json
{"type": "sweep", "profiles": [{"sketch": "F4", "region": "r{c1}"}],
 "path": {"sketch": "F3", "curves": ["c1"]}, "operation": "new_body",
 "older_start": true}
```
