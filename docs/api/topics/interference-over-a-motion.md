# Interference over a motion

The `interference` query with a `motion` checks bodies against each other while a joint goes over its range, or a motion study over its steps. It moves nothing in the design.

| With a motion | Fields | Result |
|---|---|---|
| `interference` | `motion`: `{"study": name}`, or `{"joint": uid or name, "motion": "rx" \| "ry" \| "rz" \| "tx" \| "ty" \| "tz" (default: its first free one), "occurrence": a flexible occurrence's path, "from", "to"}` (mm or radians, or expressions; default: the joint's limits); `clearance` (mm, default 0: collisions only); `steps` (1 to 10 000, at least 48 are used: how many equal steps the search begins with; it does not change what is found); `time_limit` (s, default none); and `bodies`, `name`, `threads` and `min_volume` as [without a motion](../topics/interference.md) | `bodies` (count), `motion`, `clearance`, `clear`, `pairs`, `overlapping`, `accepted`, `touching`, `unchecked`, `least`, `checked`, `of`, `positions`, `stopped`, `check` (below) |

One position of such a motion, for a preview:

| Query | Fields | Result |
|---|---|---|
| `motion_pose` | `motion` as above, `at` (the joint's value in mm or radians, or the study's step) | `at`, `placements`: `path` (an occurrence, by ids) and `transform` (4×4, row by row) of each occurrence that the motion places elsewhere there than the design does |

```json
{"query": "interference", "motion": {"joint": "Hinge"}}
{"query": "interference", "motion": {"joint": "Rail", "from": 0, "to": "120 mm"}, "clearance": 0.5}
{"query": "interference", "motion": {"study": "Study1"}, "bodies": ["Arm", "Post"]}
```

- **The range.** A turn without limits goes a whole turn from where it is, or from the `start` (radians) in the motion of a kept check; `start` counts only where `from`, `to` and the limits are missing. A slide without limits needs `from` and `to`; with one of them missing the query is refused in words.
- **The motion** is a study's playback: motion links, constraints and flexible occurrences follow by the same code (`MotionPoser`). It goes through the contacts of contact sets, so that a collision behind one is found too.
- **The pairs.** Bodies as without a motion (none given: all). Two bodies that keep their places against each other over the whole motion are not a pair of it.

The answer:

| Field | Meaning |
|---|---|
| `motion` | `joint`, `joint_name`, `motion` and `occurrence`, `occurrence_name` where it moves in one; or `study`; and `from`, `to`, `unit` (`mm`, `rad` or `step`: the unit of every position below) |
| `clear` | true when no pair is in `pairs` or `overlapping`, everything was checked and the check ran to its end |
| `pairs` | the pairs that collide or come closer than `clearance`, worst first: collisions by their overlap, then clearances. Each has `a`, `b`, `names`, `occurrences`, `occurrence_names` as without a motion, `kind` (`collides` or `close`), `first` (the first position), `ranges` (`from`, `to` each), `at` (the worst position), and there `volume` (mm³) and `center`, or `distance` (mm) and `points` (the nearest two). A collision of a pair that overlapped from the start has `volume_at_start` too |
| `overlapping` | the pairs that overlap where the motion starts and whose overlap does not grow: `volume`, `at`, `center` |
| `accepted` | the pairs whose overlap the design [accepts](../topics/accepted-overlaps.md) wherever the motion brings it, with the fields they would have in `pairs` or `overlapping`, and `state` (`accepted`), `depth` (the greatest) and `accepted`; only when there are any |
| `touching` | how many pairs touch where the motion starts and do not run into each other |
| `unchecked` | what could not be decided: `from`, `to`, `message` and `reason`: `motion` (the assembly cannot be placed there) or `close` (the pair, with its fields, is so close there that a contact cannot be ruled out) |
| `least` | the least clearance of all with its pair, `distance`, `at` and `points`; only when no pair is listed |
| `checked`, `of`, `positions` | the pairs checked of all there are; the positions of the motion that were placed |
| `stopped` | left out unless the check was halted; then `reason` (`cancelled` or `time`), `checked`, `message`: what was found until then stays in the answer |
| `check` | the check as a definition for `add_analysis`, with the state it was run on |

- **Nothing is passed over silently.** Between two positions the clearance changes at most by the way the pair's points move against each other, for a turn and a slide at once too. A span whose clearances add up to that way has no contact in it; any other is halved until it is ruled out. A face that only slides along itself (a pin in its hole, a carriage on its rail) is ruled out by its surface. A span that stays undecided is in `unchecked`, and the answer is not `clear`. [`assembly_path`](../topics/assembly-paths.md) rules out, halves and refines with the same functions.
- **Contacts from the start** are no collisions as long as the overlap does not grow. Threads that mate are left out as [without a motion](../topics/interference-of-threaded-joints.md).
- **Exactness.** The first contact and the ends of a range are found to 0.0001 mm of movement. An overlap no thicker than 0.000 01 mm over the smaller body's faces is a touch.
- **Speed.** Pairs whose boxes stay apart over the whole motion are left out first; the others are measured beside each other on the processors. Two bodies that touch at the start and only slide on each other from there to the end (a pin that turns in its hole) are measured at the start alone. The query runs as a [model job](../topics/long-live-queries-as-model-jobs.md) with progress; its cancel answers with what was found so far.

`analysis_shape` with `"shape": "interference"` takes `motion` and `at` too and gives the overlap of the two bodies at that position.

**Kept in the document.** `add_analysis` takes `motion` (the joint by its uid), `clearance` and `checked` beside `bodies` and `threads` of a [kept check](../topics/interference.md#kept-interference-checks); the query's `check` is such a definition, ready to be kept (one kept without `checked` has no `changed`, below). The `interference` query by `name` runs it over its motion again. `checked` holds the state of the design it was run on, and the `analyses` query then has `changed`: whether the bodies, the components' places and whether they are grounded, the motion or what moves with it differ from that state. Moving the checked joint itself is no change, nor is saving the design and opening it again; a design opened and not recomputed yet says `false`. For a check in one flexible `occurrence` it is the joint in that occurrence that is no change; moving it in its own component, which moves the component's other occurrences, is one. A check whose joint or study is gone has its `error` in words. A check over a whole turn without limits is kept with where the turn began, `start` in its `motion` (the query's `check` has it, `add_analysis` and `edit_analysis` write it where it is missing), so it goes over the same range again wherever the joint is driven. Making an occurrence flexible or rigid is a change, and so is moving a free part or a free joint of a flexible occurrence that the check does not move itself. Moved by a drag, the checked joint is no change either, when the parts it moves are held to something grounded or to the design's own geometry.

```json
{"cmd": "add_analysis", "def": {"type": "interference", "motion": {"joint": "F9", "motion": "rz"}, "clearance": 0.5}}
```

In the application: command note.
