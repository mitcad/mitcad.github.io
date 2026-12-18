# `router_edge`

A router bit is a body of revolution: its cutting edge is a half profile in (r, h), r from the bit's axis and h up from the cutter's lowest point; a bearing, when the bit has one, turns below the…

A feature definition of type `router_edge` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Router Edge and router bits](../topics/router-edge-and-router-bits.md).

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
```

## In the reference

A router bit is a body of revolution: its cutting edge is a half profile in (r, h), r from the bit's axis and h up from the cutter's lowest point; a bearing, when the bit has one, turns below the cutter and does not cut (`RouterBit`). The profiles and the sizes each uses (lengths in mm, the bearing by its diameter, zero or left out for none):

| `profile` | Sizes | The cutting edge |
|---|---|---|
| `straight` | `diameter`, `length` | square: the diameter over the cutting length |
| `dovetail` | `diameter`, `length`, `angle` (default 14°) | widest at the bottom, its sides `angle` from the axis, narrowing upwards |
| `chamfer` | `diameter`, `angle` (default 45°) | a cone from the bearing's radius (or the tip) out to the diameter |
| `roundover` | `radius` | a concave quarter circle out from the bearing: a round on the edge |
| `cove` | `radius` | a convex quarter circle: a cove on the edge |
| `ogee` | `radius` | a roundover then a cove, both of `radius`, `2 radius` high |
| `bead` | `radius`, `quirk` | a roundover with a step `quirk` into both faces beside it |
| `custom` | `points` | `[r, h]` points from the bottom up (h never falling, at most 200), joined by lines |

Refused in words: a size a profile needs that is zero or left out, a dovetail whose sides meet within its length ("The dovetail bit's sides meet below its cutting length: make it shorter or its angle smaller."), a bearing wider than the cutter, a custom profile that falls or does not start at height zero.

**In the tool library** (`cam_tool_put`, `cam_library_tool_put`): the shape `{"kind": "router", "profile", "radius", "angle", "quirk", "tip_diameter", "bearing", "points"}` (values with units, angles in degrees). A straight, dovetail or chamfer bit's diameter is the tool's `diameter`; a roundover's, cove's, ogee's, bead's or custom profile's cutting diameter follows from its sizes (the tool's `diameter` 0 takes it; another value than it is refused: "Tool 4's diameter must be its router bit's cutting diameter, 24.7 mm."). The tool's `flute_length` is the bit's cutting length (left out: a straight bit's three diameters, a dovetail's one, the others' profile height). The tool keeps `{"kind": "router", "bit": {...}}`, its default name the profile's size and kind (`6 mm roundover bit`). A straight router bit cuts in the milling operations as a flat end mill; the shaped profiles cut only in Router Edge milling (section *Router Edge milling*; another operation refuses them: "Tool 4 is a shaped router bit, which only Router Edge milling cuts with.").

**Router Edge** is a `router_edge` feature: the bit's profile cut into a body as the bit cuts it. The router sits on a planar face of the body (`face`); the bit's axis is the face's outward normal, and its cutter's lowest point goes `depth` below the face (left out: the profile's height, which is what a roundover, cove, ogee or bead is set to; a straight or dovetail bit's `length` is the depth when left out, and one of them is needed).

```json
{"type": "router_edge", "body": "F1.b0", "face": "F1:top", "edges": ["E{F1:side0|F1:top}"],
 "profile": "roundover", "radius": 6, "bearing": 12.7}
{"type": "router_edge", "body": "F1.b0", "face": "F1:top", "edges": ["E{F1:side0|F1:top}"],
 "profile": "chamfer", "diameter": 30, "bearing": 12.7, "depth": 5}
{"type": "router_edge", "body": "F8.b0", "face": "F8:top", "path": {"sketch": "F11", "curves": ["c6"]},
 "profile": "dovetail", "diameter": 14, "angle": "14 deg", "length": 12, "depth": 8,
 "ends": "stopped_end"}
```

| Field |  |
|---|---|
| `body`, `face` | the body and the planar face the router sits on |
| `edges` | edges of the face the bearing runs along (along edges) |
| `path` | sketch curves (a path as Sweep's) the bit's centre follows, instead of `edges` |
| `profile`, `diameter`, `radius`, `angle` (radians, a value with its unit), `length`, `quirk`, `bearing`, `points` | the bit, as above |
| `profile_sketch` | a custom profile drawn in a sketch instead of `points`: `{"sketch", "curves"}`, straight lines joined end to end (section *Router Edge's round inside corners, profiles drawn in a sketch and library bits*) |
| `depth` | how deep the cutter's lowest point goes below the face |
| `ends` | a path's ends: `through` (default: both run out through the body), `stopped` (both end with the bit's round), `stopped_start`, `stopped_end` |

- **Along edges:** a bearing-guided bit. The bearing rolls along the side below each edge, so the cut is the cutting edge less the bearing's radius swept along the edge, in the plane square to it: what the bit removes past the side. Edges joined end to end are one run. At an outside corner the runs meet (the bearing rolling round the corner cuts nothing more): the profiles meet mitred, as a bit going round the corner leaves them. At an inside corner (between straight or round edges) the bearing stops where it touches the next side, and the bit turning there leaves its own round (cut as the runs' section turned between the runs' ends, section *Router Edge at inside corners: the bit's turn in the cut* in commands.md). A free end of the edges picked runs out past an outside corner of the face, and stops as at an inside corner where the next side (straight or round) turns in. Straight and round edges are followed, the sides below them square to the face.
- **Along a path:** lines and arcs of a sketch in a plane parallel to the face, joined end to end; the bit's centre follows them plunged to `depth`, so the cut is the bit swept along them (a groove of the bit's section: a sliding dovetail's groove for a dovetail bit). A through end runs out of the body; a stopped one ends with the bit's round (a dovetail's frustum); at a sharp corner of the path the bit turns where it is.
- The body keeps its id. The cut's faces are named after the section's curves: run `k` (from 0, in the order the edges or the path give) has the curves from `1000 k + 1` on, the bit's turns (the stops and inside corners) the next numbers', each a solid of revolution (at a stop of the edges' cut only between the runs' ends).
- **Refused** with the reason: both `edges` and `path`, or neither; `ends` with edges ("only a path's cut has stopped ends"); points with another profile than `custom`; a bit the sizes do not make (above); a cut deeper than the bit's cutting length ("the cut is deeper than the router bit's cutting length"); a face that is not planar; an edge that is neither straight nor round in a plane parallel to the face, or not on it; a round edge tighter than the profile is wide, a round inside edge tighter than the bearing; an inside corner the bearing cannot reach into, a free end against a side that is neither straight nor round; an edge between (or beside) inside corners too short for the bearing; a path that is not lines and arcs parallel to the face or not joined end to end; a path curve tighter than the bit's radius; a profile drawn in a sketch that is not straight lines joined end to end into one open line, or given with `points` or with another profile than `custom`.

The application's command is Router Edge in the Solid tab's Modify group, beside Fillet and Chamfer (app/COMMANDS.md).
