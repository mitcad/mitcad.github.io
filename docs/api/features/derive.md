# `derive`

Copies of bodies of other components as new bodies of the feature's component (`Derive<n>`).

A feature definition of type `derive` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › derive](../topics/feature-definitions.md#derive).

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | the bodies to copy, each once. |
| `links` |  |  |  |  | one occurrence link per body of another component, as a combine's `tool_links` ([Geometry of other components](../topics/geometry-of-other-components.md)); a body without one is the derive's own component's. |
| `from_component` |  |  |  |  | the component every body is copied from, in its own coordinates: no placement moves the copies, so they lie in the derive's component as they lie in theirs (a Mirror of components' mirrored component… |

Lengths are in mm and angles in radians; every length, angle, count and factor is a value (a number or an expression). A blank Required means the reference does not say; `type` is always required.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "bodies": [
      "F12.b0"
    ],
    "links": {
      "F12.b0": {
        "source": "O3/O5"
      }
    },
    "type": "derive"
  }
}
```

## In the reference

```json
{"type": "derive", "bodies": ["F12.b0"], "links": {"F12.b0": {"source": "O3/O5"}}}
```

Copies of bodies of other components as new bodies of the feature's component (`Derive<n>`). Each body is read in its own component at the derive's point of the timeline and moved into the derive's coordinates by the placements there, so a copy follows when its source changes or its occurrence moves. The sources stay where they are.

- `bodies`: the bodies to copy, each once. The copies are the bodies `<derive>.b<j>` in the order listed, their faces named `<derive>:inst1(<name>)`.
- `links`: one occurrence link per body of another component, as a combine's `tool_links` ([Geometry of other components](../topics/geometry-of-other-components.md)); a body without one is the derive's own component's.
- `from_component`: the component every body is copied from, in its own coordinates: no placement moves the copies, so they lie in the derive's component as they lie in theirs (a Mirror of components' mirrored component copies its source's bodies so, [Mirrored components of asymmetric components](../topics/splits.md#mirrored-components-of-asymmetric-components)); not with `links` (`bodies copied in their component's own coordinates take no links`).
- Refused: an empty list (`no bodies selected`), a body listed twice (`body F12.b0 is listed more than once`) and a link for a body that is not listed (`body F12.b0 is linked but not derived`).
- Paste New and moves of occurrences carry the links like a combine's: Paste New of a component that holds the source's occurrence links the copy to its own copy of it.

The `.f3d` import brings a design's derived bodies in so: each body's document is imported from its own file like the other documents the design refers to (in import-export.md: the components of other documents in an `.f3d` design), placed as a hidden occurrence of a component filled with its copy, where the derive puts the body (the source design's placement of the body's occurrence seen from the deriving design's placement there), and the derive copies the body from it; `report.designs[0].components` then lists the documents among `references` as for occurrences. A derive made in a version of its source design that is not at hand (the design it was drawn in found only at another version) and whose derive of the bodies at hand is not the file's state comes in as a base feature of the bodies the file stores for it, with the note that says so.
