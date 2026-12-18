# Exploded views

An **explode view** shows an assembly taken apart: an ordered list of steps of an assembly component (the root, or a component with occurrences), each moving a set of its occurrences (and of its own bodies) by a distance along a direction and/or turning them by an angle about an axis. It is a view state: it never changes the design's placements, joints or timeline, its commands are undo steps that recompute nothing, and it is saved with the design. The explode is worked out from the design's placements whenever it is asked for, so it follows edits of the design.

## Explode view steps

A step, in commands, in the `explode_views` query and in the design file:

| Field | Meaning |
|---|---|
| `name` | its own name; left out, `Step <n>` |
| `occurrences` | the occurrences it moves, paths from the view's component (in commands by uids `O1/O4` or names `Arm:1/Pin:1`); what they place moves with them |
| `bodies` | bodies of the view's component itself it moves (in commands by uid or name) |
| `distance`, `direction` | how far it moves them, along what: a number (mm) or an expression (`40 mm`, `gap * 2`) read with the design's parameters |
| `angle`, `axis` | how far it turns them, about what: a number (degrees) or an expression (`90 deg`) |
| `trails` | trail lines (default on): from each moved part's reference point where the step found it to where it leaves it |
| `point` | the trails' reference point in the component's coordinates where the design has it assembled; left out, each part's bounding box centre |
| `seconds` | its time in the animation (default 1; more than 0) |

