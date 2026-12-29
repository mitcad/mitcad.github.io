# `router_edge`

A woodworking router bit's profile cut into a body as the bit cuts it.

A feature definition of type `router_edge` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Router Edge: `router_edge`](../topics/router-edge-router_edge.md).

## Fields

The section below describes its fields.

## Example

```json
{"type": "router_edge", "body": "F1.b0", "face": "F1:top", "edges": ["E{F1:side0|F1:top}"],
 "profile": "roundover", "radius": 6, "bearing": 12.7}
{"type": "router_edge", "body": "F1.b0", "face": "F1:top", "edges": ["E{F1:side0|F1:top}"],
 "profile": "chamfer", "diameter": 30, "bearing": 12.7, "depth": 5}
{"type": "router_edge", "body": "F8.b0", "face": "F8:top", "path": {"sketch": "F11", "curves": ["c6"]},
 "profile": "dovetail", "diameter": 14, "angle": "14 deg", "length": 12, "depth": 8,
 "ends": "stopped_end"}
{"type": "router_edge", "body": "F15.b0", "face": "F15:top", "edges": ["E{F15:side0|F15:top}"],
 "profile": "custom", "profile_sketch": {"sketch": "F16", "curves": ["c5", "c6", "c7"]}, "bearing": 0}
```

## In the reference

A woodworking router bit's profile cut into a body as the bit cuts it. The router sits on a planar face of the body (`face`); the bit's axis is the face's outward normal, and its cutter's lowest point goes `depth` below the face. The bit runs along edges of the face (a bearing-guided bit) or with its centre along a path of sketch curves. The body keeps its id. The same bits are tools of the CAM tool library, and [Router Edge milling](../topics/router-edge-milling.md) mills the feature's cut with one.

```json
{"type": "router_edge", "body": "F1.b0", "face": "F1:top", "edges": ["E{F1:side0|F1:top}"],
 "profile": "roundover", "radius": 6, "bearing": 12.7}
{"type": "router_edge", "body": "F1.b0", "face": "F1:top", "edges": ["E{F1:side0|F1:top}"],
 "profile": "chamfer", "diameter": 30, "bearing": 12.7, "depth": 5}
{"type": "router_edge", "body": "F8.b0", "face": "F8:top", "path": {"sketch": "F11", "curves": ["c6"]},
 "profile": "dovetail", "diameter": 14, "angle": "14 deg", "length": 12, "depth": 8,
 "ends": "stopped_end"}
{"type": "router_edge", "body": "F15.b0", "face": "F15:top", "edges": ["E{F15:side0|F15:top}"],
 "profile": "custom", "profile_sketch": {"sketch": "F16", "curves": ["c5", "c6", "c7"]}, "bearing": 0}
```

