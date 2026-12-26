# Translucent filament colours

A slicer of the Bambu family keeps a translucent filament's colour with an alpha, `#RRGGBBAA`. The [import](../topics/print-profiles.md#import-from-a-slicer) keeps it on the filament's appearance:

- **Import.** `filament_colour` (else `default_filament_colour`) `#F5DBAB80` gives the appearance the colour `#F5DBAB`, the `opacity` 128/255 and `filament_rgba` true ([Appearance parameters](../topics/appearances.md#appearance-parameters)); the rendered view shows the body translucent, `00` invisible. `#F5DBABFF` is opaque with `filament_rgba` true, `#F5DBAB` opaque without it. A `filament_colour` a material is given or loads with, and a library material's own colour made again, are read the same.
- **Export.** `filament_colour` is the appearance's `display_color`; with `filament_rgba` its `opacity` follows as the alpha byte, `FF` and `00` too. An unchanged filament is written as it was read. After an edit of the appearance the colour and opacity it then has are written, in the form it has: `filament_rgba` changes only when a command sets it, so an appearance without it stays `#RRGGBB` whatever its opacity. The slots of one preset come in with appearances of one name; `edit_appearance` changes one of them as long as its name stays.
- **Different filaments.** One colour in two alphas, or with and without one, is two filaments: the import keeps them as two materials, a material's list as two appearances, and the export as two slots, for bodies, for [faces coloured on their own](../topics/appearances.md#faces-coloured-on-their-own-as-a-slicers-filament-painting) and for bodies sent as one part (`merge`). A face in its body's colour and another alpha is painted on its own slot, its triangles' core colour `#RRGGBB` as every geometry colour.
- **Slicers.** `bambu_studio`, `orcaslicer` and `qidi_studio` get the alpha, also as the `color` of a filament change at a print height. `prusaslicer` gets `#RRGGBB`, and faces that differ from their body in the alpha alone are not painted there; `cura` keeps no filament colours.
- Export, `model_export` and Send to Slicer write the same.

```json
{"cmd": "edit_appearance", "id": "acme_pla_translucent_colour", "opacity": 0.25}
```
