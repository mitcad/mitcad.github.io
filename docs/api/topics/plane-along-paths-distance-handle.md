# Plane Along Path's Distance handle

GitHub mitcad/. The `path_limits` of a `construction_plane` of type `along_path` in its preview (`add_feature` and `edit_feature`, the section "Plane Along Path's path limits in its preview") also say where the previewed plane stands on its path, for the panel's Distance handle that drags the plane along the path:

```json
"path_limits": {"start": [0, 0, 0], "end": [60, 40, 0], "length": 100, "closed": false,
                "at": 25, "tangent": [1, 0, 0]}
```

- `at`: how far along the path the plane stands, in mm from its start: the `distance` times `length`, or with `physical` the `distance` itself. The value the preview was made with, so that the handle starts from the place the preview shows (not from a value typed since).
- `tangent`: the path's unit tangent there, the way the distance grows (the plane's normal before `flip`; with `flip` the `datum`'s normal points against it). In the datum's coordinates, as `datum.origin` is.

Both read 0 and `[0, 0, 0]` when absent (an older report). Nothing in the saved definition changes.
