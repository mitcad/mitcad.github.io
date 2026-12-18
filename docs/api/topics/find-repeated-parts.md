# Find Repeated Parts

```json
{"cmd": "find_repeated_parts", "feature": "F1"}
{"cmd": "find_repeated_parts", "feature": "F1", "tolerance": 0.001}
{"cmd": "import_file", "path": "assembly.step", "repeated_parts": true}
```

| Command | Fields | Result |
|---|---|---|
| `find_repeated_parts` | `feature` (a base feature's uid), `tolerance` (mm, optional) | `components`: `component`, `name`, `feature`, `body`, `occurrences`, `copies`; `kept` |

A file whose parts are copies with their placements baked in (a STEP file without an assembly, a flat export) comes in as one base feature of many bodies, each its own B-rep. Find Repeated Parts finds the bodies of a base feature that are copies of one another moved by a rigid motion and makes each kind one component placed once per copy:

- **The component:** the first body of each kind (in the feature's order) moves into a new component named after it, where it is, by a `component_from_bodies` feature in the base feature's component: it keeps its id, name, colour, material and appearance, in its own coordinates (the base feature's component's). Each copy becomes an occurrence of that component in the same parent, placed where the copy was (`<component>:2`, `:3`, …), and its B-rep data leaves the base feature, with its name and attributes.
- **What stays:** bodies that copy none stay in the base feature, with their ids, names and face names: a body after one that was taken out keeps its number (`F1.b6`) and its first face (`F1:import(32)`) as `number` and `first_face` in its entry of the base feature's `bodies` (left out where they are its place and the faces counted before it). Mesh bodies, bodies of another component and bodies with face-level looks (face appearances, a print bed face) are not compared, nor are bodies that a print plate item (`{"body": …}`) or a comment names: they keep their items and comments where they are.
- A body with a symmetry has several frames (the axes' signs; about an axis of equal moments, the directions to its farthest points): they are tried until one matches. A mirror image is not a rigid motion: the mirror image of a body without a mirror symmetry stays its own body. Bodies of another colour, material, appearance, visibility or transparency than the first of their kind are another kind, and so are bodies whose own properties (print values among them, `set_property` on the body) differ from the first's: a copy's occurrence shows the first body, whose properties are then the copy's; a copy's own entry goes with it.
- `tolerance`: mm, greater than zero; the design's join tolerance (an importer's) when left out, else 0.01 mm.
- **One undo step** (`Find Repeated Parts in Base1`). Nothing found changes nothing (no undo step).
- A combine of the base feature's component (suppressed or not) takes its tools among the bodies where the occurrences show them: a copy's tool becomes the first body in the copy's occurrence (`{"body": "F1.b0", "occurrence": "O2"}`), the first body's its own occurrence; its target, and any body another later feature names (by its id or by one of its faces, `F1:import(12)`), stays in the base feature and is not compared, so nothing after it changes. A combine that consumes its tools still consumes them, now from their components.
- **Refused:** another feature than a base feature, a base feature that joins, cuts, intersects or replaces bodies, one after the timeline marker or one that did not build, and a linked component's.
- **Result:** `components` (per component: `component`, `name`, `feature` (the `component_from_bodies`), `body` (the first body), `occurrences` (the first body's own, then one per copy), `copies` (the bodies the occurrences after the first stand for)), `kept` (the base feature's bodies that copy none or that a later feature names), `combines` (the combines whose tools it moved into occurrences).
- **At import:** `import_file` with `repeated_parts` runs it in the import's own undo step (`Import assembly.step`) with either `structure`: `base` (and a file without an assembly): on the one base feature; `components`: on each part's base feature, so copies the file holds inside one part become occurrences of a component in that part (the parts the assembly places more than once are shared by it already). Its reply adds `repeated_parts`, the result above, of all of them together. A failure takes the import back. The application's Import STEP dialog offers it as **Find repeated parts** (off by default).
