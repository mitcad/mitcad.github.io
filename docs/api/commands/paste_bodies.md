# `paste_bodies`

Paste: bodies the copy_bodies query copied (from this design or another) as the bodies of one new base feature in the active component, at the timeline marker, each placed in the active component's coordinates as it was in the copied design's, with its name, material, appearances, the filament materials of its painted faces, grain direction and print orientation. No link and no history. One undo step.

A command of [Commands › paste_bodies](../topics/commands.md#paste_bodies). Run as `{"cmd": "paste_bodies", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` | array of object |  |  | yes | The bodies as the copy_bodies query gives them (each with name, brep and what the design gave it; a wing with reference stays one only beside a body of its structure, which has the same wing number) |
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
{"cmd": "paste_bodies", "source": "Hardware", "bodies": [{"name": "Screw", "brep": {"format": "occt", "compression": "zlib", "size": 4211, "data": "eJ…"}}]}
```

## Also described in

- [Feature definitions › base](../topics/feature-definitions.md#base)
- [Commands › paste_bodies](../topics/commands.md#paste_bodies)
- [Queries › copy_bodies](../topics/queries.md#copy_bodies)
- [Components copied into another design](../topics/components-copied-into-another-design.md)
- [Appearances that follow a feature's faces › Filament materials of single faces](../topics/appearances-that-follow-a-features-faces.md#filament-materials-of-single-faces)
