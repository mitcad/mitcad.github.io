# `build_piping`

Places a piping component of the libraries on this computer (pipe, elbow, tee, reducer, flange and so on), joined by one of its ends to the picked end of a placed one, a round end, a hole, a flat face or a plane; without `at` it goes to the origin. One undo step. The choices left out are the first possible, the size and the way of joining the picked end's.

A command of [Piping](../topics/piping.md). Run as `{"cmd": "build_piping", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `allowed_angle` | number or string | mm or rad |  | no | How much a pipe with `to` an end may stand aslant in each of its two joints when the end is a little aside (a number in radians or a text with its unit, at most 10 deg); left out: 1 deg, 0 for welds and flanges; 0: only on the axis: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `at` | object |  |  | no | What it is joined to: {"occurrence" (the path from the active component), "frame" (a pipe end's name) or "geometry" (a round face, a circular edge, a flat face, a plane), "point" (the click)} |
| `choice` | object |  |  | no | The choices, each narrowing those after it; one that is not possible goes to the nearest possible one, and one left out to the component's, the picked end's or the first |
| `depth` | number or string | mm or rad |  | no | The distance of the two ends by the way of joining: a thread's gap, the insertion depth, the root gap or the gasket's thickness; left out: the components' own: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `flange_set` | boolean |  | `false` | no | A flange with its matching flange, the gasket, the bolts and nuts, and washers where a library has them |
| `length` | number or string | mm or rad |  | no | A pipe's length; left out: its design's: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `modeled_threads` | boolean |  | `false` | no | The threads cut into the body; a component without threads to model has none (build_piping_choices' modeled_threads is then null) |
| `rotate` | number or string | mm or rad |  | no | The turn about the line (a number in radians or a text with its unit); 0 lies along an axis of the component; between two flanges it is kept to whole bolt holes: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `to` | object |  |  | no | Where a pipe ends instead of `length`: the end of a piping component facing it, on its axis or a little aside (`allowed_angle`), or a flat face, as `at`; the pipe follows it |
| `weld_seam` | boolean |  | `false` | no | Welded ends with a weld as thick as the wall |

## Example

```json
{
  "choice": {
    "joint": "press",
    "material": "Stainless steel",
    "shape": "pipe",
    "size": "22"
  },
  "cmd": "build_piping",
  "length": 500
}
```

```json
{
  "at": {
    "frame": "end_b",
    "occurrence": "O1"
  },
  "choice": {
    "shape": "elbow_90"
  },
  "cmd": "build_piping",
  "rotate": "90 deg"
}
```

```json
{
  "at": {
    "frame": "end_b",
    "occurrence": "O2"
  },
  "choice": {
    "shape": "pipe"
  },
  "cmd": "build_piping",
  "to": {
    "frame": "end_a",
    "occurrence": "O5"
  }
}
```

## Result

component, occurrence, joint, bound_length (a pipe with `to`), set (the matching flange, gasket, washers, bolts and nuts), welds, next {occurrence, frame} (the free end the line goes on from), warnings (what no library has, walls that differ, another component placed than the one given, which the other choices exclude). Refused in words when nothing fits. The build_piping_choices query gives what can be chosen and build_piping_ends the free ends. model_reference {"section": "Piping"}.

## Refusals and errors

- `build_piping` is refused, with the reason, when the `shape`, or a `joint` in `by_hand`, does not go to the end.
- A `component` that does not fit the picked end is not replaced: nothing is placed, and the refusal says why (the thread, the diameter, the size or the standard of the flange).
- When the choices given with it (those in `by_hand`, or all of them when the component is not) exclude it, or no library here has it, another one is placed and `warnings` tells it; one in `by_hand` that no library has is refused.
- An end further aside is refused with how far it is off the axis and which way.
- Anything else is refused in words and nothing is placed.
- Fields left out are the defaults, so give what `build_piping_part` answers with the change made: a changed shape or material leads to another component than the one given, but a given one that does not fit the end it is joined to is refused.
- Refused in words when nothing fits.

## In the reference

Pipe lines from library components joined end by end: pipes, elbows, tees, reducers, flanges and so on. What makes a component a piping component, the `piping` block of its library and the `port` of its mount frames, is in [Pipe ends](../topics/pipe-ends.md) and docs/libraries.md. A placed one is an ordinary library component with options, joined by one of its ends; every other command works on it.

```json
{"cmd": "build_piping", "choice": {"material": "Stainless steel", "joint": "press", "shape": "pipe", "size": "22"}, "length": 500}
{"cmd": "build_piping", "choice": {"material": "Stainless steel", "joint": "press", "shape": "elbow_90"},
 "at": {"occurrence": "O1", "frame": "end_b"}, "rotate": "90 deg"}
{"cmd": "build_piping", "choice": {"shape": "pipe"}, "at": {"occurrence": "O2", "frame": "end_b"},
 "to": {"occurrence": "O5", "frame": "end_a"}}
{"cmd": "build_piping", "choice": {"joint": "flanged", "shape": "flange"}, "at": {"occurrence": "O6", "frame": "end_b"},
 "flange_set": true, "weld_seam": true}
