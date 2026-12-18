# `paste_bodies`

Paste: bodies the copy_bodies query copied (from this design or another) as the bodies of one new base feature in the active component, at the timeline marker, each placed in the active component's coordinates as it was in the copied design's, with its name, material and appearances. No link and no history. One undo step.

A command of [Copy and Paste of bodies between designs](../topics/copy-and-paste-of-bodies-between-designs.md). Run as `{"cmd": "paste_bodies", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` | array of object |  |  | yes | The bodies as the copy_bodies query gives them (each with name, brep and what the design gave it) |
| `source` | string |  |  | no | The name of the design copied from (copy_bodies' source), a label only |

## Example

```json
{
  "bodies": [],
  "cmd": "paste_bodies",
  "source": "Hardware"
}
```

## Result

feature, feature_name, bodies, names, component.

`feature` (the new base feature), `feature_name`, `bodies` (one per copied body, in their order), `names`, `component` (the active one); undo step `Paste Screw` or `Paste 2 Bodies`

## In the reference

```json
{"query": "copy_bodies", "bodies": [{"body": "F1.b0"}], "occurrences": ["O1"]}
{"cmd": "paste_bodies", "source": "Hardware", "bodies": [{"name": "Screw", "brep": {"format": "occt", "compression": "zlib", "size": 4211, "data": "eJ…"}}]}
```

## Also described in

- [Copy and Paste of bodies between designs](../topics/copy-and-paste-of-bodies-between-designs.md)
- [Combine › Cut with a pasted and turned cutter](../topics/combine--cut-with-a-pasted-and-turned-cutter.md)
