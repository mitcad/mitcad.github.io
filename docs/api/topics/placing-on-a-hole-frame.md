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

**The size by the hole.** `size` chooses the size of the component from the hole it goes into. Left out, nothing is chosen. The two values choose the same size and differ where there is none:

| `size` | When no size fits |
|---|---|
| `"by_diameter"` | the placement is refused in words |
| `"by_hole"` | the size stays as `config` and `parameters` say, the placement goes on, and the answer's `size_problem` says why. A component whose size no hole can choose is placed as without `size` |

*What the hole asks for.* Its thread first: a tapped hole, a thread feature on its wall (cosmetic and modeled alike, also in a linked component), or a `hole` frame's `thread`. Else its diameter: the `hole` frame's `diameter`, else that of the wall. The hole is the bore, not a counterbore's or a countersink's rim, whichever of them is picked.

*Which size.*

| The component's frame | Its size |
|---|---|
| a **threaded pipe end**: a frame with a `thread`, or whose `diameter` is a pipe thread's of one of the design's thread features (`G`, `R`, `Rp`, `Rc`, `NPT`) | the size whose thread goes with the hole's, as joined threads are judged ([Gap: joints of threaded ends](../topics/gap-joints-of-threaded-ends.md)). For a hole without a thread, the size whose inside thread's bore or outside diameter the hole has, or anything between them; where two sizes' ranges meet, the one with the nearer bore. The same the other way: a socket, an elbow or a cap on the thread, else on the diameter, of a pipe's end |
| a **bore**: another `hole` frame with a `diameter` (a press or a push-fit end, a hub) | the smallest size that goes onto the round end with at most 0.5 mm to spare. A thread on the end does not count |
| a **pin** or an axle: another `shaft` frame with a `diameter` | the largest size that goes into the hole with at most 0.5 mm to spare (the clearance `build_mount_shaft` allows without a warning). A thread in the hole does not count |
| a **screw**: a `shaft` frame without a `diameter`, with an outside metric or inch thread on its axis | the size of the thread the screw goes to, diameter and pitch; without one, the largest size that goes through the hole, of one diameter the coarse pitch |

A size chosen at one end leaves the component's other ends as they are, also where one option names the sizes of both (`22 x 3/4`): the row with the same pipe is taken. The ends of a component whose sizes go together, a nipple's, change together. So do pipe ends (frames with a `port`) whose `size` names one nominal bore for all of them: an adapter `22 (DN 20)` x `DN 20 (3/4")` on a 1 in thread becomes `28 (DN 25)` x `DN 25 (1")`, when the table has that row with the other options (the material) as they are, and `options` then names the pipe's option too. With a frame in `size_kept` the other ends stay.

Wood screws, nails, rivet nuts, nuts and washers have no size a hole chooses.

A screw goes on past the part it is placed on, so its way is followed along the axis through the holes in line in every shown body: the first thread that the screw reaches through the wider holes before it is the screw's, and without one the narrowest hole on the way says how large the screw may be. The next hole counts as behind the last one while no solid material lies between them and the gap is no larger than the narrowest hole so far is wide. What a screw clamps lies closer than that: a gasket, or the play of a clip or a weld nut, is thinner than the screw, and a washer or a spacer is a hole in line itself. A thread that happens to lie on the same axis elsewhere in a machine is farther away, and does not choose the screw.

Only the option that sets the size changes: the length and the material asked for in `config` or `parameters` stay. In a closed table that is a row, in an open one a listed value of the option. The words, of the refusal and of `size_problem`:

| Message | When |
|---|---|
| `no size of Pin fits the hole, which is 7 mm in diameter` | no size has such a diameter |
| `no size of Screw fits the hole's thread M6x0.75` | no size has that thread, its pitch included |
| `no size of Elbow fits the round end, which is 30 mm in diameter`, `no size of Elbow fits the round end's thread G 2` | the same of a component that goes onto a round end (the two below say `round end` there too) |
| `Pin has a size for this hole, but not with the other options chosen: change them or choose the size` | the size is there, not in the length asked for (or a rule forbids it) |
| `more than one size of Pin fits this hole: choose the size` | several rows with the size and the other options asked for; of a screw the table's first is taken |
| `the hole's diameter is not known, so By Diameter cannot choose a size: click the hole's rim or choose the size` | the frame gives no `diameter` and no wall or rim was picked; as `size_problem`: `The hole's diameter is not known, so the size stays: click the hole's rim or choose the size.` |
| `Pin does not give its diameter, so By Diameter cannot choose its size: choose the size` | the component's own frame has no `diameter` and no thread; a refusal only |
| `By Diameter sizes a component that goes into a hole, and Hub does not go into one by this mount frame` | the frame it is placed by is no `shaft` and has no thread and no `diameter`; a refusal only |

