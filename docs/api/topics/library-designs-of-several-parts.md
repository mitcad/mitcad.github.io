# Library designs of several parts

A library component's design can be made of several parts that share their options: a box and its lid, the two halves of an enclosure, the jaws of a clamp. The manifest's component entry names them in `parts` (*Parts*): each part an `id`, a `name` and the design's `bodies` that make it, by the names the design gives them, and optionally `mounts`, the mount frames that are its own.

```json
{"cmd": "insert_component", "library": {"id": "test-cases", "url": "https://example.org/cases.git",
 "rev": "v1.0.0", "component": "case"}}
{"cmd": "insert_component", "library": {"id": "test-cases", "url": "https://example.org/cases.git",
 "rev": "v1.0.0", "component": "case", "part": "lid"}}
```

- **One component per part.** A linked `insert_component` of such a design makes a component of each part, or of the one `library.part` names (its id). Each component is made by a derived part of the one library source the design keeps, with the part's bodies only (`derived_part`'s `bodies`), the same row and the same options (the insert's `parameters`, none when left out). Each is named after the whole and the part (`Carry case Lid`); its designation likewise. A part the design does not have is refused with the parts it has; so is a `part` of a design without parts.
- **Mount frames.** Each part has its own: the frames its `mounts` names, then the frames on its bodies (a joint origin on a face, an edge, a vertex or a body of the part), and a frame on no part's body (a fixed plane, a datum) goes with the first part. A placement by a frame (`mount`) attaches the part that has the frame; the other parts go where the design has them beside it.
- **The answer** is the first part's (or the part placed by its frame), as for any insert, with `part` (its id) and `together`: each other part made, in the same form.
- **Options stay shared.** Each component records its part and the insert it came with (the component's `library.part`: `id`, `name` and `together`, the first part's component). `set_component_parameters` (Edit Options...) on any of them changes the options and the row of every part inserted with it, as one undo step; `update_library_parts` takes every part inserted with a changed one to the same version and row, each taking its bodies as that version's `parts` name them (a version without the part is refused). Parts inserted apart keep their own options.
- **Lists.** The parts list has a row of each part, and a 3MF file an object of each, since each part is a component of its own.
- **Joined parts.** A joint of the design between two of its parts (a lid's hinge on the shell) joins the parts inserted together, a joint of the design they are inserted into, with its limits ([Joints of library parts with options and between parts](../topics/joints-of-library-parts-with-options-and-between-parts.md)).
- **Not for parts.** A copy (`"link": false`) takes the whole design in one component, as before; a copy with `library.part` is refused. Convert to Features refuses a part of such a design: its design would make the other parts' bodies too. A body a part names that its design does not show in the options chosen is a warning on the part; when it shows none of the part's bodies, the part fails with that reason.
