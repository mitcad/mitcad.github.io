# Image references

Images placed in the design to model from, such as a photo of a part or a scanned drawing: the browser's Images folder. An image reference keeps the image file's bytes (PNG, JPEG, BMP, WebP or HEIF, at most 32 MB and 32768 pixels on a side) embedded in the design, no path; it changes no geometry, and every command below is an undo step that recomputes nothing.

**HEIF** (`.heic`, `.heif`): the file's primary image, a still image coded with HEVC (an `hvc1` item, or a `grid` or `iden` of `hvc1` tiles), 8 to 10 bits per channel, with or without an alpha plane. Its `pixels` are the image as it is shown: the `ispe` size, then the transformations in the file's order (`irot` turns a quarter or three swap the width and height, `clap` crops, rounded; `imir` mirrors), which the application's decoder applies too. A HEIF file states no pixel size (96 to the inch). Refused with the reason: AVIF (AV1), other codecs (`coded as 'jpeg'`), an image sequence without a still image, a protected item, more than 10 bits per channel, a file cut short. The model keeps the file's bytes as they are; decoding the pixels is the application's, with the operating system's decoder (app/COMMANDS.md, "Image references"), and its Insert › Image Reference embeds a HEIF file as a PNG file of the upright image (`data`), so that the design opens where no HEIF decoder is.

- **Its plane** is a plane reference (an origin plane, a construction plane, a planar face or a fixed plane) with an optional `occurrence` (the plane's UID path from the design root), as a section analysis' (Analyses). It is resolved at the timeline marker each time it is asked for, so the image follows its plane or face when the model changes; one whose plane is gone says why (`error`).
- **Its place** in the plane's frame: `center` (mm, `[x, y]` along the plane's x and y axes), `angle` (degrees, about the plane's normal, counter-clockwise seen from the side the normal points to) and `flip` (mirrored left to right). Seen from the normal's side, an image that is not flipped reads as in a picture viewer.
- **Its size** is `scale`, the size of a pixel (mm). A new image takes the size its file states (PNG's `pHYs`, JPEG's JFIF density, BMP's pixels per metre), else 96 pixels to the inch; `width` (mm) sets the scale from the image's width instead.
- **Pixels** are counted from the image's top left corner, `u` to the right and `v` down, `[0, 0]` to `[width, height]`.
- **Calibration** scales the image about its first point so that two points are a typed distance apart: the first point stays where it is.
- **Display:** `opacity` (0 to 1, a new image 0.5), its light bulb (`visible`), and `through`: drawn through the bodies (over them) instead of hidden behind them. The view never picks an image.

| Command | Fields | Result |
|---|---|---|
| `insert_image_reference` | `path` (the image file) or `data` (its bytes, base64) and `file_name` (kept for the user; the path's own name with `path`); `plane`, `occurrence`; `at` (a design point the centre is put on, projected onto the plane; the plane's origin when left out) or `center`; `angle`, `flip`, `scale` or `width`, `opacity`, `through`; `name` (the next free `Image<n>` when left out) | `name`; undo step `Insert Image1`. Refused: a plane that is no plane at the marker, a file that is no image of those formats, `path` and `data` both, `scale` and `width` both, a size not greater than zero, an opacity outside 0 to 1, a name in use, other fields |
| `edit_image_reference` | `name`, and any of `plane` (a new plane without `occurrence` is in the root), `occurrence` (alone: the same plane in another occurrence), `center`, `angle`, `flip`, `scale` or `width`, `opacity`, `through`, `path` or `data` with `file_name` (another image in its place, at the same place and pixel size) | undo step `Edit Image1` unless nothing changes |
| `calibrate_image_reference` | `name`, `pixels` (two `[u, v]`) or `points` (two design points, projected onto the image's plane), `distance` (mm, greater than zero) | `scale`, the new size of a pixel; undo step `Calibrate Image1`. Refused: two points that are the same pixel |
| `set_image_reference_visible` | `name`, `visible` | undo step `Show Image1` / `Hide Image1` unless nothing changes |
| `rename_image_reference` | `name`, `new_name` | undo step `Rename Image1` |
| `delete_image_reference` | `name` | undo step `Delete Image1` |

| Query | Fields | Result |
|---|---|---|
| `image_references` |  | per image, in the order they were inserted: `name`, `visible`, `plane`, `occurrence` (when it has one), `center`, `angle`, `flip`, `scale`, `opacity`, `through`, `file_name`, `format`, `pixels` (`[width, height]`), `size` (mm), `sha256` (of the file's bytes: the same image, the same digest), and `corners` (top left, top right, bottom right, bottom left, design coordinates) at the marker or `error` |
| `image_reference_image` | `name` | `name`, `format`, `pixels`, `sha256`, `data` (the file's bytes, base64) |
| `image_reference_outline` | `plane`, `occurrence`, `pixels`, and `at` or `center`, `angle`, `flip`, `scale` or `width` (96 to the inch when neither) | `corners`: where an image of that many pixels would lie (a panel's preview); `center`: its centre in the plane's frame (`at` projected onto the plane: a panel's X and Y) |
| `image_info` | `path` | `format`, `pixels`, `pixel_size` (mm: the file's, else 96 to the inch), `stated` (whether the file states it), `size` (mm) |

```json
{"cmd": "insert_image_reference", "path": "plan.png", "plane": "xy", "at": [0, 0, 0]}
{"cmd": "calibrate_image_reference", "name": "Image1", "pixels": [[112, 640], [1530, 640]], "distance": 450}
{"cmd": "edit_image_reference", "name": "Image1", "opacity": 0.35, "through": true}
```

The design file keeps them as `"image_references"`, each with its settings (`visible` left out when shown, `center`, `angle` and `flip` when not zero) and `image`: `{format, width, height, data}` (`data` base64); a file whose bytes are not the image its fields say, or with a name twice, is refused. They are left out when there are none.

Classes: `insert_image_reference` and `edit_image_reference` are the model's own unless they name a `path`, then file IO (`command_class_with`); `image_info` reads a file.

Not yet: the `.f3d` import leaves canvases out (the stream decoder does not read their records or the images they keep); a reference does not follow an occurrence moved to another parent or Reorient Design.
