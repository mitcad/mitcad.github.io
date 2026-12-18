# Plane Along Path's path limits in its preview

```json
"path_limits": {"start": [0, 0, 0], "end": [60, 40, 0], "length": 100, "closed": false}
```

- `start`, `end`: the path's points at the fractions 0 and 1 (with `physical`, at the lengths 0 and `length`), through the same path evaluation as the plane: the chain's order, `reversed`, the occurrences the path is linked from; in the datum's coordinates, as `datum.origin` is.
- `length`: the path's length in mm, as its fractions measure it (`resolve_path_length`): the sum of a sketch chain's pieces, a 3D sketch's route or an Intersection Curve measured along it; for a path of body edges how far the fraction 2 lies past the fraction 1 along the end tangent, as the kernel's chain goes on straight past its end.
- `closed`: the two points one, within the join tolerance of where they lie (`join_tolerance_of`): a closed sketch chain, a circle, a closed route.
- `at` and `tangent`: where the previewed plane stands, for its Distance handle; see "Plane Along Path's Distance handle" at the end.

Left out for other construction planes and when the limits cannot be told (the plane is made all the same). Not kept in the result store (construction features are not storable). Nothing in the saved definition changes.
