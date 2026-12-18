# `reference_faces`

Faces or an edge chain of bodies of the design, also of bodies of other components, reused as 3D geometry of the feature's component and linked to their sources.

A feature definition of type `reference_faces` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Reference Faces and Reference Edges](../topics/reference-faces-and-reference-edges.md).

## Fields

The section below describes its fields.

## Example

```json
{"type": "reference_faces", "sources": [
  {"body": "F3.b0", "link": {"source": "O1"}, "faces": ["F3:end(r{...})"]},
  {"body": "F7.b0", "link": {"source": "O2"}, "faces": ["F7:end(r{...})"]}]}
{"type": "reference_edges", "sources": [
  {"body": "F3.b0", "link": {"source": "O1"}, "edges": ["E{F3:side(...)|F3:end(...)}", "..."]}]}
```

## In the reference

Faces or an edge chain of bodies of the design, also of bodies of other components, reused as 3D geometry of the feature's component and linked to their sources. Each source is one body with its picks and, for a body of another component, its link as a Derive's (`{"source": <occurrence path>, "target": <path>}`):

```json
{"type": "reference_faces", "sources": [
  {"body": "F3.b0", "link": {"source": "O1"}, "faces": ["F3:end(r{...})"]},
  {"body": "F7.b0", "link": {"source": "O2"}, "faces": ["F7:end(r{...})"]}]}
{"type": "reference_edges", "sources": [
  {"body": "F3.b0", "link": {"source": "O1"}, "edges": ["E{F3:side(...)|F3:end(...)}", "..."]}]}
```

- **`reference_faces`** makes one new surface body `<F>.b0`: each source's faces copied in place (as `offset_surface` copies them at 0) and moved into the feature's coordinates by its link. Source j's faces are named `<F>:inst<j+1>(<F>:offset(<face>))`. The copies of several sources stay separate faces of one body (a compound): faces of two bodies that touch are never sewn into a solid. The body is renamed with `rename_body` and exported with that name as one body (STEP writes the body's name).
- **`reference_edges`** makes the feature's 3D curve, as an Intersection Curve's (`feature_curves` lists it; paths, loft rails, Project and Intersect take `{"feature": "F5"}`): the edges of every source joined end to end into one chain, its pieces `<F>:curve1`, `<F>:curve2`, ... in order.
- **Linked** (the default), the reference reads its sources at its point of the timeline: it follows their edits and their occurrences' moves. It refers to the source bodies' features as any feature does.
- Its sources are kept for `link_reference` but not read, and it refers to nothing: the sources may change or be deleted.
- **A source that cannot be read** fails the feature with what to select again: "a face this reference copies can no longer be found on its source body: edit the reference and select its faces again" (the same for edges), "the source body of this reference is no longer in the design: edit the reference and select its geometry again", "the occurrence that placed the source of this reference is gone: ...", "the edges do not join end to end into one chain: ..."; the detail names the source body and what the evaluation said.

The link is changed by two commands, each one undo step (`Detach <name>`, `Link <name>`):

```json
{"cmd": "detach_reference", "feature": "F5"}
{"cmd": "link_reference", "feature": "F5"}
```

| Command | Fields | Result |
|---|---|---|
| `detach_reference` | `feature`: a linked `reference_faces` or `reference_edges` that built at the marker | `feature`, `linked` (false), `status` |
| `link_reference` | `feature`: a detached `reference_faces` or `reference_edges` | `feature`, `linked` (true), `status` |

`detach_reference` refuses another feature ("only a reference of faces or edges is detached"), a detached reference and one without a result at the marker. `link_reference` refuses a linked reference, and a link that would fail: "the reference cannot be linked to its sources: " with the reason the feature would give; it then stays detached (an `edit_feature` with new sources and no `detached` links it to them). The `timeline` query gives each reference's `source_link`: `"linked"` or `"detached"`.
