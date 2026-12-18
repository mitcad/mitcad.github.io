# Shop drawings

A drawing for the workshop of the wooden parts: a sheet per part with its joints.

| Command | Fields | Result |
|---|---|---|
| `add_shop_drawings` | `bodies` (body uids; left out: every BUILD panel's bodies, every body a `wood_joint` joins and every body whose material is a wood or a wood-based panel (a Casework's panels too), in that order, each once), `name` (the drawing's; `add_drawing`'s next free `Drawing<n>`) | `drawing`, `name`, `sheets` `[{sheet, body, name, views, notes}]`; undo step `Shop Drawings <name>` |

```json
{"cmd": "add_shop_drawings"}
{"cmd": "add_shop_drawings", "bodies": ["F2.b0", "F5.b0"], "name": "Bookshelf"}
```

The drawing (of the root, its automatic dimensions on) has a sheet per part, named after it (a BUILD panel's component's name, else the body's):

- a base view looking at the part's largest face: towards the eye along its thinnest extent in its own coordinates, its longest side across the sheet (both turned by where its component is placed);
- the projected views right of it and above it, which show the dados, grooves, tongues and fingers on its edges;
- text notes at the sheet's lower left (3.5 mm, 6 mm apart): its name; a BUILD panel's size as cut, material, grain, edge banding with the size before banding, and joinery (the cut list's row, [Panels in the cut list and wood grain](../topics/panels-in-the-cut-list-and-wood-grain.md)); any other part's size (its box, largest first); and `Joints:` each Wood Joint it is in, `<kind> into <other part>` for the part with the end face, `<kind> for <other part>` for the other.

Refused in words, nothing made: no part ("the design has no panels or parts joined by wood joints to draw"), a body that is not there ("a body given is not in the design").

**Panels nested on sheets.** The cut list's `sheets` rows have `nested`: where the row's panels lie on the design's nests (Nest Parts), `[{nest, name, sheet, key}]` for each copy of a body of its components, `[]` when none is nested.
