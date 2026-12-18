# Where a path pattern's run starts and bends

The `preview` of a Path Pattern (`path_pattern`) reports `path_run`: where its copies run along the path. The original keeps its place; each copy is the original moved, and with `along_path` turned, as the path's point at Start Point moves along the path to the element's place. A run that ends before the path's first bend therefore moves its copies in a straight row, as far beside the path as the original is; the panel marks the run so that this shows (app/COMMANDS.md *Pattern on Path's run in the preview*).

- **`start`**: the path's point at Start Point (`start_point`'s nearest point, else `start` times the path's length); `start_length` the same as a length along the path from its start (mm). A path of edges starts at the start of its first listed edge and runs that edge's way; with `tangent_chain` the edges it brings follow.
- **`direction`**: the unit tangent there the way the copies go (against the path with `flip` or a negative distance).
- **`points`**: the path's point of each element, by number as `elements` (element 0 at `start`): element *i*'s transform takes `start` there. **`end`**: the point of the element farthest the run's way (`start` with one element); **`back`**: a symmetric run's other end, left out when no element goes back.
- **`length`** and **`closed`**: the path's length (mm) and whether it closes on itself (the run then goes round it again).
- **`bend`**: `{"distance": mm, "point": [x, y, z]}`, where the path, going the run's way from `start`, has first turned by more than a tenth of a degree (within one round of a closed path, up to the end of an open one); left out when it goes on straight.
- Reported also when the pattern's copies failed, and kept with the result in the result store.

**Copies turned half round.** With `along_path` along an Intersection Curve, a 3D sketch's curves or a body's edges, a copy turns by the shortest rotation between the path's tangent at Start Point and at its place. Where the two are opposite (within a micro-radian: the copies coming back along the other straight run of a rounded outline) the rotation is the half turn about the axis the path turns about between them (the normal of an outline lying in a plane).

```json
{"path_run": {"start": [10, 0, 20], "direction": [-1, 0, 0], "start_length": 10,
  "length": 142.832, "closed": true, "points": [[10, 0, 20], [6, 0, 20], "…"],
  "end": [36.832, 0, 20], "bend": {"distance": 10.017, "point": [-0.017, 0, 20]}}}
```

The design's 20 mm fillet is half the block's height, a full round built at its exact size (before, 0.1 % smaller), so the outline the copies follow lies 25 mm from the middle and the path is 300 + 50 pi = 457.080 mm long.
