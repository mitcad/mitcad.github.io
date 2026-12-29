# `copy_bodies`

Copies bodies and the visible bodies of occurrences as they are placed now, each with its shape data, name, material and appearances, for the paste_bodies command of this design or another. Nothing changes.

A query of [Queries › copy_bodies](../topics/queries.md#copy_bodies). Asked as `{"query": "copy_bodies", …}`.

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

`source` (the design's name), `count`, `names` (the bodies' names), `bodies` (each `name`, `brep` (its shape placed in the design's coordinates, the B-rep data as a base feature writes it), `mesh`, `material` and `material_appearance` (the material the design gives it and its default appearance there, as definitions), `appearance` (its own appearance or its component's, as a definition), `face_appearances` (painted faces by their place among the body's faces), `reference` (true for a wing copied with a body of the [Wing Structure](../topics/wing-structure-ribs-and-spars-made-to-a-wing.md) that stands in its place) and `wing` (the same number for that wing and its structure's bodies))

## In the reference

```json
{"query": "copy_bodies", "bodies": [{"body": "F1.b0"}], "occurrences": ["O1"]}
```

## Also described in

- [Commands › paste_bodies](../topics/commands.md#paste_bodies)
- [Queries › copy_bodies](../topics/queries.md#copy_bodies)
- [Component libraries › Materials of inserted components](../topics/component-libraries.md#materials-of-inserted-components)
