# Arc sweep dimensions

A dimension of type `arc_angle` (`arc`: an arc) holds the arc's sweep: the angle from its start to its end as the arc runs, counter-clockwise, in radians (a person's value in degrees, `"270 deg"`). Unlike an `angle` between two lines, which measures 0 to 180 degrees, it takes any value more than 0 and less than 360 degrees; 0, 360 degrees and more, and negative values are refused (`… must be more than 0 and less than 360 degrees, got 360°`). It takes one degree of freedom away (an arc with a fixed centre and start and its sweep is fully constrained), measures the sweep in the sketch query's `dimensions`, and a changed value moves the arc's end round its circle, across 180 degrees in either direction (the solver's `ArcSweep`: the turn from the start's direction to the end's minus the value, wrapped, as an angle between lines; a large change goes in steps of at most 22.5 degrees). Scaling the sketch keeps it, as it keeps angles. Trimming, extending or splitting the arc removes it, as an arc length.

```json
{"cmd": "sketch.add_dimension", "sketch": "F1",
 "dimension": {"type": "arc_angle", "arc": "c1"}, "value": "270 deg"}
```

Center Point Arc (`sketch.arc_center` in the app) keeps a typed Angle as this dimension, below 180 degrees and at 180 degrees and more, in the arc's one undo step. Sketches drawn before keep their angle dimensions between construction lines from the arc's centre, which still measure up to 180 degrees.
