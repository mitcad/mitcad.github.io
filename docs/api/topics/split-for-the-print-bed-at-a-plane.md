# Split for the print bed at a plane

`split_for_bed` with `plane` (a plane reference) cuts the body once at that plane, also when it fits the bed, and puts a connector of `connector` at each of `points` (point references, projected onto the plane); `flip` turns the connectors' direction, the plane's normal, round. A point without material around its connector is left out with a warning that marks it (a `point` place), never moved. Fields, defaults and messages: split-for-bed.md, By Plane.

```json
{"type": "split_for_bed", "body": "F2.b0", "plane": "F4", "points": [{"sketch": "F5", "point": "p1"}], "connector": "pins"}
```
