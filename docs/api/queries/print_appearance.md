# `print_appearance`

Tells what a print appearance, the body's own or one asked about, does on a body's faces: how many get relief and how many stay smooth and why, how many each kind of feature leaves out, the depth its appearances offer and about how many triangles it makes, with the relief's mesh when asked.

A query of [Print appearances](../topics/print-appearances.md). Asked as `{"query": "print_appearance", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "body": "F1.b0",
  "mesh": 50000,
  "query": "print_appearance",
  "setting": {
    "depth": 0.4,
    "detail": 1
  }
}
```

## Refusals and errors

- **`print_appearance`** (query) says what a setting does, before or after it is set: `body`; optional `setting` (in place of the body's own), `appearance` (an id: the picked faces asked about in another appearance), `design_folder` (for images beside the design), `mesh` (the most triangles of the mesh wanted; none without it) and `check` (default false; true: the relief is also made at the setting's `detail`, as an export with `print_textures` makes it, and refused in the same words when it is open, crosses itself or has too many triangles).
- **`export`** with `"print_textures": true` (3MF and STL; another format refuses it) writes the relief, with plates, print projects, colors and support regions too.
- An image file beside the design is found by `design_folder`; MCP's `model_export` refuses a design that needs one, as its other exports of external images do.
- More than 8 million triangles on a body, and a relief that is open or crosses itself, are refused with the body's name in words; nothing is written then.

## In the reference

A body's print appearance brings the height images of its faces' appearances ([Texture map sets](../topics/appearances.md#texture-map-sets), `displacement`) into the 3D print as relief. It is an attribute of the body, kept as its print orientation is: saved with the design, undone in one step, no feature of the timeline and nothing recomputed. The relief is made on the exported mesh only, when an export asks for it with `print_textures`; volumes, drawings and every other export are as without it.

| Command | Fields | Result |
|---|---|---|
| `set_print_appearance` | `uid` (a solid body), `setting` (below; null or left out takes the body's own away) | `print_appearance` as the `bodies` query gives it; one undo step unless nothing changes |

`setting`:

| Field | Value |
|---|---|
| `depth` | mm, 0 to 20: how high the image's brightest place stands above the face; its darkest place lies on the face. 0: no relief |
| `detail` | mm, 0.05 to 10, default 0.4: the longest side of the grid of triangles on faces with relief |
| `scope` | `all_but` (default: every face of the body but `faces`, so faces a later edit makes too) or `only` (`faces` alone) |
| `faces` | topological names of faces, followed through later edits as a face's appearance is; default none |
| `exclude` | the kinds of faces that stay smooth; default the first five below |

| Kind | The faces |
|---|---|
| `holes` | of Hole features, and every hollow cylinder or cone that goes half way round its axis or more, whatever made it |
| `threads` | of modeled threads, and faces with a cosmetic one, outside threads too, and the copies of such a face that the `threads` query lists |
| `machine_elements` | of gears, pulleys, bearings, shaft splines and shaft grooves |
| `fits_and_joints` | of snap fits, lips and grooves, finger joints, mortises and tenons, T-nut slots and wood joints |
| `print_bed_face` | the body lies on as the export lays it on the bed |
| `fillets_and_chamfers` | of fillets and chamfers |
| `emboss` | of embosses |

```json
{"cmd": "set_print_appearance", "uid": "F1.b0", "setting": {"depth": 0.4, "faces": ["F1:top"]}}
{"cmd": "set_print_appearance", "uid": "F1.b0"}
{"query": "print_appearance", "body": "F1.b0", "setting": {"depth": 0.4, "detail": 1}, "mesh": 50000}
{"cmd": "export", "path": "plate.3mf", "bodies": ["F1.b0"], "print_textures": true}
```

- **Which faces have relief** is decided when the relief is made, by the features that made a face (through patterns, mirrors and splits) and its geometry, so a hole added after the setting stays smooth. Only planes and cylinders have relief; the others stay smooth whatever is excluded.
- **The relief** stands outwards from the modeled face. A plane takes the image where the rendered view shows it; a cylinder is unrolled round its axis, the repeat of a full one adjusted to a whole number round it. The image's own darkest to brightest value is stretched over the depth, so the relief is as high as `depth` says whatever the image's contrast; an image of one brightness gives none. Points on an edge between a face with relief and a smooth one stay where they are to the last digit, and the body stays closed.
- **`bodies`** lists `print_appearance` for a body with relief: the setting's fields and `own` (false for one it takes from the body it was made from or its linked source). A pattern's copy takes its source's; a linked design's body and a library part's bring theirs, until one is set here.
- **`print_appearance`** (query) says what a setting does, before or after it is set: `body`; optional `setting` (in place of the body's own), `appearance` (an id: the picked faces asked about in another appearance), `design_folder` (for images beside the design), `mesh` (the most triangles of the mesh wanted; none without it) and `check` (default false; true: the relief is also made at the setting's `detail`, as an export with `print_textures` makes it, and refused in the same words when it is open, crosses itself or has too many triangles). It answers `body`, `name`, `on`, `setting`, the numbers of faces `faces`, `picked`, `relief`, `left_out` (excluded), `curved` (neither plane nor cylinder), `no_image` and `flat`, `kinds` (picked faces of each kind, excluded or not), `without_image` and `flat_images` (`[{"appearance", "name"}]`, an empty id for a face without one), `amounts` (`[{"appearance", "name", "amount"}]`, the images' own depths, mm), `triangles` (about how many the export writes) and with `mesh` `mesh`: `detail` (the one used, coarser than asked when the mesh would be larger), `placements` (twelve numbers each, three rows of a matrix with its translation last) and `groups` (`state`: `relief`, `smooth` or `not_picked`, `color`, and `positions`, nine numbers a triangle in the body's coordinates).
- **`export`** with `"print_textures": true` (3MF and STL; another format refuses it) writes the relief, with plates, print projects, colors and support regions too. A body without a print appearance, and every export without the field, is written byte for byte as before. A body that `merge` joins with others is written smooth, with a warning ([Bodies sent as one part](../topics/bodies-sent-as-one-part.md)). Warnings name the bodies whose appearance has no height image or a flat one. An image file beside the design is found by `design_folder`; MCP's `model_export` refuses a design that needs one, as its other exports of external images do. More than 8 million triangles on a body, and a relief that is open or crosses itself, are refused with the body's name in words; nothing is written then.
- **Images** are PNG or JPEG (baseline and progressive), decoded in the core, at most 2^26 pixels.

## Also described in

- [Queries](../topics/queries.md)
