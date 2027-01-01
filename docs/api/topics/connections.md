# Connections

A **connection** joins a profile's end to another profile's slot with real parts: a connector's body or none, its screws, and every hole both profiles need. A library lists its connections (docs/libraries.md, "Connections"). A connector component is used as a connection as it is.

A command names one as `connection`:

```json
{"library": "mitcad-parts", "url": "…", "rev": "HEAD", "id": "standard-i5",
 "mounted": false, "flip": false}
```

`url` and `rev` are as a `part`'s. `id` is the connection's, or a connector component's. `mounted`: ordered mounted in the profile (below). `flip`: a hole across the profile from its other side. Where two cores lie on one line across the profile, each hole goes in from the side nearer its core, whatever `flip` says: from one side, one hole would go through the other.

- **`build_place`** with `connection` makes the connection in the same undo step as the profile, where the profile's end meets another's slot. With `both_ends` (default true) its other end gets it too, when that meets a profile. With `lines` every joint of the frame gets it. The answer adds `connections` (the component that leads each: the connector, or the screw of one without a connector), `other_end` (whether the other end meets a profile) and `notices`. A connection that does not go there is no refusal: the profile is placed, and `warnings` say why it was left out.
- **`build_connect`** takes `connection` instead of `part`. `junctions` lists more junctions to connect the same way in the one undo step; the answer's `members` and `count` are all of them. A junction that is connected already is refused unless `replace` is true: what connects it now goes first, with the holes only it needs. `disconnect: true` (without `part` or `connection`) only takes it away. `replace` and `junctions` work with a connector `part` too.
- **`build_edit`** with `set` and `connection` joins every joint of a frame along sketch lines that way in place of what connects it now; `null` takes the connections away. `changed` has `connection`. A joint that cannot take it is named in `warnings`.
- **`build_preview`** of `build_place`'s fields adds `meets`: what a connection is chosen by, as a junction of `build_junctions` has it (`kind`, `systems`, `a` and `b` with `part`, the library component, and `bores`, the core bores' diameters), or null where the profile meets none. With `connection` it adds `connection`: `count`, `parts` (`{name, frame}`), `holes` (`{component, at, direction, diameter, depth, thread, place}` in the design's coordinates), `warnings`, `notices`, `other_end` and `problem` (why it is refused, in words, else null). A preview of `build_connect`'s fields has the same `connection`. It is made on a copy of the design, so it shows what the command makes; the parts' bodies are in `analysis_shape`.
- **`build_junctions`** adds `connection` to each junction: null, or `library`, `url`, `rev`, `id`, `name`, `mounted`, `mountable`, `flip`, `connector` (true: a connector component) and `components`. `alike` is the same text for the junctions of one kind between profiles of the same two systems, which *All Similar Junctions* connects together.
- **`library_build_candidates`** with such a `junction` answers `connections` and `refused_connections` (with the `reason`, and `needs_mitcad` when only a newer MitCad is missing) beside the components, and **`library_preview`** gives a connection's picture by its `id` as `component`.

```json
{"cmd": "build_place", "part": {"source": "S1"}, "length": "200 mm",
 "at": {"occurrence": "O1", "geometry": {"mount": "F1:mount(slot_x+_1)"}, "offset": 0},
 "connection": {"library": "mitcad-parts", "id": "direct-i5"}, "both_ends": true}
{"cmd": "build_connect", "junction": "C3:end_a|C1:slot_x+_1", "junctions": ["C3:end_b|C2:slot_x-_1"],
 "connection": {"library": "mitcad-parts", "id": "standard-i5"}, "replace": true}
{"cmd": "build_connect", "junction": "C3:end_a|C1:slot_x+_1", "disconnect": true}
```

**What is made.** One connection for each core bore of the end that lies on a slot of the other profile. The screw is on the bore's axis and the connector's body is held in the slot. The holes are Hole features of the two profiles and follow their parts: one into an end or across the profile stands on that end's mount frame; one through the other profile stands on the screw's axis. The thread into an end can be a Thread feature instead ("A thread on the core bore", below). The leading component's record keeps the connection's definition and the holes. A hole that two connections share stays until both are gone.

**A thread on the core bore**. A core bore as wide as a tapped hole of the size is bored (its basic minor diameter: 4.134 mm for M5) leaves a Hole feature nothing to cut. Where the profile's body has such a bore on the hole's axis, open at the end and narrower than the thread, the thread is a cosmetic Thread feature on the bore's own wall, `depth` long from the end; the bore keeps its diameter. The bore's size must be within 0.35 mm of the hole's `diameter`: the `diameter` that the profile lists for its bore frame, else the drawn one. (The drawn bore can be wider than the listed one.) A core that its grooves leave in pieces, all within 0.05 mm of one centre, has the thread on every piece, and the `threads` query lists one for each. A narrower bore is drilled and threaded by a Hole feature. The same holds for a part's own end machining (`build_edit`'s `machining`) and for the machining of a connector component. A hole with a counterbore or a countersink stays a Hole feature. The answers (`holes`, `machining`, the cut list and its codes) give such a thread as the drilled hole it stands for, with the drill's `diameter`: the record of the component that brought it keeps that in `threads` (`{feature, end, point, diameter}`). When the profile gets another part, length or end cut, the hole or the thread is made anew as the bore then needs it.

A design saved before with the failed Hole feature keeps it when it is only recomputed. Its connection chosen again (`build_connect` with `replace`, or `disconnect` and connect) makes the thread, and so does a `build_edit` of one of its profiles; an end machining, when `machining` is set again.

**Refused in words** when a profile cannot take it: it has no core bore for the thread, its core bore is not the size the thread needs, the end is not square, there is no slot on the side it meets, or the connection is not for these profiles.

**Warned of**, each a notice with its place: a hex key that cannot get to the screw since something covers the hole, holes or screws of two connections that meet inside a profile (also those at two cores of one end), and a screw's head that does not fit in the slot. A profile changed so that it no longer takes its connection keeps it, with a warning that says why.

**In the cut list** each hole of a row's `machining` has `place` and `own` (true: a Hole feature the user made). `place` is `end` (`a` or `b`, the nearer one), `from_end` (mm from that end to the hole's axis; 0 for a hole into the end), `side` (`end`, or the side it goes in from: `x+`, `x-`, `y+`, `y-`; empty for a slanted one), `style` (`simple`, `counterbore`, `countersink`), `mouth` (the counterbore's or countersink's diameter and depth, or null) and `through`. A plain hole through is the same from either side when rows are grouped.

`codes` is `{"a", "b"}`, each null for an end without holes, else `code` (the supplier's code from the profile's `machining_codes`, or null), `name`, `mounted` and `own` (the indexes in `machining` of the holes the code does not cover, which are the user's own work). A code is given only for the holes it stands for. Whether a hole across the profile is vertical (`D5,5V`) follows from its direction in the section.

**Mounted.** A connection whose `mountable` is true can be ordered mounted in the profile. The end's code then stands for the hole and the connector, and the connector and its screws are not in the cut list's `other`; in the Bill of Materials their BOM structure is `Reference` unless it is set by hand. When the profile's library has no such code, the connector stays a component to buy and a warning says so.

**In an order** a profile that is cut to length is in `left_out`, with `codes` (`{code, name, pieces}`) for the machining of all its pieces.
