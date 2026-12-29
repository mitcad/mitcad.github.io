# Assembly poses and positions

Two ways to see an assembly in another state without a Move in the timeline: an [Assembly Pose](../topics/assembly-poses-and-positions.md#assembly-pose) poses components for the session, apart from the design; a saved [Position](../topics/assembly-poses-and-positions.md#positions-of-an-assembly) is a named state of the joints and parameters that projections can see their sources in.

## Assembly Pose

Components are posed for the session, apart from the design: to see and pick what one hides, or to stage it before a Joint or Constraint, without a Move in the timeline.

```json
{"cmd": "pose_occurrence", "occurrence": "Arm:1", "by": {"translation": [0, 40, 0]}}
{"cmd": "set_assembly_pose", "occurrence": "Arm:1", "on": true}
{"cmd": "reset_assembly_pose", "occurrence": "Arm:1"}
{"cmd": "pose_by_move", "def": {"type": "move_occurrence", "occurrences": ["O1"], "transform": {"type": "translate_xyz", "x": 0, "y": 40, "z": 0}}}
```

| Command | Fields | Result |
|---|---|---|
| `set_assembly_pose` | `occurrence` (a path from the root, `O1/O3` or `Hinge:1/Arm:1`, or a uid or name), `on` (both required) | `occurrence` (its path of names), `assembly_pose` (`on`, `posed`, `joined`); the occurrence's Assembly Pose turned on or off: off, a posed occurrence shows where it is built (its pose kept for the next on), and a joined one where it was before the first joint, constraint set or rigid group placed it; on, its pose or where the joints place it |
| `pose_occurrence` | `occurrence` (as above), `by` (a transform in the design's coordinates, rows or `{translation, rotation}` as `create_component`'s, an angle with its unit too; a rotation and a translation only) (both required) | `occurrence`, `assembly_pose`; an unjoined occurrence moved by `by` from where it is shown: its pose, its Assembly Pose on |
| `reset_assembly_pose` | `occurrence` | `occurrence`, `assembly_pose`, `reset` (false when it had no pose); the pose taken away, the occurrence shown where it is built, its Assembly Pose still on |
| `pose_by_move` | `def` (a `move_occurrence` definition: `occurrences` and `transform`; required), `component` (the component the Move would be in, uid or name; the active one when left out) | `posed` (uids), `names`; Pose Component: the occurrences the definition moves, each posed where its preview puts them (as `pose_occurrence` poses it), without adding the Move; an occurrence the definition does not move is not posed. Its preview (`preview` with this command) is the Move's `add_feature` preview |

- **An occurrence's Assembly Pose** is on or off for the session. An occurrence that no joint, constraint row or rigid group holds (unjoined) has it off by default and shows where it is built: its own placement, moved by the timeline's features. One they hold (joined) has it on by default and shows where they place it. A Joint or Constraint added to an occurrence turns its Assembly Pose on (one more joint, row or group holds it). The `components` query's tree gives each occurrence whose state is not an unjoined one's default `assembly_pose`: `{"on", "posed", "joined"}`.
- **The pose is where a recompute starts the occurrence**, in place of its own placement: a Move of it in the timeline moves it on from there. A pose of an occurrence of a component used more than once is taken from its outermost path.
- **Refusals.** `pose_occurrence` and `pose_by_move` refuse a joined occurrence (`a component that joints or constraints hold is not posed: drag it to move it along them`), a grounded one (`a grounded component is not posed: unground it to pose it`), one of a linked design, and a `by` that is not a rotation and a translation (`a pose is a rotation and a translation`). Every command of this section refuses an occurrence a pattern places (`a component that a pattern places moves only with its pattern`). `pose_by_move` refuses a definition that is not a `move_occurrence` (`Pose Component moves components: pick a component, not a body`).
- **Not the design:** a pose is no undo step and no timeline feature, no file keeps it, and the design stays saved (`modified` false). `undo` and `redo` keep the poses as they are, but for what their own step did to them: a component whose deletion is undone comes back where it was posed, and an undone `drag_occurrence` gives back the pose it took. The poses drags gave have a history of their own ([The history of drag poses](../topics/the-history-of-drag-poses.md)). The occurrence's own placement (`transform`, what the file keeps) stays. Each command recomputes the design from the start with the poses and gives it a new revision; a cancelled recompute puts the poses back.
- **Joints and constraints take precedence:** a pose is only where a recompute starts an occurrence. A joint or constraint placed on it moves it as always, its free motions staying where the pose put them (the solver's start); its limits hold. A drag of a joined occurrence (`drag_occurrence`) keeps where it leaves it as its own placement and takes its pose away.

### A pose changes no shape

An Assembly Pose moves where a component is shown and keeps its as-built shape: a cut made in another component (Extrude, Revolve or Hole, with its `cut_scope`) lands on a posed component where it lands as built, and the pose moves the cut part rigidly, the hole with it. Reset Pose gives the same shapes; so does a design without poses.

- **Which placements a feature reads:** a feature that places occurrences (`move_occurrence`, `capture_position`, and the joints' family: joints, as-built joints, Pocket Insert, rigid groups, constraint sets, motion links) reads the poses, so that joints and constraints start from them. Every other feature reads each posed occurrence where it is built: cuts through it, linked geometry (sketch projections, tools, references, datums of other components), Envelope, Pattern of components and Pattern at Points, Flex, Bound Length, Join Elsewhere, mortise and tenon placements.
- **Where a posed occurrence is built** while the timeline goes on: its own placement, moved by the same Moves of it as its pose. Once a feature puts it somewhere (a captured position, a pattern, a joint, a constraint), it is built where that puts it.
- **A cut made or edited while its target is posed** is computed against the as-built placement; its preview shows the result on the posed part, where it will be. The kept frame of a machined occurrence is taken where it is built as well.
- **Export and print** write the bodies' as-built shapes, each placed where the design shows it (`export_bodies`), a posed one at its pose.
- **Cached cuts stay valid:** a pose change recomputes from the start, and the cuts' cached results stay valid (they read the as-built placements).

## Positions of an assembly

A **Position** is a named, saved state of an assembly: the values of its joints' free motions and of chosen parameters. A sketch of one component can project another component's edges, faces and vertices as a Position has them, so that features of a chassis are placed by a carriage at several points of its travel, or by a five-axis mechanism in several states, from one assembly definition: no copy of a component is made. The design itself stays as it is; each projection stays where its own Position puts its source.

```json
{"cmd": "drive_joint", "joint": "Slide", "values": {"tz": 40}}
{"cmd": "capture_assembly_position", "name": "Low"}
{"cmd": "drive_joint", "joint": "Slide", "values": {"tz": 120}}
{"cmd": "capture_assembly_position", "name": "High"}
{"cmd": "sketch.project", "sketch": "F9", "source": "F4:side(c1)", "body": "F4.b0",
 "occurrence": "O2", "position": "Low"}
{"cmd": "sketch.project", "sketch": "F9", "source": "F4:side(c1)", "body": "F4.b0",
 "occurrence": "O2", "position": "High"}
{"cmd": "set_projection_position", "sketch": "F9", "projection": 0, "position": "High"}
```

| Command | Fields | Result |
|---|---|---|
| `capture_assembly_position` | `name` (`Position1`, `Position2`, … when left out; a name another Position has is refused), `parameters` (the parameters it keeps, by name; the configuration's options when left out; `[]` for none) | the Position (below); Capture Position (the Assemble group): a new Position of the joints' values and the parameters; one undo step `Capture Low` that recomputes nothing |
| `recapture_assembly_position` | `position` (required), `parameters` (those it kept when left out) | the Position; captured again where the design stands, its id and name kept, so the projections made in it follow; one undo step `Capture Low Again` |
| `rename_assembly_position` | `position`, `new_name` (both required; not empty, not another Position's) | the Position; the projections keep it (they name its id); one undo step `Rename Low` |
| `delete_assembly_position` | `position` | `deleted` (its id), `users` (the sketches that still name it); their projections keep their last geometry and warn that the saved position is gone; one undo step `Delete Low` |
| `show_assembly_position` | `position` | the Position; Show Position: the design's joints driven to the Position's values (within their limits, the motions linked to them following, as Play Study keeps a step) and its parameters set; one undo step `Show Low`. Projections made in Positions do not move |
| `set_projection_position` | `sketch` (F<n>), `projection` (the index in the `sketch` query's `projections`, from 0) (both required), `position` (null or left out: the design as it is) | `sketch`, `projection`, `position`, `warnings`; the Position a linked projection of another component's body sees its source in, picked again; one undo step, the projected curves follow |

| Query | Fields | Result |
|---|---|---|
| `assembly_positions` |  | `{"positions": […]}`: every Position in its order, each as a command gives it |

- **The Position in an answer:** `id`, `name`, `joints` (each `joint` (uid), its `name`, `motion`, `value`; `occurrence` and `occurrence_name` for a [flexible occurrence's own value](../topics/assembly-poses-and-positions.md#positions-with-flexible-occurrences)), `parameters` (`name`, `value` or `text`) and `users` (the sketches that use it).
- **What a Position keeps:** the value of every free motion of the joints before the marker (mm, radians; `joint_value`), but a motion that a motion link couples to one it keeps already, and a motion driven by an expression of other parameters: that one follows its parameters (parameter-driven kinematics), and the Position keeps those it is told to. A parameter is kept as a number in mm or radians, a text as its text. A parameter renamed later (`rename_parameter`, a value slot's `name = expression`, Remove Name) keeps its value in every Position that sets it, under its new name, in the rename's undo step; the rename alone recomputes nothing. `parameters` naming no parameter of the design is refused (`there is no parameter …`). A design with nothing to keep is refused (`there is nothing to capture: the design has no joint that moves and no parameter was chosen`).
- **Naming a Position:** `position` names a Position by its name, else by its id; none is refused (`there is no saved position …`). Ids are never reused.
- **Show Position refusals:** refused in words when a joint or a parameter it sets is gone or refuses its value, or when a joint it sets is in a component that cannot be changed here (a linked design's).
- **File:** `assembly_positions` (`id`, `name`, `joints`: `{"joint", "motion", "value"}`, `parameters`: `{"name", "value"}` or `{"name", "text"}`), left out without Positions.

### Projections in a Position

- **Project in a Position:** `sketch.project` with `position` (Project, with the Position picked beside the source) projects an edge, a face or a vertex of another component's body, picked with `occurrence` (and `context`), or with `section` its section, seen where the Position places both occurrences and as it makes the body. Always linked; the projection's `link` keeps the Position's id (`{"source", "target", "position"}`), so another projection of the same edge in another Position is a curve of its own. Refused for another sketch's curves, construction planes, axes and points, intersection curves, geometry of the sketch's own component and together with `assembly_link`. Its Position is picked again with [`set_projection_position`](../topics/assembly-poses-and-positions.md#positions-of-an-assembly).
- **Evaluation.** Before a recompute goes through the timeline, each Position a feature before the marker uses is evaluated as the design's own definition with the Position's parameters set and its joints driven to its values, through the whole timeline, with the features that use Positions left out (none sees itself), in the document's cache: what the Position does not change comes from the cache. A projection in a Position reads the placements of both occurrences (inside flexible ones too) and the source component's bodies at the end of that evaluation, recorded as reads in the Position, so it is evaluated again when the Position gives something else. A Position that gives the same keeps the projection's cached result.
- **Editing the source.** A dimension of the source that the Position does not keep (the carriage's hole diameter) changes in every Position: each projection follows. A parameter the Position keeps takes the Position's value there.
- **Editing what follows a kept parameter.** An expression, a limit or a table cell that changes a value in the Position evaluates the projections there again in the edit's undo step, also when the design's own values stay: with `Slide` 10 mm in the design and 15 mm in the Position, `Offset = Slide * 2` changed to `Offset = Slide + 10 mm` keeps the design's 20 mm and moves the projection from 30 to 25 mm. An edit that changes nothing the Position uses recomputes nothing.
- **Problems** keep the projection's geometry as the sketch's definition keeps it, as for any linked projection that cannot follow. Deleting a Position, capturing it again and `set_projection_position` first have the sketches that use it keep their projections where they are shown (in the same undo step), so a deleted Position's projections stay where they were. The warning says in words: the Position is gone (`the saved position it uses is no longer in the design`), a joint it sets is gone or does not hold at its value (`a joint cannot hold at the value the saved position gives it`), a parameter it sets is gone or refuses its value, the occurrence the source is in is gone (`the occurrence it is projected from, or the one of this sketch, is no longer in the design`), the body or the edge is gone (as for any linked projection). The agents' detail names the Position, joint or parameter.
- **What Positions leave alone:** a projection without a Position, the configuration chosen, joint drags, Drive Joint and motion study playback do not depend on Positions; a design without Positions evaluates nothing more than its timeline.

### Positions with flexible occurrences

A Position also keeps the values the joints have inside flexible occurrences, for each occurrence alone: a subassembly placed several times as flexible occurrences, its joints at other values in each, is kept as it is in every one.

- **Captured:** `capture_assembly_position` and `recapture_assembly_position` take, beside the joints' own values, per flexible occurrence each free motion of the joints that move inside it (its component's, and those of flexible occurrences nested in it) at its value there, as the `joints` query's `flexible` lists them; but a motion that a motion link couples to a joint outside the occurrence (the design's own joint, or one of another flexible occurrence kept already), a motion coupled inside the occurrence to one kept already, and a motion driven by an expression of other parameters that the occurrence keeps no value of its own for: those follow.
- **Kept as:** a `joints` entry with `occurrence` (the flexible occurrence's uid) and, in the answers and the `assembly_positions` query, `occurrence_name` (`Hinge:1`). In the file: `{"joint", "motion", "value", "occurrence"}`; an entry without `occurrence` is a joint's own value.
- **Applied:** when the Position is evaluated (a projection in it) or shown (`show_assembly_position`), each such value becomes the occurrence's own value of the motion, as `drive_joint` with `occurrence` keeps it (held within the joint's limits; a free start a drag kept gives way), after the design's own joints are driven. The component's design and its other occurrences do not change.
- **An occurrence that is gone or not flexible:** Show Position is refused and the projections in the Position keep their geometry, both saying `a flexible component the saved position moves joints in is no longer in the design or no longer flexible: capture the position again` (the detail names the Position and the occurrence).
