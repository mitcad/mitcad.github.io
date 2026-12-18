# Reference Geometry collections

A `reference_faces` ([Reference Faces and Reference Edges](../topics/reference-faces-and-reference-edges.md); the UI's **Reference Geometry**) collects whole bodies, faces and edges of bodies of any component as one body that follows them. Each source, one body seen through its occurrence link, holds one of:

```json
{"type": "reference_faces", "sources": [
  {"body": "F3.b0", "link": {"source": "O1"}, "whole": true},
  {"body": "F5.b0", "link": {"source": "O2"}, "faces": ["F5:end(r{...})"]},
  {"body": "F6.b0", "link": {"source": "O2"}, "edges": ["E{F6:side(...)|F6:end(...)}"]},
  {"body": "F8.b0", "faces": ["F8:end(r{...})"], "edges": ["E{...}"]}]}
```

- **`whole`** (default false, left out when false): the body as it is, its solids or surfaces copied whole and moved into the feature's coordinates by the source's link; source j's faces are named `<F>:inst<j+1>(<face>)`. A whole body takes no `faces` or `edges` of it besides.
- **`faces`**: copied in place as before, `<F>:inst<j+1>(<F>:offset(<face>))`.
- **`edges`** (beside or instead of faces): each edge copied as a free curve of the body (its exact curve between its ends, apart from the other edges, also where they meet), moved by the link with the source's other members.
- **One body**, `<F>.b0`: every member of every source side by side in one compound, never sewn or fused: a whole solid, touching faces and individual curves stay separate.
- **Linked, detached, linked again** as before: the detached form keeps the body's B-rep data, curves included, and the names of its faces (none for a body of curves only).
- **Export:** the body is written with its name (`rename_body`) to STEP, IGES and BRep, its curves included, alone (`bodies`) and with the whole design. In STEP it is a product of its own named after it (a body with curves never shares the design's one part with other bodies, and alone in a component it is a part of its own placed in the component's), holding its solids (`MANIFOLD_SOLID_BREP`), its faces (`SHELL_BASED_SURFACE_MODEL`) and its curves (`GEOMETRIC_CURVE_SET`); a collection of faces only is written as surface bodies are. A body of curves only listed for a mesh format (STL, OBJ, 3MF, USDZ) is refused: `BC_1 holds only curves, which STL files cannot hold: export it to STEP, IGES or BRep`; with the whole design it is left out of such a file.
- **Refused, in words:** no sources (`nothing is selected: select bodies, faces or edges`), a source with nothing picked (`each body this reference lists needs the whole body, or faces or edges of it, selected`), a whole body with picks of it (`a body this reference takes whole needs no faces or edges of it selected as well`); an edge that is gone fails the feature with `an edge this reference copies can no longer be found on its source body: edit the reference and select its edges again`. A `reference_edges` still takes edges only.
