# Curves in several runs

Surfaces often cross in more than one place: a tube through a tube, a plane lengthwise through a tube, a circle projected through both sides of a tube. An [`intersection_curve`](../topics/feature-definitions.md#intersection_curve) (two sketches, faces and bodies, a plane's section) and a Projected Curve keep every run of such a crossing as the feature's one curve.

- **Order.** The runs come by how far each one's nearer end lies from the point a curve in one run starts by (where the first chain starts, for faces, bodies and planes the component's origin), the nearest first, and each runs from that end. A closed run stays as the kernel gives it and counts by the point it starts at. Of runs as far (within 0.001 mm) the one farther along X comes first, then along Y, then along Z. The pieces' names go on across the runs (`F5:curve1` … `F5:curveN`). A curve in one run is what it always was.
- **`keep`** (optional, `[x, y, z]`, mm in the component's coordinates) keeps only the run nearest the point, its names from `F5:curve1` on. It is asked again whenever the curve is made, and does nothing to a curve in one run. Reorient Design turns it with the design. A crossing that branches is refused with it too.

```json
{"type": "intersection_curve", "first": {"geometry": [{"body": "F2.b0"}]},
 "second": {"geometry": [{"body": "F4.b0"}]}, "keep": [20, 0, 8]}
```

- **Drawn apart.** The `feature_curves` query and a preview's `curve` give a polyline for each run in `polylines`.
- **What takes every run:** a sketch's Project and Intersect, Trim and Split Face (each run cuts), Surface Extrude and Surface Revolve, a Move of the curve.
- **What refuses them.** Sweep and Pipe paths, guide rails and auxiliary curves, a loft's centre line, rails and curve sections, Pattern on Path, construction planes and points along a path, a router's path, Rib and Web need one continuous curve and fail in words: `the curve is in 2 separate runs, and one continuous curve is needed here: pick a curve in one run, or keep one run of an Intersection Curve or a Projected Curve with its Keep Point`; the agents' text names the feature (`the curve of IntersectionCurve1 is in 2 separate runs, not one continuous curve: …`). A Boundary Surface and a Composite Curve refuse them in their own words. The same holds for every curve feature whose pieces lie apart: an Isoparametric Curve's several curves, a Move of several curves.
- **Ends.** A Blend Curve's end and a Curve on Face's held end are at either free end of any open run, named by `run` beside the end's `end` ([One run of a curve in several, as an end](../topics/curves-in-several-runs.md#one-run-of-a-curve-in-several-as-an-end)). Without `run` they read the start of the first run and the end of the last.

## One run of a curve in several, as an end

Nothing names a run: a plane lengthwise through a tube gives two lines of the same face, and their order changes with their places. So an end that is on one run keeps where all open runs started and ended when it was picked:

```json
{"type": "blend_curve",
 "first": {"curve": {"feature": "F3"}, "end": "end",
           "run": {"picked": 0, "ends": [[[-60, 0, 8], [60, 0, 8]], [[-60, 0, -8], [60, 0, -8]]]}},
 "second": {"curve": {"feature": "F3"}, "end": "end",
            "run": {"picked": 1, "ends": [[[-60, 0, 8], [60, 0, 8]], [[-60, 0, -8], [60, 0, -8]]]}}}
```

- `run`: `ends`, the start and the end of each open run, in the coordinates of the curve feature's component; `picked`, the place of the run in them, from 0. `end` is then an end of that run as `ends` gives it. A [`blend_curve`](../topics/feature-definitions.md#blend_curve)'s `first` and `second` and a [`curve_on_face`](../topics/feature-definitions.md#curve-on-faces-held-ends)'s `start` and `end` take it, with a curve feature's `{"feature"}` only; a `curve_on_face` with `end` given.
- **Asked for.** `{"query": "sketch_curve_ends", "curve": {"feature": "F3"}, "at": [x, y, z]}` answers the run nearest the point: `start`, `end` and the `run` to write; `{"no_ends": true}` for a run that is closed or branches; for a curve in one run its `start` and `end` alone. With `run` in place of `at` it answers where that run's ends are now, `null` for one lost.
- **Free ends.** The ends of a run's pieces that no other piece of it meets (within the pieces' joining tolerance): a joint inside a run is none.
- **Found again** whenever the curve is read: the end that lies where the picked one was; else, when all runs moved by one shift, the run at the picked one's place in them; else, with as many open runs as before, the nearest run, when each run has another one as its nearest and no two are as near. The direction and the curvature come from that end.
- **Lost**, and said, when none of these tells it, or when the first two tell different runs: `the part of the curve that the blend's first end is on can no longer be found: pick the end again` (`… second end …`), `the part of the curve that the curve's start meets can no longer be found: pick it again` (`… end …`). A run that vanishes while another appears elsewhere cannot be told from one that moved there.
- Reorient Design turns `ends` with the curve feature's component; a Curve on Face at another component's curve moves them by the curve's `datum_links`.