| Field |  |
|---|---|
| `body`, `face` | the body and the planar face the router sits on |
| `edges` | edges of the face the bearing runs along ([along edges](../topics/router-edge-router_edge.md#router-edge-along-edges)) |
| `path` | sketch curves (a path as Sweep's) the bit's centre follows, instead of `edges` ([along a path](../topics/router-edge-router_edge.md#router-edge-along-a-path)) |
| `profile`, `diameter`, `radius`, `angle`, `length`, `quirk`, `bearing`, `tip_diameter`, `points` | the bit ([router bits](../topics/router-edge-router_edge.md#router-bits)); `angle` is in radians (a value with its unit: `"14 deg"`), lengths in millimetres |
| `profile_sketch` | a custom profile drawn in a sketch instead of `points`: `{"sketch", "curves"}` ([a profile drawn in a sketch](../topics/router-edge-router_edge.md#a-router-bits-profile-drawn-in-a-sketch)) |
| `depth` | how deep the cutter's lowest point goes below the face; left out: the profile's height, which is what a roundover, cove, ogee or bead is set to; a straight or dovetail bit's `length` is the depth when left out, and one of them is needed |
| `ends` | a path's ends: `through` (default: both run out through the body), `stopped` (both end with the bit's round), `stopped_start`, `stopped_end` |
| `cutter` | the tool the sizes were taken from, for the panel only ([a feature's cutter](../topics/cnc-library-items-and-their-places.md#a-features-cutter)) |

### Router bits

A router bit is a body of revolution: its cutting edge is a half profile in (r, h), r from the bit's axis and h up from the cutter's lowest point; a bearing, when the bit has one, turns below the cutter and does not cut (`RouterBit`). The profiles and the sizes each uses (lengths in mm, the bearing by its diameter, zero or left out for none):

| `profile` | Sizes | The cutting edge |
|---|---|---|
| `straight` | `diameter`, `length` | square: the diameter over the cutting length |
| `dovetail` | `diameter`, `length`, `angle` (default 14°) | widest at the bottom, its sides `angle` from the axis, narrowing upwards |
| `chamfer` | `diameter`, `angle` (default 45°), `tip_diameter` | a cone from the tip out to the diameter |
| `roundover` | `radius`, `tip_diameter` | a concave quarter circle out from the tip: a round on the edge |
| `cove` | `radius`, `tip_diameter` | a convex quarter circle: a cove on the edge |
| `ogee` | `radius`, `tip_diameter` | a roundover then a cove, both of `radius`, `2 radius` high |
| `bead` | `radius`, `quirk`, `tip_diameter` | a roundover with a step `quirk` into both faces beside it |
| `custom` | `points` | `[r, h]` points from the bottom up (h never falling, at most 200), joined by lines |

- **The tip.** A chamfer or radius-sized bit's optional `tip_diameter` is the cutting diameter at the bottom of its profile, independent of its guide bearing. Without it the cutting edge starts at the bearing's diameter (zero for a bearingless bit), one quirk farther out on each side on a bead. The tool editor, `cam_tool_put` and the `router_edge` feature take it. A bearingless cutter with the matching tip follows all the modelled paths without changing their corners.
- **Cutting length.** A straight or dovetail bit's `length` is its cutting length; on the other profiles a `length` more than the profile is high carries the full diameter on up to it.
- **Refused in words:** a size a profile needs that is zero or left out; a dovetail whose sides meet within its length ("The dovetail bit's sides meet below its cutting length: make it shorter or its angle smaller."); a dovetail's angle outside 0° to 45° and a chamfer's outside 0° to 90° (the feature's `angle` outside 0° to 90°: "the router bit's angle must be between 0 and 90 degrees"); a chamfer's tip not narrower than its diameter ("The chamfer bit's tip must be narrower than its cutting diameter."); a negative bearing, tip diameter, quirk or cutting length; a bearing wider than the cutter; a custom profile that falls or does not start at height zero.

**In the tool library** (`cam_tool_put`, `cam_library_tool_put`; the rows are in [CAM: posts, machines and tool libraries](../topics/cam-posts-machines-and-tool-libraries.md)): the shape `{"kind": "router", "profile", "radius", "angle", "quirk", "tip_diameter", "bearing", "points"}` (values with units, angles in degrees). A straight, dovetail or chamfer bit's diameter is the tool's `diameter`; a roundover's, cove's, ogee's, bead's or custom profile's cutting diameter follows from its sizes (the tool's `diameter` 0 takes it; another value is refused: "Tool 4's diameter must be its router bit's cutting diameter, 24.7 mm."). The tool's `flute_length` is the bit's cutting length (left out: a straight bit's three diameters, a dovetail's one, the others' profile height). The tool keeps `{"kind": "router", "bit": {...}}`, its default name the profile's size and kind (`6 mm roundover bit`). A straight router bit cuts in the milling operations as a flat end mill; the shaped profiles cut only in [Router Edge milling](../topics/router-edge-milling.md) (another operation refuses them: "Tool 4 is a shaped router bit, which only Router Edge milling cuts with.").

### Router Edge along edges

A bearing-guided bit. The bearing rolls along the side below each edge, so the cut is the cutting edge less the bearing's radius swept along the edge, in the plane square to it: what the bit removes past the side. Straight and round edges are followed, the sides below them square to the face. Edges joined end to end are one run.

- **Outside corners.** The runs meet (the bearing rolling round the corner cuts nothing more): the profiles meet mitred, as a bit going round the corner leaves them.
- **Inside corners.** Between straight edges, between a straight and a round edge, or between two round edges, the bearing stops where it touches both sides: its centre is where the two edges moved out by the bearing's radius cross (a line and a circle, or two circles), the crossing nearest the corner, and each edge's run stops at the foot of that point on it (a round edge by the arc's length to there).
- **Free ends** of the edges picked: a free end runs out past an outside corner of the face (the face turning out by 90° or more); it stops as at an inside corner against the next side when that side turns in and is straight or round; otherwise (the face going on straight, or turning out by less than 90°) it ends with the bit's whole round, as the bit leaves it there.
- **The bit's turn at a stop.** At an inside corner, and at a free end stopped against a side that turns in, the bit turning leaves its own round. That turn is the runs' own section turned about the bit's axis (the bearing's centre where it stops) only where no run cuts: at an inside corner from the end face of the run arriving, clockwise seen from the router, to the start face of the run leaving; at a stopped free end from the run's end over the half turn ahead of it and on over the next side as far as the bit reaches into it (more than half a turn where the corner turns more than a right angle), and the same back from the start of a run that starts at one. The runs and the turn meet face to face. Within the bit's reach the corner is cut down to the cutter's height there (the bit's round); only a corner out of its reach (a narrow notch) keeps a peak up to the face.
- **Joining the runs.** The runs and turns are joined into one tool one by one; a solid that meets none of those joined so far stays a part of its own until a later solid joins them (the runs on either side of an inside corner meet only through the turn there). A join the geometry kernel refuses says what it could not join (`the geometry kernel could not join the router bit's turn at an inside corner to the rest of the router bit's cut: …`). After the join a point inside each run and turn must be inside the tool (`the geometry kernel lost the cut along an edge when it joined the router bit's cut, so nothing was cut`), and after the cut the material beside the middle of each run along edges and past a corner within the bit's reach must be gone from the body (`the geometry kernel left the profile along an edge picked uncut, so nothing was cut`); the feature then fails and the body stays as it was.

### Router Edge along a path

Lines and arcs of a sketch in a plane parallel to the face, joined end to end; the bit's centre follows them plunged to `depth`, so the cut is the bit swept along them (a groove of the bit's section: a sliding dovetail's groove for a dovetail bit). A through end runs out of the body; a stopped one ends with the bit's round (a dovetail's frustum); at a sharp corner of the path, and at a stop, the bit turns whole where it is.

### A router bit's profile drawn in a sketch

`profile_sketch` (`{"sketch": "F16", "curves": ["c5", "c6", "c7"]}`, with `"profile": "custom"` and no `points`) draws a custom bit's half profile as straight sketch lines joined end to end into one open line, in any order and direction: the bit's axis is the sketch's Y axis, so each point's r is its distance from it (the sketch's x, without its sign), and its h is its height above the line's lower end. The bit follows the sketch: editing the lines changes the cut. Refused in words: an arc or another curve ("a router bit's profile drawn in a sketch is made of straight lines"), lines that do not make one open line ("the router bit's profile lines must join end to end into one open line"), with `points` ("a custom profile has its points or is drawn in a sketch, not both") or another profile ("only a custom profile is drawn in a sketch"); a line deleted from the sketch; and the profile checks of a custom bit (from height zero up, never falling).

### Router Edge's face names, preview and refusals

- **Face names.** The cut's faces are named after the section's curves: run `k` (from 0, in the order the edges or the path give) has the curves from `1000 k + 1` on, the bit's turns (the stops and inside corners) the next numbers', each a solid of revolution (at a stop of the edges' cut only between the runs' ends); the turn's curves are numbered after the runs', so its faces keep their names.
- **Preview.** The preview draws the tool: the cut's solid, partly above the face on purpose; at an inside corner the turn between the runs, which the cut takes whole, so the preview shows what OK makes.
- **Refused** with the reason: both `edges` and `path`, or neither; `ends` with edges ("only a path's cut has stopped ends"); points with another profile than `custom`; a bit the sizes do not make ([above](../topics/router-edge-router_edge.md#router-bits)); a cut deeper than the bit's cutting length ("the cut is deeper than the router bit's cutting length"); a face that is not planar; an edge that is neither straight nor round in a plane parallel to the face, or not on it; a round edge tighter than the profile is wide, a round inside edge tighter than the bearing; an inside corner the bearing cannot reach into (the moved-out edges do not cross: "the router bit's bearing cannot reach into an inside corner of the edges"); an edge between (or beside) inside corners too short for the bearing ("an edge beside an inside corner is too short for the router bit's bearing"); a free end against a side that is neither straight nor round ("Router Edge cannot stop the profile against a side that is neither straight nor round"); a path that is not lines and arcs parallel to the face or not joined end to end; a path curve tighter than the bit's radius; a profile drawn in a sketch that breaks the rules [above](../topics/router-edge-router_edge.md#a-router-bits-profile-drawn-in-a-sketch).

**In the application** Router Edge is in the Solid tab's Modify group, beside Fillet and Chamfer (app/COMMANDS.md). Its panel offers the router bits of the design's machines (the `cam_machines` query) as **Bit**: choosing one fills Profile and its sizes, bearing and angle (a custom bit's points are written as `points`); the feature keeps the sizes, not the tool.

### Wood Joint's sliding dovetail

Wood Joint's sliding dovetail (`dovetail_sliding`) routes its groove as Router Edge routes a path: a dovetail bit as wide as the groove's bottom (the tongue's thickness, the clearance on both sides and the slope over the groove's depth), its sides at the joint's slope, its cutting length the groove's depth (`depth` plus the clearance), along the middle of the groove on the other part's face from the clearance before the end face's start to the clearance past its end, each end stopped with the bit's round. Where the groove runs out of the other part the round lies outside it and cuts nothing more; where it ends inside, the groove ends round as a router leaves it, reaching half the bit's frustum past where a square end would be. Its faces are named as a Router Edge's (the section's curves from 1, the turns' from 1001).