- **A direction or an axis** is `[x, y, z]` or an axis name (`"x"`, `"-y"`, `"z"`) of the view's component, or an object: `{"vector": [x, y, z]}`, or `{"occurrence": <path from the view's component>, "geometry": <reference>}` (an edge, an axis, a face, a plane, an origin axis of the component or of an occurrence's component, as a joint origin's geometry), each with `"flip": true` for the other way.
- **`toward`:** in commands a geometry direction or axis may also give `"toward": [x, y, z]` (the Explode Step panel's arrow, in the component's coordinates): `flip` is set so that the geometry's direction points along it (`toward` itself is not kept; with a vector it is refused).
- **Geometry follows the design:** it is resolved again whenever the explode is worked out, so the step follows edits of the design (an edited edge, a face turned with its occurrence); a vector stays as it is. The geometry's frame gives it as a joint origin's does: a planar face's outward normal, a round face's or a circular edge's axis, a straight edge, an axis, a plane's normal; an axis turns about the line through the frame's origin. An axis given as a vector alone turns about the centre of the parts the step moves, where the earlier steps left them.
- **Move and turn:** a step moves along its direction, turns about its axis, or both (the turn first, then the move); one with neither is refused.
- **Steps add up.** Each step is applied after the earlier ones: a part moved in two steps ends at the sum of both, an occurrence moved with its parent moves with it, and a turn is about the axis where the design has it assembled (a vector's centre where the earlier steps left the parts).

## Explode view commands and queries

```json
{"cmd": "add_explode_view", "name": "Apart",
 "steps": [{"occurrences": ["Lid:1"], "distance": 40, "direction": "z"},
           {"occurrences": ["Lid:1"], "angle": 90, "axis": "x"}]}
{"cmd": "edit_explode_view", "name": "Apart", "step": 0, "set": {"distance": "60 mm"}}
{"cmd": "edit_explode_view", "name": "Apart", "move_step": 1, "to": 0}
{"cmd": "auto_explode", "factor": 1.5}
```

| Command | Fields | Result |
|---|---|---|
| `add_explode_view` | `name` (the next free `Explode<n>` when left out), `component` (uid or name; the root when left out), `steps` (default none) | `name`; undo step `Add Explode1`; refused: a name another view has, a component that places no components, a path not from the component, a value that is not a length or an angle |
| `edit_explode_view` | `name` (required), and any of: `new_name`; `steps` (all, replacing them); `add_step` (a step) with `at` (an index from 0; the end when left out); `step` (an index) with `set` (what of it changes, the rest kept; `"move": false` and `"turn": false` take its move or turn away); `remove_step`; `move_step` with `to`; `trails` (every step's on or off) | `name`; one undo step `Edit Explode1` (`Rename Explode1` for a rename alone); nothing changed, no undo step. One change of the steps a command: two of `steps`, `step`, `add_step`, `remove_step` and `move_step` together are refused in words, as is an index the view has no step for |
| `remove_explode_view` | `name` | `{}`; the view alone, never the design; undo step `Delete Explode1` |
| `auto_explode` | `name` (the view whose steps it makes; a new one of this name, or `Explode<n>`, when there is none), `component` (a new view's; the root when left out), `occurrences` (paths from the component; its top-level ones when left out), `factor` (default 1; more than 0), `append` (default false: after the view's steps instead of in their place) | `name`, `steps` (the count); undo step `Auto Explode Explode1`; see [Auto Explode](../topics/exploded-views.md#auto-explode) |

| Query | Fields | Result |
|---|---|---|
| `explode_views` |  | every view in the order added: `name`, `component`, `component_name`, `seconds` (the animation's length), `steps`: each with `index`, `name` (shown), `own_name`, `occurrences` (`path`, `name`), `bodies` (`body`, `name`), `distance`, `direction`, `angle`, `axis` (as kept, a geometry's `occurrence_name` too, and `resolved`: the unit direction it gives at the query in the component's coordinates, `flip` applied, left out when it cannot be found), `trails`, `point`, `seconds` |
| `explode_view` | `name`, `time` (seconds into its animation; every step done when left out), `placements` (also where the bodies are in the design) | `name`, `component`, `seconds`, `time`; `steps`: each with `fraction` (how far it has gone at the time), `distance` (mm), `direction`, `angle` (radians) and `angle_degrees`, `axis` (`point`, `direction`), `translation`, and `offsets` (each part it moves with the step's motion as a 4 x 4 `transform`); `parts`: each part the steps move with its whole offset (`translation`, `transform`), in the component's coordinates; `trails` (`step`, the part, `from`, `to`); `warnings`; with `placements`: `placements` (`path` from the root, `transform` in the design) of the occurrences that move, `body_placements` (`path`, `body`, `transform`) of the component's own bodies that move, and `design_trails` (`[from, to]` in the design), at each placement of the component |

- **A step that cannot be worked out:** a step whose value or geometry cannot be read, or whose parts are all gone, moves nothing, and the `explode_view` query says why in its `warnings` (`Explode1, Step 2: its direction cannot be found (…)`).

## Auto Explode

Each chosen occurrence gets a step of its own, named after it, out from the centre of the bounding box of all the component places: along the axis of a slider or cylindrical joint of the component whose one side is in it (a slider's slide axis, a cylindrical joint's z), pointing away from that centre, where such a joint lets it slide (a grounded occurrence does not slide: the other side slides off it); else along the main axis (x, y or z of the component) of the line from that centre to its own box's centre. Each moves by `factor` times its own size (its box's diagonal). The outermost parts come first, the inner ones last (by the distance of their centres from the whole's). A part at the centre with no joint to slide on stays; the steps can all be edited afterwards.

## Explode animation

The steps play in order, each in its own `seconds`: at a time `t` the steps before it are done, the step under way has gone its part of the way (its move and turn scaled), the later ones not begun. `t` 0 is the design assembled, the sum of the steps' seconds the view exploded.

## Explode views and edits of the design

- **Deleted occurrences.** An occurrence (or a component) deleted leaves the views' steps in the undo step that deletes it, and the command's result says so in words among its `warnings`: `Lid:1 was removed: the explode view Explode1 no longer moves it`; a view of a deleted component goes with it (`the explode view Explode1 was removed with its component`). Undo puts them back.
- **Occurrences moved to another parent.** Reparent Occurrence takes the views along in its undo step: a step's occurrence path (and a direction's or axis' geometry path) that leads through the moved occurrence leads through it at its new place while the view's component still holds it (`Frame:1/Pin:1` becomes `Pin:1` in a view of the design when it moves to the root). One that leaves the view's component is dropped from its steps, in words among the command's `warnings`: `Bolt:1 is no longer in Frame: the explode view Inner no longer moves it`. The reparent's plan lists the views that follow it among what follows.
- **Features moved into a component.** Move Features into a Component (and Move History into Component) turn a step of the source component's view that moved every body that went into the new component into a step that moves the new occurrence, and read a direction's geometry of the moved features through it. With an explicit `destination` such a step moves the bodies at the destination: with its occurrence (and what else it places), or as the view component's own bodies when the view is of the destination.

## Exploded views in drawings, export and Measure

- **Drawings.** A base view of a drawing (`add_drawing_view`, `edit_drawing_view`: `explode`, a view's name; `""` assembled again) shows its subject at the explode's places, every step done: each body moved by its occurrence's offset, and the trail lines as thin phantom lines (ISO 128 type 05, narrow) cut by a detail's circle and breaks as the edges are. Its projected, section and detail views show their base view's explode (giving one of them `explode` is refused). The explode view must be of the drawing's component. Balloons and the parts list work on it as on an assembled view. The `drawing` query gives each view's `explode` (its base view's). An explode view that is gone draws the view assembled, with a warning.
- **Animated USDZ.** `export`'s `animation` takes `explode` (a view of the design or of any assembly component) instead of `study`: the steps played from `from` seconds (default 0, assembled) to `to` (default the view's end, exploded) at `frames` frames (default `fps` per second, both ends included), the occurrences' placements in their parents per frame as a study's (a view of a component placed several times moves each of its placements: the offsets are in the component's coordinates, so each occurrence below it has one placement in its parent), and the meshes of the view component's own bodies it moves (the root's, or a sub-component's at each of its placements) by their motions in the component. `moved` names the occurrences (paths by name) and then the bodies. A view that moves nothing written over the frames is refused (`the explode view Still moves none of the occurrences or bodies written over the frames asked for`).
- **Measure.** The `measure` query takes `"explode": {"name": <view>, "time": <seconds>}` (no `time`: every step done): each pick is measured where the view shows it, a body by its occurrence's explode motion (or its own, a body of the view's component), a datum with its occurrence; distances, angles, axes, planes and points are in the design's coordinates as shown. What the view does not move is measured where the design has it. A view that is not there is refused (`there is no explode view Gone`). The application's Measure and selection card send the view shown (app/COMMANDS.md "Exploded views").

## Exploded views in the design file and the application

- **The design file** keeps the views in `explode_views` (`name`, `component` unless the root, `steps` as above, with uids), left out when there are none. A view of a component the file does not have, or a step of an occurrence not where its path says, is refused.
- **In the application:** Explode (the Assemble group) and the Browser's Exploded Views folder (app/COMMANDS.md "Exploded views").
