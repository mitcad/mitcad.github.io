# Two-sided rectangular patterns

A `rectangular_pattern` takes an optional `layout`: `"grid"` (the default, left out when saved, as every pattern made before reads) or `"two_sided"`.

```json
{"type": "rectangular_pattern", "objects": {"type": "features", "features": ["F4"]},
 "direction1": {"axis": {"type": "origin", "axis": "y"}, "quantity": 3, "distance": 25},
 "direction2": {"axis": {"type": "origin", "axis": "y"}, "quantity": 3, "distance": -30},
 "distance_type": "spacing", "compute": "optimized", "layout": "two_sided"}
```

- `grid`: the copies at every combination of the directions' steps (*Patterns*, `direction3`), as before. Two runs along one axis in opposite directions with different spacings then also give the copies at the sums of the steps (25 − 30 = −5 mm above), which overlap the original's neighbours.
- `two_sided`: two runs that start at the original and share it: `direction1`'s elements, then `direction2`'s, each with its own `quantity` (the original included) and `distance` (a spacing or an extent from the original to the run's last copy, by `distance_type`), and no copy at a combination of the two. The example's elements are at 0, 25 and 50 mm along Y and at 30 and 60 mm against it. Elements are numbered 0 the original, 1 … q1 − 1 along `direction1`, then q1 … q1 + q2 − 2 along `direction2`; `suppressed_elements`, `skipped_copies`, the scales and the preview's `elements` and `element_points` count them so. With `cell_names`, `direction1`'s copies keep their `inst<k>` names (k is their step) and `direction2`'s are named by their cells, `copy0.<j>`, so that they keep their names when `direction1`'s quantity changes. Each direction's `quantity` and `distance` are its own parameters (`direction1.quantity`, `direction2.distance`, …), edited one without the other.
- A two-sided pattern needs `direction2` (`a two-sided pattern needs a second direction`), has no `direction3` (`a two-sided pattern has no third direction`), and neither direction is `symmetric` (`the directions of a two-sided pattern cannot be symmetric`); `add_feature` and `edit_feature` refuse those.

The Rectangular Pattern panel's Layout sets it (app/COMMANDS.md "Rectangular Pattern's Layout").
