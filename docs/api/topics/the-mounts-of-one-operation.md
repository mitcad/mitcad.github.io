# The mounts of one operation

One Mount Component often mounts several components. `build_mounts` gives each of them the operation that made it, so that an application shows them as one (the timeline's one cell with its mounted components as a tree):

- `operation`: the component of the operation's first mount (the one mounted first, whichever component was made first), the same for every mount of it; null for a mount alone;
- `operation_kind`:
  - `repeat`: a Count set (`build_mount`'s and `build_mount_edit`'s `repeat`), edited as one set by any of its mounts;
  - `pattern`: a pattern's or a mirror's copies with the mount they copy (`build_mount_edit`'s `pattern`); each is edited alone;
  - `series`: what one panel mounted one after the other (`build_mount`'s and `build_mount_shaft`'s `series`), on profiles and as shafts in holes; each keeps its own settings. A Count set or a pattern joined to a series is in it whole, and is still edited as one set;
- `breaks_spacing`: true for a mount between the first and the last of a Count set, without which the others are no longer evenly spaced.

`build_mount` and `build_mount_shaft` with `"series": "Bracket"` mount the component and join the operation of the mounted component named, in one undo step. A `series` is kept with the design in the records (`{"series": "C5"}` in the first mount's `spacing`, with the component of the series' first mount); a design made before has none, so its Count sets and patterns are operations and its other mounts are alone.

`build_mount_take_out` `{"component": "Bracket"}` takes one mount out of its operation: it is a mount of its own from then on, its place, joint, points, holes and screws as they are, edited by `build_mount_edit` alone. Only records change. One undo step `Take Bracket out of 5 mounts`. The answer: `rest`, the components that stay, the first one first, and `rest_kind`, what joins them now. The others stay joined:

- without its first or its last mount a Count set is a Count set of one fewer, `repeat`'s count with it; where the first left, the next one is the set's first;
- without one from between a Count set is a `series` of mounts, each at its own place and with its own settings;
- a pattern stays a `pattern` and a series a `series`, led by the next one when the first left;
- one left alone is a single mount (`rest_kind` null).

Refused in words for a component that is not mounted (`Plate is not mounted by Mount Component: there is no mount to take out`) and for a mount alone (`Bracket is mounted on its own: there is no set to take it out of`). `build_mount_dissolve` and `build_mount_remove` with `"set": false`, and Replace Component, leave the others joined by the same rules.
