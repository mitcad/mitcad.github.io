# Surrounding bodies

The 3D view's Show Surrounding Bodies (app/COMMANDS.md, "Show Surrounding Bodies") shows for a while the hidden bodies around a right-clicked body. The `surrounding_bodies` query says which bodies those are.

| Query | Fields | Result |
|---|---|---|
| `surrounding_bodies` | `body` (uid), `occurrence` (the path from the root by ids, `"O1/O4"`, that places it; none or `""` for a body of the root, and none for a component placed once), `within` (mm, default 1, 0 or more) | `within`; `anchor` {`body`, `occurrence`, `name`}; `bodies`: every other placed body whose shortest distance to it is at most `within`, the nearest first (then by body and occurrence), each `body`, `occurrence` (ids, `""` in the root), `name`, `visible` (as the `instances` query says: its own light bulb, its component's Bodies folder and every occurrence on its path), `distance` (mm, 0 for touching or overlapping bodies); `measured` (the pairs the kernel measured) |

- **A body is surrounding** when its true shortest distance to the given body is at most `within`, touching and overlapping included. Each pair is measured as Minimum Distance measures two picks (the kernel's exact distance between the shapes where their occurrences place them, in the design's coordinates); a body partly inside the other is at 0.
- **Boxes only leave pairs out:** a body whose placed box is farther from the given body's box than `within` cannot be nearer, so it is not measured. A box never takes a body in: a long tilted part whose box reaches round the body is measured and listed only when the part itself comes that near.
- **Every placement:** a component placed more than once gives one entry per placement near the body; the given body is measured where its `occurrence` places it, so each placement of it has surroundings of its own. Hidden bodies are listed too (`visible` false): the query changes no visibility.
- **Refused:** a body that is not there at the marker (`body F9.b0 does not exist at the timeline marker`), a body placed more than once without its occurrence (`body F1.b0 is placed more than once: give its occurrence`), an occurrence that does not place it, a body whose component is placed nowhere, a negative or non-finite `within`.
