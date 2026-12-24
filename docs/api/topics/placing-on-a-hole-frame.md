# Placing on a hole frame

A component with a `shaft` mount frame (a pin's axis) goes on a `hole` mount frame of another component, and one with a `hole` frame (a hub, a nut) on a `shaft` frame, as on a hole's rim or a shaft's round face: the axes meet, the placed frame's origin is on the other's and its z the opposite way, so a pin starts at the hole's face and points into it. `offset` leaves a gap along the axis, `flip` turns the placed component over at the same face, `rotate` turns it about the axis.

```json
{"cmd": "insert_component", "library": {"id": "test-pins", "url": "...", "rev": "v1.0.0", "component": "round-pin", "config": "6x40"},
 "mount": {"frame": "outside", "at": {"occurrence": "Clevis:1", "frame": "pin"}, "size": "by_diameter"}}
```

`at` names the hole's frame in one of these ways, for `insert_component` and `mount_preview` alike:

| `at` | The frame |
|---|---|
| `frame`: its name, without `geometry` | the mount frame of that name of the occurrence's component or of one placed in it (the `mount_frames` query lists them); a `face`, `grid` or `foot` frame can be named so too, for a frame that goes on it |
| `geometry`: its joint origin (`"F9"`) | that frame; also the joint origin on a derived part's frame (`{"mount": "F7:mount(hole)"}`) |
| `geometry`: the hole's rim or round wall | the `hole` frame of the component at the end of the hole the pin goes in from (`toward`, the other end with `flip`), when one lies there within 0.01 mm with its z out of the hole; without one, the rim or the wall itself. A `shaft` frame only |

With neither or both of `geometry` and `frame` the placement is refused. So is a frame of the wrong kind (`Pin goes into a hole: the mount frame picked is no hole's`) and a name the component has not (`Clevis has no mount frame eye (its frames: pin and base)`).

The joint's side `b` is the frame's joint origin, so the placement follows the hole's component when it moves and the frame when the component changes size: a clevis made one size larger takes its pin to its new face.

**The size by the hole.** `size`: `"by_diameter"` chooses the size of a component placed by a `shaft` frame from the diameter of the hole: its mount frame's `diameter`, else that of the wall or the rim picked. The component's `shaft` frame gives the diameter of each size. The largest size that goes into the hole with at most 0.5 mm to spare is taken (the clearance `build_mount_shaft` allows without a warning), and only the option that sets the diameter changes: the length asked for in `config` or `parameters` stays. In a closed table that is a row, in an open one a listed value of the option. Refused in words, the document as it was:

| Message | When |
|---|---|
| `no size of Pin fits the hole, which is 7 mm in diameter` | no size has such a diameter |
| `Pin has a size for this hole, but not with the other options chosen: change them or choose the size` | the diameter is there, not in the length asked for (or a rule forbids it) |
| `more than one size of Pin fits this hole: choose the size` | several rows with the diameter and the other options asked for |
| `the hole's diameter is not known, so By Diameter cannot choose a size: click the hole's rim or choose the size` | the frame gives no `diameter` and no wall or rim was picked |
| `Pin does not give its diameter, so By Diameter cannot choose its size: choose the size` | the component's own frame has no `diameter` |
| `By Diameter sizes a component that goes into a hole, and Hub does not go into one by this mount frame` | the frame it is placed by is no `shaft` |

The size is chosen once, when the component is placed: a hole made larger later moves the pin with it but does not change the pin's size (`set_component_parameters` and `update_library_parts` do).

The answers of `insert_component` (in `mount`) and `mount_preview` have, when known, `target.frame` (the name of the frame it goes on), `target.diameter` (the hole's or the shaft's, mm) and `size`: `by` (`diameter`), `hole` and `diameter` (mm), `config` (the row, or null) and `options` (the options that set the diameter with their values as texts, `{"Size": "8"}`). The preview's frames and shape are those of the size chosen.

**Mount Component** ([a shaft into a hole](../topics/mount-component-a-shaft-into-a-hole.md)) takes a `hole` frame too: `hole` with `geometry` its joint origin, or with `frame` its name instead of `geometry`. The mount's record keeps the joint origin. A component held by its `shaft` frame (no `shaft` given) whose hole's rim or wall is picked goes on the hole's own frame when one lies at its mouth. The frame's `diameter` is the hole's for the warnings; without one there is none, and a frame tells no depth, so nothing is said of a blind hole.
