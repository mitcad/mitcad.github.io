# A cabinet's drawers

```json
{"cmd": "add_casework", "type": "cabinet", "width": 600, "depth": 500, "height": 720, "drawers": 2}
```

- **The boxes.** Each drawer is a Drawer's box (its two sides, front, back and bottom, 12 mm, the corners in box joints, the bottom in a groove 6 mm thick and half the thickness above the bottom edge) with parameters of its own, `<base>_Drawer<i>_Width` and so on, which follow the cabinet's: as wide as between the sides less `slide_clearance` (default 12.7 mm, a parameter `<base>_SlideClearance`) on each side, 10 mm shallower than the inside in front of the back, and 10 mm lower than its share of the height between the bottom and the top, 5 mm above that share's bottom; drawer 1 lowest. The bodies are named `Drawer 1 Left Side`, `Drawer 1 Bottom` and so on.
- **The faces.** A front over the cabinet's face for each drawer (`Drawer 1 Face`), as thick as the drawer's panels, in front of y = 0, `door_gap` (default 2 mm) round each as round doors: the width less two gaps, the height less one gap more than drawers, shared.
- **Parametric.** Changing the cabinet's size or the slide room sizes and moves every drawer and its joints again. The drawers' own parameters are not listed under the result's `parameters` (they follow the cabinet's).
- **Refused, in words:** drawers with doors ("a cabinet has doors or drawers in front, not both") or shelves ("a cabinet's drawers fill it: it has no shelves"), `slide_clearance` without drawers, more than 20 drawers, a negative gap or slide room, and drawers too low or narrow for their boxes (a Drawer's own checks: "the drawer is too low for its bottom").

Hinges and drawer slides from a library: `hinges` and `slides` ([Casework's hinges and drawer slides](../topics/caseworks-hinges-and-drawer-slides.md)).

The application's Casework panel has **Drawers** for a cabinet (app/COMMANDS.md, *Casework*).
