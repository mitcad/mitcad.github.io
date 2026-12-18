# `detach_reference`

Detach a Reference Geometry (reference_faces) or Reference Edges from its sources: it keeps the body or curve it has now and no longer follows them; one undo step.

A command of [Reference Faces and Reference Edges](../topics/reference-faces-and-reference-edges.md). Run as `{"cmd": "detach_reference", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `feature` | string |  |  | yes | The reference_faces or reference_edges feature, linked and built at the marker |

## Example

```json
{
  "cmd": "detach_reference",
  "feature": "F5"
}
```

## Result

feature, linked (false), status.

`feature`, `linked` (false), `status`

## Refusals and errors

- `detach_reference` refuses another feature ("only a reference of faces or edges is detached"), a detached reference and one without a result at the marker.
- `link_reference` refuses a linked reference, and a link that would fail: "the reference cannot be linked to its sources: " with the reason the feature would give; it then stays detached (an `edit_feature` with new sources and no `detached` links it to them).

## In the reference

Faces or an edge chain of bodies of the design, also of bodies of other components, reused as 3D geometry of the feature's component and linked to their sources. Each source is one body with its picks and, for a body of another component, its link as a Derive's (`{"source": <occurrence path>, "target": <path>}`):

- Its sources are kept for `link_reference` but not read, and it refers to nothing: the sources may change or be deleted.

The link is changed by two commands, each one undo step (`Detach <name>`, `Link <name>`):

```json
{"cmd": "detach_reference", "feature": "F5"}
{"cmd": "link_reference", "feature": "F5"}
```

`detach_reference` refuses another feature ("only a reference of faces or edges is detached"), a detached reference and one without a result at the marker. `link_reference` refuses a linked reference, and a link that would fail: "the reference cannot be linked to its sources: " with the reason the feature would give; it then stays detached (an `edit_feature` with new sources and no `detached` links it to them). The `timeline` query gives each reference's `source_link`: `"linked"` or `"detached"`.

## Also described in

- [Reference Faces and Reference Edges](../topics/reference-faces-and-reference-edges.md)
- [Reference Geometry curves kept through Detach](../topics/reference-geometry-curves-kept-through-detach.md)
