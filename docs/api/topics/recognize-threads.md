# Recognize Threads

A thread modelled as real grooves in a body (a supplier's STEP part, a tapped set screw hole) is plain geometry: a drawing view draws every groove. `recognize_threads` finds such threads in a body and matches each to a size of the thread table; `convert_threads` turns the picked ones into cosmetic threads, so that Thread Symbols draws them by the convention. In the application: Recognize Threads… in the Browser's menu of an imported body.

```json
{"query": "recognize_threads", "body": "F1.b0"}
→ {"body": "F1.b0", "threads": [
    {"index": 0, "status": "matched", "convertible": true,
     "standard": "iso_metric", "designation": "M6x1",
     "sizes": [{"standard": "iso_metric", "designation": "M6x1", "major_diameter": 6.0,
                "minor_diameter": 4.917468, "pitch": 1.0}],
     "internal": true, "right_handed": true, "pitch": 1.0, "lead": 1.0, "starts": 1,
     "major_diameter": 6.0, "minor_diameter": 4.917468, "flank_angle": 60.0,
     "start": [6.0, 0, 0], "end": [15.0, 0, 0], "direction": [1, 0, 0],
     "length": 9.0, "turns": 9.0, "faces": ["F1:import(7)", "F1:import(8)"],
     "problems": []}]}
{"cmd": "convert_threads", "body": "F1.b0", "threads": [{"index": 0}]}
{"cmd": "convert_threads", "body": "F1.b0",
 "threads": [{"index": 1, "standard": "unified", "designation": "1/4-20 UNC"}]}
→ {"body": "F1.b0", "converted": [{"index": 0, "conversion": "F2", "thread": "F3",
    "standard": "iso_metric", "designation": "M6x1", "internal": true}]}
```

| Query | Fields | Result |
|---|---|---|
| `recognize_threads` | `body` (uid) | `body`; `threads`, each: `index` (what the command names it by), `status` (`matched`: one size fits clearly best; `ambiguous`: several fit about as well, one must be chosen; `unmatched`: none fits), `convertible` (matched and without problems), `standard` and `designation` (the matched size, else null), `sizes` (the sizes that fit, closest first: `standard`, `designation`, `major_diameter`, `minor_diameter`, `pitch`), `internal`, `right_handed`, `pitch`, `lead`, `starts`, `major_diameter` and `minor_diameter` (measured on its faces, mm), `flank_angle` (degrees, or null), `start`, `end` and `direction` (its span on the axis), `length`, `turns`, `faces` (its flanks, crests and roots and its grooves' ends: the pieces of a split face each), `problems` (why it cannot be converted as it is, in words, the geometry's refusal among them); changes nothing; takes about as long as converting the threads, and a cancel stops it; asked again while the body stays as it is, it does not try the conversions that can be made again, and `convert_threads` takes the first thread's from the try |

| Command | Fields | Result |
|---|---|---|
| `convert_threads` | `body` (uid), `threads`: each `index`, with `standard` (default `iso_metric`) and `designation` of one of its `sizes` when it is ambiguous or another of its sizes is wanted | `body`, `converted`: each `index`, `conversion` and `thread` (the features made), `standard`, `designation`, `internal`; one undo step `Convert Threads` |

- **Recognition.** Each face of the body is sampled (its mesh's vertices, the surface's normals). A thread's flanks are helicoids: a screw motion (a turn about an axis with an advance along it) carries them along themselves, so every normal is square to the motion's velocity. The motion fitted to a face's normals gives the axis, the lead and the hand; a surface of revolution (an annular groove, a fillet) fits with no advance and is no thread, and a plane, a cylinder or a prism fits none. Faces of one motion that follow each other along the axis are one thread (a face split at its seam or per turn too); a coaxial cylinder inside the thread's span and radii (a flat crest or root) belongs to it, and so do the grooves' ends where a thread stops inside its bore or on its shaft, between the thread's radii: flat ones at an end of the flanks (planes square to the axis that face back along the thread, or planes through the axis), and the cone the grooves run out along, which faces back along the thread too. A chamfer or a countersink where the thread starts, a shoulder that faces away from the thread, the walls of a slot across the turns, a cross bore, a bore's floor and a flat cut off the axis do not. The plain bore or shaft beside a thread (a face on the crests' cylinder that runs on past the thread, also by less than a turn, also as one face with the last crest) is no part of it either: the thread's span (`start`, `end`, `length`) is that of its flanks, roots and groove ends.
- **Measurements** in the axis's frame: the largest and smallest radius, the span, the side (the normals point out of the material: towards the axis in a hole), the flank angle (the normals' radial over axial part on the flanks, the median), the starts (the profile over one lead repeats every lead / starts) and whether it tapers.
- **Sizes.** ISO metric, unified, Whitworth, trapezoidal and tyre valve sizes (not the taper pipe threads, forming screws or custom sizes) fit when the starts are the same, the pitch is within 1 % (and 0.003 mm), the flank angle within 2 degrees, and the diameters within what tolerance classes and modelling allow: a hole's roots from 0.05 P below to 0.3 P past the major diameter and its crests from 0.1 P below to 0.4 P past the minor one; a shaft's crests from 0.3 P below to 0.05 P past the major diameter and its roots from 0.45 P below to 0.15 P past the minor one (each with 0.05 mm more). The size whose major diameter and pitch are closest is the match when no other one is within a pitch of it; otherwise the thread is ambiguous and its sizes are listed. A hole's G size is followed by the Rp of the same size, whose profile and diameters are the same: the G stays the match, the Rp can be chosen instead (`standard` `iso_parallel`).
- **Problems** keep a thread from being converted: less than one full turn modelled, not all the way round its axis, tapering, grooves too shallow or too deep for its pitch, flanks that could not be measured, faces that do not lie on one helix, a face without a name. A thread without any of these has its conversion tried on the body, which stays as it is: one the command would refuse because the grooves cannot be replaced has that reason as its problem (`the thread's grooves cannot be replaced by a plain face: a face beside the grooves would be lost`) and is not `convertible`. An ambiguous thread has it when none of its sizes can be made. The query therefore takes about as long as converting every thread it lists.
- **The conversion** of each picked thread adds a `thread_conversion` feature (below), which replaces the grooves by the plain face, and a cosmetic Thread of the size on that face (`<conversion>:plain`), in the body's component at the timeline marker, all in one undo step. The plain face joins a plain stretch of the bore or shaft beside the thread where one runs on past it; the cosmetic Thread then covers the thread's span only: its `length` and `offset` from the face's low end (`location` `low_end`), measured on the face as the conversion left it. An end of the span within a tenth of a pitch (at least 0.05 mm) of the face's end takes the face's end; a thread over the whole face has no `length`. When the geometry refuses a conversion, or a picked thread has a problem, no certain size or a size that does not fit it, the command is refused and nothing changes. When the cosmetic Threads fail after the conversions, or a cancel stops the command, the conversions go too: the design, Undo and Redo are as before it. The imported base feature stays as it was; deleting the two features or undoing brings the grooves back. A body of a component placed several times is converted once, for every placement.

