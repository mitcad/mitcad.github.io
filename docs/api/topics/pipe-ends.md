# Pipe ends

A mount frame ([Mount frames](../topics/mount-frames.md)) may say that it is an end of a piping component: `mount.port`. The Piping tool ([Piping](../topics/piping.md)) joins components by these ends; a frame without it is as before.

```json
{"type": "joint_origin", "geometry": "F5",
 "mount": {"name": "end_a", "kind": "hole",
           "port": {"joint": "press", "side": "inside", "size": "Size", "diameter": "D", "depth": "Depth"}}}
{"type": "joint_origin", "geometry": "xy", "flip": true,
 "mount": {"name": "face", "kind": "face",
           "port": {"joint": "flange", "size": "DN 50", "class": "PN 16", "standard": "EN 1092-1", "gap": 2,
                    "bolts": {"count": 4, "circle": 125, "hole": 18, "size": "M16", "thickness": 18}}}}
```

| Field of `port` | Value |
|---|---|
| `joint` | `thread`, `press`, `butt_weld`, `socket_weld`, `flange`, `solder`, `compression`, `push_fit`, `glue` or `groove`; required |
| `side` | `outside` or `inside`; none for `butt_weld` and `flange`, required for the others |
| `size`, `class`, `standard` | texts: the size as the library writes it, a flange's pressure class, the standard |
| `diameter` | the pipe's outside diameter; required but for `thread` and `flange` |
| `wall` | the wall of a welded end, less than half the diameter |
| `depth` | the insertion depth, required for an `inside` end; not for `thread`, `butt_weld` and `flange` |
| `gap` | a butt weld's root gap or a flange's gasket, 0 or more |
| `bolts` | a flange's, required there: `count` (2 to 200), `circle`, `size`, optionally `hole` and `thickness` |

- The frame lies at the end with its z out of the component; a flange's x axis lies midway between two bolt holes.
- Every value is a number or a text, or a parameter or an expression of them: a plain string that is a text of the design's parameters is taken as one, as a grid's `system` is.
- A `thread` end has the frame's `thread` ([Threaded ends](../topics/threaded-ends.md)) on the same side; no other end has one.
- `mount_frames`, `mount_preview` and `insert_component` give a frame's `port` with the values of its row.
- A library's `mounts` have the same `port` with the numbers of the design as saved, and its `piping` block says what the component is (docs/libraries.md). A component placed with options keeps the block in its library source (`piping`), beside `build`.
- Refused in words, such as `a socket gives its insertion depth`, `a flange gives its bolts` and `a pipe end gives the pipe's outside diameter`.

An end may have other joint origins of its own, such as a mount frame at the stop of a socket: one on its axis that points the same way, from the rim to the `depth`, is the same end, so a joint on it takes the end.

Which ends go together: threads as `thread_mates` compares them; a plain pipe end (`press`, `solder`, `compression`, `push_fit`, outside) into any of their sockets of its outside diameter; a butt weld's or an outside socket weld's end into a socket weld; `glue` and `groove` into their own; butt welds by the outside diameter, with a note where the walls differ; flanges by size, pressure class, standard and bolt circle.

**The piping libraries.** `library_piping` (a library command) lists the libraries on this computer with piping components, each at the version that this MitCad uses (one that has only versions for a newer MitCad is left out, as in `build_piping_choices`): `libraries`, each with its `id` and `closed` (true for one for Pro or Enterprise subscribers), and `designs_read`, how many designs of libraries were read for their ends since the program started (an index has them, so none is). With `offers` false it also forgets what `piping_libraries` kept. `piping_libraries` (a MitCad Cloud command; `service`, `cache`: the library cache's folder) asks which of MitCad Cloud's the account may download: those with a component in the curated group Piping and a version that it can fetch and this MitCad can use, the newest such one. It answers `shown` (one of them is for Pro or Enterprise) and `libraries` (each `library`, `name`, `version`, `access`, `on_computer`), and keeps the components of those that are not on this computer in the cache (`mitcad-piping-offers.json`), from their manifests and indexes alone, so that `build_piping_choices` lists them (`picked.offered`: the version to get with `community_library_fetch` before it is placed). While `subscriber_libraries_shown` is false it answers `shown` false and offers nothing. A library without an index is not offered.

```json
{"cmd": "library_piping"}
```

```json
{"cmd": "piping_libraries", "service": "https://cloud.mitcad.org", "cache": "/home/me/libraries"}
```