The size is chosen once, when the component is placed: a hole made larger later moves the pin with it but does not change the pin's size (`set_component_parameters` and `update_library_parts` do).

The answers of `insert_component` (in `mount`) and `mount_preview` have, when known, `target.frame` (the name of the frame it goes on), `target.diameter` (the hole's or the shaft's, mm), and `size`, or `size_problem` where `by_hole` chose none. The preview's frames and shape are those of the size chosen.

| Field of `size` | Value |
|---|---|
| `by` | what chose it: `thread` or `diameter` |
| `hole` | the diameter of the hole that chose it, mm; null when a thread's wall is not known |
| `thread` | the hole's thread (`M8x1`, `G 1`), when that chose it |
| `diameter` | the component's own diameter in that size, a thread's outside one, mm |
| `config` | the row, or null |
| `options` | the options that set the size with their values as texts, `{"Size": "8"}` |
| `from` | which hole it was: `occurrence` (its path name; empty: the design's own body) and `name` (its body's or its mount frame's). A screw's may lie behind the hole picked |

`mount_preview` with `"sizes": true` also answers `sizes`, so that a panel knows whose size may follow the hole before one is picked: each frame whose size a hole can choose, with `by` (`thread`: by the hole's thread, else by its diameter; `diameter`: by the diameter alone) and `options`, the options that set it (empty where only the rows do):

```json
{"query": "mount_preview", "library": {"id": "mitcad-parts", "component": "iso4762", "config": "M5x20"}, "sizes": true}
→ {"name": "Hexagon socket head cap screw", "frames": [...], "problems": [], "sizes": {"seat": {"by": "thread", "options": ["Size"]}}}
```

**Mount Component** ([a shaft into a hole](../topics/mount-component-a-shaft-into-a-hole.md)) takes a `hole` frame too: `hole` with `geometry` its joint origin, or with `frame` its name instead of `geometry`. The mount's record keeps the joint origin. A component held by its `shaft` frame (no `shaft` given) whose hole's rim or wall is picked goes on the hole's own frame when one lies at its mouth. The frame's `diameter` is the hole's for the warnings; without one there is none, and a frame tells no depth, so nothing is said of a blind hole.

## What a placed part shows

`mount_preview` with `"looks": true` also answers `looks`: what each body of the part shows once it is inserted, for a picture of the part before it is in the design (Place Component draws it so). One entry per body, in the order of the bodies in the shape that `analysis_shape` `mount_preview` gives (the only body itself, else a compound of them):

```json
{"query": "mount_preview", "library": {"id": "test-looks", "url": "...", "rev": "v1.0.0", "component": "brick"},
 "parameters": {"Finish": "'brass'"}, "looks": true}
```

```json
{"looks": [{"appearance": {"id": "finish_brass", "display_color": [0.2, 0.6, 0.2]},
            "faces": [{"appearance": {"id": "mark_paint", "display_color": [0.6, 0.2, 0.8]}, "faces": [2]}]}]}
```

- `appearance`: the body's, as the `appearances` query lists one (without `bodies`, `faces` and `features`), in the row and the values asked for; null for the default look. It is the appearance `insert_component` gives the body.
- `faces`: the appearances of the faces painted in the part's design, each with the faces' places among the body's faces, from 0.
- `grain`: the body's own grain direction in the part's design, a unit vector in the part's coordinates (as `frames`); left out without one. The placement turns it.
- An appearance of the part's own design keeps the id it has there: another library's may have the same id for another look, and the insert then gives it a free one (`finish_brass_2`). Its embedded images are in `images`, by the map (`base_color`, `normal`, ...) as base64, as `appearance_image` cannot give them yet. A library appearance is listed as this design shows it, without `images`.

Without `looks` the answer has no `looks`. Nothing changes in the design.
