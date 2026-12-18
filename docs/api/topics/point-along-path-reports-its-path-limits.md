# Point Along Path reports its path limits

GitHub mitcad/. The preview of a `construction_point` of type `along_path` (`add_feature` and `edit_feature`) reports `path_limits` as Plane Along Path's does (sections "Plane Along Path's path limits in its preview" and "Plane Along Path's Distance handle"), for the panel's Distance arrow along the path and its markers at the path's ends:

```json
"datum": {"type": "point", "point": [25, 0, 0]},
"path_limits": {"start": [0, 0, 0], "end": [60, 40, 0], "length": 100, "closed": false,
                "at": 25, "tangent": [1, 0, 0]}
```

- `at`: how far along the path the point stands, in mm from its start (the `distance` times `length`, or with `physical` the `distance`).
- `tangent`: the path's unit tangent at the point, the way the distance grows, in the datum's coordinates.

The path resolved as the point resolves it (its chain's order, its stored direction, the occurrences it is linked from). A path whose limits cannot be told still gives its point, without `path_limits`. Other construction points and coordinate systems report none. Nothing in the saved definition changes.

The panel: app/COMMANDS.md.