## thread_conversion

```json
{"type": "thread_conversion", "body": "F1.b0", "faces": ["F1:import(7)", "F1:import(8)"],
 "origin": [6.0, 0, 0], "direction": [1, 0, 0], "length": 9.0, "diameter": 4.917468,
 "groove_diameter": 6.0}
```

| Field | Value |
|---|---|
| `body` | the body |
| `faces` | the thread's faces: flanks, crests and roots, and the grooves' ends inside the material |
| `origin`, `direction` | the axis where the span starts, and its unit direction to where it ends |
| `length` | the span along the axis (mm) |
| `diameter` | the plain face's: an internal thread's minor diameter (the tapped hole's bore), an external one's major diameter (mm) |
| `groove_diameter` | how far the grooves reach from it: an internal thread's roots, an external one's (mm) |

The faces are replaced by the cylinder of `diameter` about the axis as Replace Face replaces faces with a face of any surface type: the region between them and the cylinder, closed by the neighbouring faces continued along their surfaces, is added or taken away, so a cross bore, a chamfer and every other face beside the grooves stay. Beside a shank as thick as the thread the plain face continues the shank's cylinder; beside a thicker one it ends at the shoulder. The new face is `<feature>:plain` (pieces `#k`). Where the thread's crests, or else a face of the body beside it (the plain stretch of the bore or shaft), lie on a cylinder about the axis within 0.01 mm of that diameter, the plain face takes that cylinder exactly and continues them without a step. It fails, and the body stays as it was, when the new face would not be one cylinder of that diameter about the axis, when a face beside the grooves would go, or when the volume would change by more than the band between the two diameters holds along the span. Its values are measured, not sizes of the user's: none becomes a parameter.
