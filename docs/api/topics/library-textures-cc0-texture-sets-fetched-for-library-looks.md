# Library textures: CC0 texture sets fetched for library looks

The model never uses the network: the application fetches a set when its look becomes used in the design and embeds it with `embed_library_texture`.

```json
{"query": "appearances"}
{"cmd": "embed_library_texture", "appearance": "wood_walnut", "texture": {"path": "walnut_veneer_diff_2k.jpg", "data": "<base64>", "size": [1800, 1800], "rotation": 1.5708, "projection": "grain", "normal": {"path": "walnut_veneer_nor_gl_2k.jpg", "data": "<base64>"}, "source": {"id": "polyhaven", "asset": "walnut_veneer", "resolution": "2k", "license": "CC0-1.0", "url": "https://polyhaven.com/a/walnut_veneer"}}}
{"cmd": "embed_library_texture", "appearance": "wood_walnut", "texture": null}
```

| Command | Fields | Result |
|---|---|---|
| `embed_library_texture` | `appearance` (a library appearance's id), `texture` (an appearance's texture, every image embedded: its `data`, or `"embedded": true` with the `image_sha256` of an image the design has; null or left out: the embedded set taken away) | `changed` (false when the design had that very set, or none to take away); no undo step |

- The `appearances` query lists such a look with `online_texture`: `source` (`polyhaven`, `ambientcg`), `source_name` (`Poly Haven`, `ambientCG`), `asset` (the set's id there), `url` (its page), `license` (`CC0-1.0`), `resolution` (`2k`, the one fetched), `size` (one repeat, mm, `[s, s]`), `rotation` (radians: a quarter turn where the set's grain runs along its images' height), `projection` (`grain` for the woods and panels, `box` for the others), `bytes` (the download at that resolution, as the sources listed it) and `embedded` (the design has the set). Looks with a plain surface (the gloss paints, glass, the smooth plastics, filaments and resins, the emissive look) have none.
- An embedded set is the look's texture in this design: the `appearances` query lists the look (still `library`) with that texture, its images as `"embedded": true` with their digests, `appearance_image` gives them, and the views, the renderer and the exports use them. The look keeps the library's colour and other parameters: its colour stays the colour of drawings, exports and wherever textures are not drawn. A copy of the look (`create_appearance` with `based_on`) takes the set.
- Embedding is no undo step: the set arrives in the background after the step that set the look. It goes into every state undo, redo and an open command can bring back, so undo never takes it away, and the design is modified until it is saved (also after an undo back to the state that was saved).
- Refused: an id that is no library appearance's (`mine is no library appearance`), an image that is not embedded (an image without its `data`: "a library appearance's texture is embedded in the design"), `"embedded": true` without a digest or with one the design does not have, and what `create_appearance` refuses of a texture.
- The design file keeps the sets as `library_textures` (`[{"appearance", "texture"}]`, the library's order), every image once in `images` by its digest. Reading takes the look's other parameters from the library of the version that reads; a look that version's library does not have is left out. Older versions open the design with a warning naming the field and show the library's own look.
