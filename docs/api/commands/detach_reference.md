# `detach_reference`

Detach a Reference Geometry (reference_faces) or Reference Edges from its sources: it keeps the body or curve it has now and no longer follows them; one undo step.

A command of [Feature definitions › reference_faces, reference_edges › Linked and detached references](../topics/feature-definitions.md#linked-and-detached-references). Run as `{"cmd": "detach_reference", …}`.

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

`feature`, `linked` (false), `status`. Refused in words: another feature (`only a reference of faces or edges is detached`), a detached reference (`the reference is detached already`) and one without a result at the marker (`the reference has no shape to keep: it must build at the timeline marker`)

## Refusals and errors

- Names that are not one per free curve, or a name given twice, are refused in words; the reference then fails with "the kept shape of this detached reference does not match its curve names".
- Refused in words: another feature (`only a reference of faces or edges is detached`), a detached reference (`the reference is detached already`) and one without a result at the marker (`the reference has no shape to keep: it must build at the timeline marker`)

## In the reference

- **Detached** (`detached`, written by `detach_reference`): the definition keeps the shape the reference had, and the reference refers to nothing: its sources are kept for `link_reference` but not read, and they may change or be deleted.
  - Of a `reference_faces`: `{"brep": <the body's B-rep data, as a base feature's, its curves included>, "faces": [<its faces' names in the kernel's face order>], "curves": [<its curves' names>]}`. The body comes back with the same face names, so that later features keep their picks; none for a body of curves only.
  - `curves`: the own name of each free curve of the body (the `<curve>` of its edge name `E{<curve>|<curve>}`) in the kernel's order of its free curves, the order its B-rep data keeps; `null` for a curve without one. Left out when no curve has a name (a body without curves) and in files written without it: their detached curves come back without names (link the reference again, or pick the curve again). So a sweep or pipe path, a loft rail, a projection or an Intersect on a curve of the body still finds it after `detach_reference`, while the sources change or are deleted, through undo and redo, and after saving and reopening.
  - Names that are not one per free curve, or a name given twice, are refused in words; the reference then fails with "the kept shape of this detached reference does not match its curve names".
  - Of a `reference_edges`: `{"curves": [<fixed curves, as a fixed path's>]}`.

The link is changed by two commands, each one undo step (`Detach <name>`, `Link <name>`):

```json
{"cmd": "detach_reference", "feature": "F5"}
{"cmd": "link_reference", "feature": "F5"}
```

## Also described in

- [Feature definitions › reference_faces, reference_edges › Linked and detached references](../topics/feature-definitions.md#linked-and-detached-references)
