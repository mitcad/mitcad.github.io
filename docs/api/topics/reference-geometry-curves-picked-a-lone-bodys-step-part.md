# Reference Geometry: curves picked, a lone body's STEP part

The rest of [Reference Geometry collections](../topics/reference-geometry-collections.md):

- **Curves have names.** A curve a `reference_faces` copies from an edge bounds no face, so it cannot be named by two faces as other edges are. It carries a name of its own instead, `<F>:curve(<edge>)` (the edge as the source lists it), wrapped by the source's instance as the source's faces are: the curve of source j is `<F>:inst<j+1>(<F>:curve(<edge>))`, and its edge name is the pair of that name, as a seam's is the pair of its face:

```text
E{F7:inst1(F7:curve(E{F2:end(r{...})|F2:side(c3[c2,c4])}))|F7:inst1(F7:curve(E{F2:end(r{...})|F2:side(c3[c2,c4])}))}
```

The name does not change when the source is edited or moved (it is the edge's name as listed, also where the source renamed the edge), so those features keep it through recompute, undo and redo, and saving and reopening.

- **STEP, a lone body in a component.** A whole-design STEP export writes a named Reference Geometry body that is the only body of a component (not the design itself) as a part of its own named after the body, placed in the component's assembly, as a body with curves already was: also a collection of faces only, or of solids and faces. An ordinary body alone in a component still makes the component's part, named after the component; a selected-body export and the design's own bodies are written as before.
