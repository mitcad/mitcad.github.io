# `copy_bodies`

Copies bodies and the visible bodies of occurrences as they are placed now, each with its shape data, name, material and appearances, for the paste_bodies command of this design or another. Nothing changes.

A query of [Copy and Paste of bodies between designs](../topics/copy-and-paste-of-bodies-between-designs.md). Asked as `{"query": "copy_bodies", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | (each `{"body": "F2.b0", "occurrence": "O1/O4"}`: a body where it is shown; `occurrence` empty or left out for a body of the root) |
| `occurrences` |  |  |  |  | (occurrence paths, uids or names: their visible bodies) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "bodies": [
    {
      "body": "F1.b0"
    }
  ],
  "occurrences": [
    "O1"
  ],
  "query": "copy_bodies"
}
```

## Result

`source` (the design's name), `count`, `names` (the bodies' names), `bodies` (each `name`, `brep` (its shape placed in the design's coordinates, the B-rep data as a base feature writes it), `mesh`, `material` and `material_appearance` (the material the design gives it and its default appearance there, as definitions), `appearance` (its own appearance or its component's, as a definition), `face_appearances` (painted faces by their place among the body's faces))

## In the reference

```json
{"query": "copy_bodies", "bodies": [{"body": "F1.b0"}], "occurrences": ["O1"]}
{"cmd": "paste_bodies", "source": "Hardware", "bodies": [{"name": "Screw", "brep": {"format": "occt", "compression": "zlib", "size": 4211, "data": "eJ…"}}]}
```

## Also described in

- [Copy and Paste of bodies between designs](../topics/copy-and-paste-of-bodies-between-designs.md)
