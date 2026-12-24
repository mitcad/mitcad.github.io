# `set_view_show`

View > Show: shows or hides kinds of items whatever their own light bulbs say, in the whole design or, with occurrence, in that occurrence and everything below it (linked components too); a kind left out stays as it is. What an occurrence's kinds hide adds to what the whole design's hide. No light bulb changes; one undo step unless nothing changes.

A command of [Visibility and display › View › Show of the whole design](../topics/visibility-and-display.md#view--show-of-the-whole-design). Run as `{"cmd": "set_view_show", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `annotations` | boolean |  |  | no | The design's annotations; the whole design only |
| `axes` | boolean |  |  | no | Construction axes and coordinate systems |
| `construction` | boolean |  |  | no | Planes, axes, points and curves together |
| `curves` | boolean |  |  | no | Intersection Curves and the other curve features |
| `joints` | boolean |  |  | no | The frames of joints and as-built joints |
| `mesh_bodies` | boolean |  |  | no | Mesh bodies (also left out of Export's Visible bodies) |
| `occurrence` | string |  |  | no | An occurrence by its path from the root (O1/O4), name or uid: the kinds in it and below it; the whole design when left out or empty |
| `origins` | boolean |  |  | no | The design's origin and the joint origins |
| `planar_sketches` | boolean |  |  | no | Planar sketches |
| `planes` | boolean |  |  | no | Construction planes |
| `points` | boolean |  |  | no | Construction points |
| `sketches` | boolean |  |  | no | Planar and 3D sketches together |
| `sketches_3d` | boolean |  |  | no | 3D sketches |
| `surface_bodies` | boolean |  |  | no | Surface bodies (also left out of Export's Visible bodies) |

## Example

```json
{
  "cmd": "set_view_show",
  "sketches": false
}
```

```json
{
  "cmd": "set_view_show",
  "occurrence": "O1",
  "planes": false,
  "surface_bodies": false
}
```

## Result

undo step `Hide All Construction` / `Show All Sketches`, with an occurrence `Hide Planes in Arm:1` (several joined by `, `)

## Also described in

- [An occurrence's origin drawn by its eye](../topics/an-occurrences-origin-drawn-by-its-eye.md)