```

**Fields of `build_piping`** (each may be left out):

- `choice`: `material`, `joint` (`threaded`, `press`, `welded`, `flanged`, `soldered`, `compression`, `push_fit`, `glued`, `grooved`), `shape` (`pipe`, `elbow_90`, `elbow_45`, `tee`, `cross`, `reducer`, `coupling`, `nipple`, `union`, `cap`, `flange`; a threaded reducer with only outside threads is among the nipples too, one with only inside threads among the couplings), `other_end` (`inside`, `outside`), `size` (at the connected end, as the library writes it), `component` (`{"library", "component"}`), `supplier`, `standard`, `options` (the component's other options by name, as texts) and `connected_end` (the name of the end that is joined). They narrow the components in that order; one that is not possible goes to the nearest possible one (a `component` does not, see below), and one left out to the given component's, the picked end's or the first. At a picked end only what goes there is possible, and `joint` is the way the end is joined or one that the component goes on with (`press` at a threaded end: a component with a thread and a press end). `build_piping` is refused, with the reason, when the `shape`, or a `joint` in `by_hand`, does not go to the end. `by_hand` lists the choices that stay when the picked end asks for others: `material`, `joint`, `shape`, `other_end`, `size`, `component`, `connected_end`, `options`. A component welded to a picked butt-weld end takes that end's wall where the libraries have it: a `component` or an option given without being in `by_hand` gives way to it, and so does the default. At a picked end the options likewise give way to those with which ends joined in different ways have one nominal bore (DN), as the ends' `size` names it: on a 1 in thread, DN 25, the adapter for the pipe `28 (DN 25)`; the nearest one where there is none. A `component` that does not fit the picked end is not replaced: nothing is placed, and the refusal says why (the thread, the diameter, the size or the standard of the flange). In `by_hand` it also goes before the choices that are not: they become the component's own, a material, joint, shape or size that it does not have included. When the choices given with it (those in `by_hand`, or all of them when the component is not) exclude it, or no library here has it, another one is placed and `warnings` tells it; one in `by_hand` that no library has is refused. An option that the rows of a closed table leave open (`open`, such as a material) can have each of its listed values. A `connected_end` goes with its `component`: when the other choices lead to another component than the one given, its first end that fits is joined. A reducer's options are offered both ways round, and one of them in `by_hand` (`options`) that the `connected_end` given does not have joins it by the other end.
- `at`: what it is joined to, as `mount.at` of `insert_component`: a pipe end by its `frame`, a point (`point`) anywhere on a placed piping component (its free end nearest to the point), a round end or a hole of any body, a flat face or a plane. Without it the component goes to the origin of the active component.
- `rotate`: the turn about the line. 0 is where the end's x axis lies up (along X on an upright line), when the line runs along an axis of the component; between two flanges it goes to the nearest whole bolt hole, so that the holes meet.
- `depth`: the distance of the two ends, 0 or more, by the way of joining: a thread's gap (`gap` of the joint), the insertion depth (press, solder, compression, push-fit, glue, socket weld), the root gap (butt weld) or the gasket's thickness (flange). Without it the components' own.
- `length`: a pipe's length from end to end, within its `min` and `max`.
- `to` instead of `length`: another free end on the pipe's axis that faces it, or a flat face its axis meets. The pipe goes into that end by the end's own depth, its length comes from a [bound length](../topics/build-profile-assemblies.md#bound_length) and follows when the end or the face moves.
- `allowed_angle`: how much a pipe that runs `to` an end may stand aslant in each of its two joints, from 0 to `10 deg`; without it `1 deg`, and 0 where an end is welded or flanged. The far end may then lie a little aside: the pipe is laid straight between the two ends, neither of which moves, and the angle stays in its joints. The pipe's [joint](../topics/joints.md) has it as `aim` (`{"to": <origin>, "limit"}`): its z axis is turned towards that origin, about its own, and the pipe's length is the way between the two ends (`mode` `to_origin`). When an end moves later, both are worked out again, and past the allowed angle the joint keeps the pipe there with a warning. An end further aside is refused with how far it is off the axis and which way. With 0 the end must be on the axis.
- `flange_set`: a flange with the matching flange of its size and type, the gasket between and the bolts with their nuts in all holes, a washer under each nut where a library has one. On a picked flange only what is missing is added. A flange of several components (a loose flange: a collar and the ring that turns on it) gets the same; one with no free flange face gets nothing, and `warnings` tells it.
- `weld_seam`: butt welds and socket welds with a [weld](../topics/feature-definitions.md#weld) as thick as the wall: a square groove weld through the root gap, a fillet weld round a socket's rim, also where the bore has play round the pipe (a slip-on flange; the fillet's `root_gap` is the wall). It names the two bodies, so it follows them. The two components may be two copies of one. The groove has no root gap of its own: it is as wide as the ends are apart and follows them, up to 10 mm or three times the wall, whichever is more; a wider one gets that `root_gap`, which `build_piping_edit` keeps up. Ends without a root gap get no seam, and `warnings` tells it.
- `modeled_threads`: the component's threads cut into its body, as `insert_component` has it; without it they are thread data. Nothing for a component without threads to model, and for what `flange_set` adds.

What fits: threads as [Gap: joints of threaded ends](../topics/gap-joints-of-threaded-ends.md) tells; press, solder, compression, push-fit and glued ends by the outside diameter, a pipe or a fitting's plain end into a fitting; butt welds by the outside diameter, with a warning when the walls differ; flanges by size, pressure class, standard and bolt circle. Anything else is refused in words and nothing is placed.

The answer: `component`, `occurrence`, `name`, `joint`, `bound_length` (a pipe with `to`), `set` (a list of `{"role", "component", "occurrence", "name"}`, the roles `flange`, `gasket`, `washer`, `bolt`, `nut`), `welds`, `next` (`{"occurrence", "frame"}`, the free end a line goes on from: the one across from the joined end, a tee's run) and `warnings` (what of a flange set no library has, a seam that cannot be made, walls that differ, another component than the one given). One undo step.

**`build_piping_edit`** changes a placed one: `occurrence` with `choice`, `rotate`, `depth`, `length`, `to`, `allowed_angle` and `modeled_threads` (the last two left out: as the component has them) as above. What it is joined to stays, and so do the joints on its other ends, which go to the ends of the same names, else to those left. A pipe that runs to an end keeps running there until a `length` is given. Fields left out are the defaults, so give what `build_piping_part` answers with the change made: a changed shape or material leads to another component than the one given, but a given one that does not fit the end it is joined to is refused. The answer: `component`, `occurrence`, `name`, `misfits` (`{"name", "problem"}` of the joined components whose ends no longer fit; they stay joined) and `warnings`. One undo step. Only the one occurrence changes.

The weld seams at its ends stay with the joint: after another size or shape each joins the new component's body, as thick as the thinner wall is then (a size typed into the weld by hand stays). A seam that cannot be made, as with a root gap of 0, stays in the design with its error, `warnings` names it, and it is there again when a later edit makes room for it.

**`build_piping_remove`** with `occurrence` removes a placed one with what its timeline cell holds of it (`build_piping_cells`): its joint, its bound length, its welds and the fasteners in its holes. What is joined to it stays where it is. The answer: `occurrence` and `name`. One undo step.

**Queries.**

- `build_piping_choices` with the fields of `build_piping`, or with `occurrence` and those of `build_piping_edit`: what can be chosen and what the choices come to; nothing changes and no library's design is read for it but the one placed on an ordinary body. `materials`; `joints` and `shapes` (`{"name", "possible"}`); `other_ends` (both, or empty when there is nothing to choose); `sizes`; `components`, `suppliers`, `standards` (a choice when there are several); `options` (`{"name", "values", "value"}`, in the order of the component's table, without those whose value follows from the others, such as the insertion depth of a reducer's small end); `connected_ends`; `choice` (the choices now, its `options` those given that hold) and `moved` (those that were not possible, `options` among them); a `component` in `by_hand` that does not fit the picked end stays in `choice` and is the first of `components`, before those that fit, with `picked` null and the reason in `problem` (one that is not in `by_hand` gives way to one that fits, as the panel goes on from end to end; one that other choices exclude is in `moved` and no longer in `by_hand`); `rotate` (`value`, its `step` and `fine` step, and `base`, where 0 is from the target's x axis about its z, radians); `depth` (`kind`: `gap`, `insertion_depth`, `root_gap`, `gasket`; `default`, `value`); `length` (`min`, `max`, `value`, `run`: it has a `to`, `from`: where along the target's z it counts from, and laid to an end that may be aside `aside`, mm off the axis, and `angles`, in its two joints); `allowed_angle` (`value` and `default`, for a pipe on a target); `modeled_threads` (on or off; null for a component without threads to model); `picked` (the component: `library`, `url`, `rev`, `component`, `name`, `access`, `config`, `shape`, `material`, `connected_end`, `options`: the values of all its options, `offered`: the version of its library that MitCad Cloud offers while the library is not on this computer, which `community_library_fetch` gets before it can be placed); `target` (`kind`: `end`, `round`, `flat`; an end as `build_piping_ends` gives it); `at` (the target's frame in the design); `insert` (the component as `mount_preview` and `insert_component` take it: `library`, `parameters`, `mount`; null when its library is not here); `problem` (why it cannot be placed, in words) and `notes` (`{"level", "message"}`: walls that differ as `warning`, a taper `R` thread in a parallel `G` one, which needs sealant, as `info`; only the warnings come in the `warnings` of the placing).
- `build_piping_ends`: the pipe ends in the active component and in what is placed in it, a mount frame with a pipe thread and no `port` among them: `ends`, a list of `occurrence`, `path_name`, `component`, `frame`, `feature`, `free`, `size`, `joint`, `side`, `wall`, `class`, `standard`, `diameter`, `shape`, `material` and `at`. An end is not free when a joint is on it or on another joint origin of the same end (on its axis, pointing the same way, from the rim to its insertion depth: a socket joined at its stop), when a pipe runs to it, or when it is such a pipe's far end. The ends of a component made of several have the path to the one they are in.
- `build_piping_part` with `occurrence`: `choice`, `rotate`, `depth` (null: the components' own), `length`, `to`, `allowed_angle` (null without a `to` end) and `modeled_threads` as `build_piping_edit` takes them, `component`, `name`, `shape`, `joint`.
- `build_piping_cells`: `cells`, the placed piping components in the order of the timeline, each with the features that the timeline shows as its one cell: `occurrence`, `path` (from the root), `component`, `name`, `head` (the feature the cell stands at: the joint, or the component's first feature), `joint`, `bound_length` (null without), `welds` (with a component placed before it), `component_features` (what the library component came with; of a component placed several times in its earliest cell only) and `fasteners` (`{"component", "name", "occurrences", "features"}` of the bolts, washers and nuts in its holes). The matching flange and the gasket have cells of their own. Nothing is stored for it.

```json
{"query": "build_piping_choices", "choice": {"shape": "elbow_90"}, "at": {"occurrence": "O1", "frame": "end_b"}}
{"query": "build_piping_ends"}
{"query": "build_piping_part", "occurrence": "O2"}
{"query": "build_piping_cells"}
```

**Lists.** A pipe's `designation` in `parts_list` gives its size, material and cut length (`Press pipe 22, Stainless steel, 500 mm`): the library's designation first, then what it does not say already. `build_cut_list` has a row for every pipe of its own size, material and length, without stock.

**Limits.** The bolts, nuts and washers come from the component libraries on this computer, by the standard, the thread and the length that a library gives them, whatever their ids (which standards): the shortest screw that is as long as the grip, the washer and the nut (heights of ISO 4032, and of ASME B18.2.2 to 3 inches). An inch size without its threads per inch is the coarse thread, over 1 inch also the one of 8 threads per inch: the one that the libraries have both a screw and a nut of. What none has is left out and told, a washer without a word. They are components of their own: an edit of a flange's size does not change them. A weld between two copies of one component is left out and told, because a weld names its two bodies. A pipe already placed can run to an end that was there before it; for a later one it is placed again.

## Also described in

- [BUILD: profile assemblies › A part's automatic name › The standard a part is named by](../topics/build-profile-assemblies.md#the-standard-a-part-is-named-by)
