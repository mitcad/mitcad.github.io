# Perpendicular sweeps along paths that run straight at a point

Such a path is a Blend Curve with a Curvature end, or one that joins a line (it starts or ends straight; one Bézier span of degree 5, its first or last three poles in line), or a spline whose second derivative vanishes at a point. Its Frenet frame is not defined there, and the corrected Frenet frame the sweep followed jumped beside that point: the sweep failed with "the profile could not be swept along the path" at `end_scale` 1 while 0.99 built.

- At `end_scale` 1 the profile keeps its exact size and stays square to the path; its sides and caps are named as before. Other paths keep their frames: in one plane its normal as a constant binormal, a lone helix its axis, any other path in no plane the corrected Frenet frame; a whole closed path, a path with corners and the frames a sweep asks for (`frenet`, `auxiliary`, `constant_binormal`, `binormal`) are as they were. A surface sweep (`"surface": true`, with `curves`) follows the same frames along such a path.
- A sweep that cannot be built along such a path still fails in words as before.
