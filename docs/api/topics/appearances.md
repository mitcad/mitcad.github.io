# Appearances

How bodies look: a physically based parameter set, a subset of OpenPBR's and the Principled BSDF's. MitCad's library is built in and read-only; a document keeps appearances of its own, saved in the design file. A body names its appearance by id, and single faces can have their own ([Appearances of faces](../topics/appearances.md#appearances-of-faces)).

| Command | Fields | Result |
|---|---|---|
| `create_appearance` | `id` (letters, digits, `_`, `-`; the next free `custom<n>` when left out), `name` (`Appearance<n>` when left out), `based_on` (a library or document appearance whose parameters it starts from, its texture and images included; the defaults below without it), any [parameters](../topics/appearances.md#appearance-parameters) | `id`; undo step `Create Appearance Red` |
| `edit_appearance` | `id`, `name` and any parameters (`"texture": null` removes the texture) | undo step `Edit Appearance Red` unless nothing changes; the library's are refused (copy one with `based_on`) |
| `delete_appearance` | `id` | `bodies`: those that used it, which get the default look, and `faces` (`{"body", "face"}`) that used it, which get their body's, in the same undo step `Delete Appearance Red`; it also goes from the materials' lists of appearances and the components' choices |
| `set_body_appearance` | `uid`, `appearance` (an id of the library or the document, or null for the default look), or `expression` (a text: an appearance id, else the name of one appearance, `switch(Color; 'Black'; 'paint_black'; 'White'; 'Paint - White'; 'plastic_white')`; [Bindings](../topics/bindings-values-from-expressions.md)) | `{}`; undo step `Set Appearance of Body1`; an appearance outside the list of the design's material the body is made of joins that list in the same step ([A body's appearance and its material](../topics/materials.md#a-bodys-appearance-and-its-material)) |

| Query | Fields | Result |
|---|---|---|
| `appearances` | `ids` (optional: only these appearance ids) | the library's appearances in the application's order, then the document's, each: `id`, `name`, the parameters, `library` (true for the built-in ones), `display_color`, `class`, `bodies`, `faces`, `online_texture` (below) |

- Ids are unique among the library's and the document's appearances, and names too; parameters out of range and unknown fields are refused.
- **The listing:** `display_color` is sRGB, the colour of the shaded view without textures, exports and drawings: the base colour, times the texture's `tint` in linear light where it has one. `class` is its own, a library appearance's by its id, else `other`. `bodies` holds the uids of bodies that use it, also those not at the marker, `faces` the `{"body", "face"}` of faces that use it. The texture is listed with its embedded images as digests, no image data for any appearance ([Texture map sets](../topics/appearances.md#texture-map-sets)). A library look whose texture set can be fetched has `online_texture` ([Library textures: CC0 texture sets fetched for library looks](../topics/library-textures.md), `embed_library_texture`).
- **`ids`:** with a list of ids the query lists only those, each as the whole list lists it and in the whole list's order, whatever the order of `ids`; an id that names no appearance is left out, an empty list lists none. The application's refresh asks for the appearances its bodies and faces use (app/COMMANDS.md "A sketch drag step reads only the appearances in use").
- A body without an appearance, or with an id in neither list (an imported one), has the default look. A material carries appearances: setting a body's material sets the body's appearance to the material's, unless the body's appearance was set by hand or `set_body_material` says `keep` ([A body's appearance and its material](../topics/materials.md#a-bodys-appearance-and-its-material)).
- The commands change no geometry and recompute nothing. The design file keeps the document's appearances as `"appearances": [{"id", "name", parameters...}]` (left out when there are none, and a file without it has none; parameters left out of a file are the defaults), and the comparison of versions lists them by id.
- **Classes:** `create_appearance` and `edit_appearance` are file IO when a texture reads a file (its base colour image or a map with neither `data` nor `"embedded": true`), else the model's own, which MCP runs (Classes of commands and queries).
- **A design appearance with a library id:** a design file whose own appearance has the id of a library appearance is refused (no design can save one), except for the ids of the library's `filament_*` colours and of its woods' and panels' looks and its metals' finishes: that appearance keeps its values under a free id, the first of `<id>_2`, `<id>_3`, … (and a free name, `<name> (2)`, when the library's has its name), and every reference follows: the bodies' and faces' appearances, the materials' default and list, the components' appearances and the bindings' quoted texts (`'filament_red'`). The document's load warnings say so once per appearance (`appearance filament_red of this design is now filament_red_2: …`); a parameter's text that spells the old id names the library's.
- **A component's unknown appearance:** a component's appearance in `component_materials` that neither the design nor the library has is dropped when the file opens, with a load warning (`component_materials[0]: there is no appearance …; the component shows its material's`); the component keeps its material.
- **Older MitCad versions** do not open a design or a library file that holds a field they do not know: an appearance's `class` (written only when set) and `filament_rgba` (written only when true), a texture's `uv`, `grain` or `rings` projection, `channel`, `factor`, `tint`, texture maps, `displacement`, a texture without `path`, the file's `images`.

```json
{"query": "appearances", "ids": ["my_red", "steel_satin"]}
```

## Appearance parameters

| Parameter | Range | Default |  |
|---|---|---|---|
| `base_color` | sRGB [r, g, b], 0–1 | [0.8, 0.8, 0.8] | a dielectric's diffuse colour, a metal's reflection, the tint of transmitted light; the colour under a texture's maps (it does not tint the base colour image) |
| `metalness` | 0–1 | 0 | 1 for metals |
| `roughness` | 0–1 | 0.5 | 0 a mirror finish |
| `specular` | 0–1 | 1 | the weight of a dielectric's specular reflection |
| `transmission` | 0–1 | 0 | light going through (glass, clear plastic) |
| `ior` | 1–5 | 1.5 | index of refraction |
| `coat`, `coat_roughness` | 0–1 | 0, 0.03 | a clear coat over the base (lacquer, car paint) |
| `emission`, `emission_color` | 0–1000, sRGB | 0, [1, 1, 1] | emitted light: 1 is the colour's own radiance |
| `opacity` | 0–1 | 1 | a cut-out (glass transmits instead) |
| `filament_rgba` | true, false | false | whether a Bambu-family slicer gets the filament's colour with the opacity as its alpha (`#RRGGBBAA`); an imported colour with an alpha sets it ([Translucent filament colours](../topics/translucent-filament-colours.md)); listed and written only when true |
| `texture` | `{"path", "size": [w, h] mm (default 100 x 100), "rotation" rad, "projection", "data", "embedded", "image_sha256", "normal", "roughness", "metalness", "occlusion", "displacement", "source", "tint"}` | none | images laid on the body ([Textures](../topics/appearances.md#textures)) |
| `class` | `metal`, `plastic` (General Plastic), `fdm_plastic`, `resin`, `wood`, `other` | none: `other` | what it is a look of: a material's Add… and the Appearance tool offer the appearances of the material's class first. Set by the user (`null` or `other` takes it away), or on a filament's colour (`fdm_plastic`: a material's own colour, a printer profile's or a 3MF import's filament); the library's come from their ids and are never written |

## The library

- `steel_satin`, `aluminum_anodized`, `brass_polished`, `copper`, `cast_iron`, `paint_red`, `paint_blue`, `paint_green`, `paint_yellow`, `paint_black`, `paint_white`, `plastic_black`, `plastic_orange`, `rubber`, `glass`, `wood_oak`, `chrome`, `gold_polished`, `steel_polished`, `plastic_red`, `plastic_white`, `plastic_blue`, `plastic_clear`, `glass_clear`, `glass_frosted`, `wood_walnut`, `wood_maple`, `emissive_white`, `resin_grey`, `resin_white`, `resin_clear`.
- The basic colours of generic filaments (named `Filament - <Colour>`, the look of a printed thermoplastic: dielectric, roughness 0.55, specular 0.5, no coat): `filament_white`, `filament_black`, `filament_grey`, `filament_silver`, `filament_red`, `filament_orange`, `filament_yellow`, `filament_green`, `filament_blue`, `filament_light_blue`, `filament_purple`, `filament_pink`, `filament_brown`, `filament_beige` (natural) and `filament_translucent` (natural, transmission 0.7).
- The looks of the material dataset's woods and panels (dielectric, specular 0.5, no coat, each with a built-in texture set: [Built-in wood and panel textures](../topics/appearances.md#built-in-wood-and-panel-textures)): `wood_beech`, `wood_birch`, `wood_cedar`, `wood_cherry`, `wood_douglas_fir`, `wood_eucalyptus`, `wood_pine`, `wood_teak`, `panel_chipboard` (Chipboard), `panel_mdf` (MDF), `panel_osb` (OSB), `plywood_birch`, `plywood_eucalyptus`, `plywood_pine`, `plywood_spruce`.
- The standard finishes of the metals (`<Metal> - Polished`, `Bead Blasted`, `Milled`, `Turned`, `Engine Turned`; [Built-in metal finishes](../topics/appearances.md#built-in-metal-finishes)): `steel_*`, `aluminum_*`, `brass_*` and `copper_*` with `polished`, `bead_blasted`, `milled`, `turned` and `engine_turned`, each in its metal's colour (`steel_polished` and `brass_polished` as they were).
- Every library id is stable.
- **Classes:** the steels, the aluminums, the brasses, the coppers, `cast_iron`, `chrome` and `gold_polished` are `metal`; the `plastic_*` ones `plastic` (General Plastic); the `filament_*` ones `fdm_plastic` (FDM Plastic); the `resin_*` ones `resin`; the `wood_*`, `plywood_*` and `panel_*` ones `wood` (`wood_oak`, `wood_walnut` and `wood_maple` included); the paints, `rubber`, the glasses and `emissive_white` `other`. An appearance of the design or a library without a `class` is `other`, as are those of the `.f3d`, `.FCStd` and `.ipt` imports.

## Appearances of faces

Faces of a body can have appearances of their own, which override the body's: a label area, a painted face, a rubber pad.

| Command | Fields | Result |
|---|---|---|
| `set_face_appearance` | `uid` (body), `faces` (topological names of faces of the body at the marker, `F2:side(c1[c4,c2])`), `appearance` (an id, or null: the faces show the body's again), or `expression` (as `set_body_appearance`'s, for the faces given; [Bindings](../topics/bindings-values-from-expressions.md)); `filament_material` (with `appearance`: the material the faces print in, or null for the body's again; [Filament materials of single faces](../topics/appearances-that-follow-a-features-faces.md#filament-materials-of-single-faces)) | undo step `Set Appearance of Face of Body1` / `Set Appearance of 2 Faces of Body1` / `Clear Appearance of Face of Body1` unless nothing changes; faces that are not there, names that are no face names and a name an appearance was assigned by that finds several faces now are refused |
| `clear_face_appearances` | `uid` | undo step `Clear Face Appearances of Body1` unless the body has none |

- A face appearance names its face as assigned (the canonical text of the name) and follows it as features' face references do: a later feature that changes the face keeps the name, all pieces of a split face (`#k`) keep it. When a change renames the face (a sketch edit after which a side face's segment ends on another curve: `F2:side(c1[c4,c2])` becomes `F2:side(c1[c4,c5])`), the name finds the face of the same feature and role whose key has the most curves in common with it (for a side face: the same curve), as a profile's region key does; the name kept is still the one assigned. A face that is gone finds nothing and its appearance is kept for when it comes back (undo).
- A renamed face is changed and cleared by either name, the one its appearance was assigned by (`face`) or the one it has now (`faces`): the one entry it shows changes or goes, with its filament material and its expression. Where the name assigned finds several faces (a sketch edit that cuts the side face in two), `set_face_appearance` refuses that name; one of the faces by the name it has now changes alone, and the others keep the appearance, listed by the names they have now.
- The wall of a hole that an ordinary feature cut into a sheet has two names ([Names after a sketch change](../topics/identities-and-names.md#names-after-a-sketch-change)). Its appearance is kept by the cut's own, `F5:side(c1)`, whichever name `set_face_appearance` is given, so `face` can differ from the name given; `faces` has the name the wall has at the marker. The appearance stays when a Sheet Cut comes, is suppressed or is deleted, and either name changes or clears it. The filament material, the print appearance, the print bed face, support regions and an appearance that follows the cut's faces (`set_feature_appearance`) find the wall the same way.
- The `bodies` query lists them per body as `face_appearances`: `[{"face" (as assigned), "appearance", "faces" (a name of each face it finds at the marker; empty when the face is gone)}]`, left out when there are none. Before them it lists the faces that keep the look of the body they came from (a Combine's `keep_appearances`, [Faces keeping tool appearances](../topics/faces-keeping-tool-appearances.md)), one entry per face with `"kept": true` and `from` (that body): no command sets or clears those, and a face with an appearance of its own is not among them.
- They recompute nothing. The design file keeps them with the body's other attributes: `"face_appearances": {"F2:side(c1[c4,c2])": "paint_red"}` (left out when there are none); copied designs rename the feature ids in the names. The comparison of versions lists them with the body.
- Imports and exports that carry face colours: [Faces coloured on their own in STEP and IGES files](../topics/import-and-export.md#colours-of-step-and-iges-files), [Faces coloured on their own in 3MF files](../topics/import-and-export.md#faces-coloured-on-their-own-in-3mf-files); printed in several filaments: [Face colours as filament painting](../topics/appearances.md#face-colours-as-filament-painting).

## Textures

An appearance's `texture` lays images on the body: a base colour image (PNG or JPEG) and the other maps of its set ([Texture map sets](../topics/appearances.md#texture-map-sets)), each an image file or an image embedded in the design file.

- **Where it lies:** projected in the body's coordinates by `projection`: `box` (the default) from the axis each point of the surface faces most, `planar` along Z; one repeat of the image is `size`, turned by `rotation` about the projection's axis. `uv` lays it by the body's own texture coordinates (a mesh body imported with them, as a glTF file's), once over 0 to 1 of each, without `size` and `rotation`; a body without them is projected as by `box`. `grain` lays it along each face's grain, each face from a plane of its own, the image's width along the face's longest side ([Built-in wood and panel textures](../topics/appearances.md#built-in-wood-and-panel-textures)). `rings` lays it around an axis, the body's grain direction (`set_body_grain`) or its Z ([Built-in metal finishes](../topics/appearances.md#built-in-metal-finishes)).
- **Files:** `path` is relative to the design file's folder or absolute; a texture without `data` and `embedded` reads its file again whenever the view renders.
- **Embedded:** `"data"` (base64 of a PNG or JPEG file, checked by its first bytes; at most 32 MB) embeds the image; `path` then names the file it came from. The `appearances` query lists an embedded texture with `"embedded": true` and `"image_sha256"` (the digest of the image file) instead of its data; that form sent back keeps the embedded image (`"embedded": true` without `data` keeps the image the appearance has, or that of `based_on` for a new one; refused when there is none), so the application changes a texture's size or rotation without sending the image again.
- **What draws it:** the rendered view draws it with all its maps, the shaded view its base colour image (by `uv` the base colour).
- The design file keeps the image in the texture's `data`; the comparison of versions shows `sha256 <digest>` for it. A file with shared images or embedded maps keeps each image once instead ([Texture map sets](../topics/appearances.md#texture-map-sets)).
- The `appearance_image` query (`id`, `map`) gives an embedded image: `data` (base64), `format` (`png`, `jpeg`) and `sha256` ([Queries](../topics/queries.md)).

## Texture map sets

A texture can be a full set of physically based maps, so that a design looks the same on another computer without the image files: besides the base colour image (the texture's own `path` and `data`), each of

| Map | Image |
|---|---|
| `normal` | a tangent-space normal map, OpenGL convention (green up) |
| `roughness` | roughness, grey 0 (mirror) to 1 |
| `metalness` | metalness, grey 0 (dielectric) to 1 (metal) |
| `occlusion` | ambient occlusion, grey 0 (occluded) to 1 |
| `displacement` | a grey height image: white stands `amount` mm above black |

is an optional object of the texture, `{"path", "data"}`, a PNG or JPEG file as the base colour's: `path` relative to the design file's folder or absolute, `data` (base64, at most 32 MB per image, each map one image) embeds it. The maps share the base colour's `size`, `rotation` and `projection`. A map left out of an `edit_appearance` texture is removed (the texture is replaced as a whole).

- **Channels:** a grey map (`roughness`, `metalness`, `occlusion`) may take its values from one colour channel of its image, `"channel": "red"`, `"green"` or `"blue"`, where an image packs several maps, as a glTF file's image of roughness (green) and metalness (blue), whose occlusion is red; without it the image's grey value counts.
- **Factors:** the `roughness` and `metalness` maps may scale their values by a `"factor"` from 0 to 1 (glTF's `roughnessFactor` and `metallicFactor`, which multiply its image's channels); without it the map's values count as they are. Another map with a factor, or a factor outside 0 to 1, is refused (`texture: normal: only the roughness and metalness maps take a factor`, `texture: roughness: the factor must be from 0 to 1, got 1.5`).
- **Displacement:** `{"path", "data", "amount"}`; `amount` is 0 to 100 mm, default 0.5 (left out of the listing and the file when not given). The rendered view shades it as a bump of the surface (the mesh is not moved, nothing is subdivided); the shaded view, the drawings and the exports (web, glTF, USDZ) leave it out. A 3MF or STL export with `print_textures` gives the bodies with a print appearance real relief from it ([Print appearances](../topics/print-appearances.md)). Another map with an `amount`, or an amount outside 0 to 100, is refused (`texture: occlusion: only the displacement map takes an amount`, `texture: displacement: the amount must be from 0 to 100 mm, got 150`), in a command and in a design file.
- **Tint:** the texture's `"tint"`, sRGB `[r, g, b]` each 0 to 1 (default white, the image as it is), multiplies the base colour image's colour in linear light, as glTF's `baseColorFactor` multiplies its `baseColorTexture`. So one grain set gives every wood: Cherry's images tinted dark brown are a walnut. `based_on` and the listed texture sent back keep it; a white tint is not kept. The appearance's `base_color` keeps its meaning (the colour without the image), and its `display_color` is the base colour times the tint in linear light. The rendered view, the shaded view, the web and glTF exports (as `baseColorFactor`) and the USDZ export (as the texture's `scale`) apply it. A component outside 0 to 1 is refused (`texture: tint: color components must be between 0 and 1, got [0.5, 1.5, 0.5]`). The design file keeps it, and the comparison of versions shows it.
- **No base colour image:** a texture may leave out `path` (and `data`) when one of its maps has an image; the `appearances` query and the design file then have no `path`. The rendered view draws the maps over the appearance's `base_color` (an occlusion map darkens it), the shaded view and the swatches show the base colour, the USDZ export writes the colour. A texture with no image at all is refused (`texture: it has no image: give the base color or another map an image, or remove the texture`): `"texture": null` removes it. So the Appearances window sets, replaces and removes each image of a set alone.
- **Embedding:** the application embeds the images of a set it takes from a texture source; a map given by `path` alone stays a file of the user's, read when the view renders.
- **Source:** `source` records where the set came from: `id` (the texture source: `polyhaven`, `folder`, …; letters, digits, `_`, `-`), `asset` (the asset's id in it), and optionally `resolution` (`2k`), `license` (an SPDX identifier, `CC0-1.0`) and `url` (the asset's web page, http or https). The model keeps and lists it; it never fetches anything.
- **Listing:** the `appearances` query lists each embedded map image as the base colour's, `{"path", "embedded": true, "image_sha256"}`, and `source` as given. That form sent back keeps the images. `"embedded": true` with `image_sha256` keeps the image of that digest the design embeds, also another appearance's (so a set is reused without sending its images again; refused when the design has none of that digest); without `image_sha256` it keeps the image of the same map of the texture it replaces (or of `based_on`).
- **`appearance_image`** takes `map` (`base_color`, the default, or a map above, `displacement` included) and gives that image; another name is refused with the maps it knows (`“height” is no map: base_color, normal, roughness, metalness, occlusion or displacement`).
- **One copy per image:** an image the design embeds already (the same SHA-256) is shared, not copied: in memory, in the states undo keeps, and in the design file. The file keeps a texture's embedded image in its `data` while no map image is embedded and no image is embedded twice; otherwise every embedded image is kept once in the top-level `"images": [{"sha256", "data"}]` (in the order of first use) and the textures and maps refer to it by `"image": "<sha256>"`. Opening checks each image (PNG or JPEG, at most 32 MB, its digest, listed once) and refuses a reference to an image that is not there.
- The comparison of versions shows each map's image as `sha256 <digest>`.

```json
{"cmd": "create_appearance", "id": "walnut_grain", "name": "Wood - Walnut (grain)",
 "based_on": "wood_cherry", "roughness": 0.45,
 "texture": {"path": "wood_cherry-color.jpg", "embedded": true, "projection": "grain", "size": [800, 800],
             "normal": {"path": "wood_cherry-normal.jpg", "embedded": true},
             "roughness": {"path": "wood_cherry-roughness.jpg", "embedded": true},
             "tint": [0.36, 0.24, 0.15]}}
```

(The texture as the `appearances` query lists `wood_cherry`'s, with the tint added: `"embedded": true` keeps `based_on`'s images.)

```json
{"cmd": "create_appearance", "name": "Oak veneer", "texture": {
  "path": "oak_diff_2k.jpg", "data": "/9j/4AAQ…", "size": [300, 300],
  "normal": {"path": "oak_nor_gl_2k.png", "data": "iVBORw0K…"},
  "roughness": {"path": "oak_rough_2k.png", "data": "iVBORw0K…"},
  "source": {"id": "polyhaven", "asset": "oak_veneer_01", "resolution": "2k",
             "license": "CC0-1.0", "url": "https://polyhaven.com/a/oak_veneer_01"}}}
```

## Built-in wood and panel textures

- **Shipped once, read at run time:** the images are files in the installation, not data inside the programs, so the application and `mitcad-cli` share one copy: `bin/textures` on Windows (beside the programs), `usr/share/mitcad/textures` in the AppImage, `Contents/Resources/textures` in the macOS bundle. Without the files the looks have no texture and show their colours.
- **Listed as embedded images:** the `appearances` query lists each image as `"embedded": true` with its `image_sha256`, as a design's embedded ones, `path` `<id>-color.jpg`, `<id>-normal.jpg`, `<id>-roughness.jpg`, and `source` `{"id": "mitcad", "asset": "<id>", "resolution": "1k", "license": "MIT"}`; `appearance_image` gives the bytes.
- **Real-world size, along the grain:** `projection` `grain`, one repeat `size` 800 × 800 mm for the woods, 1000 × 1000 mm for the plywoods' faces, 400 mm for chipboard and 600 mm for MDF and OSB. The images' grain runs along their width; `grain` lays the width along each face's longest side, so a panel's grain follows its length on its faces and long edges, whatever way the body lies; a short end takes its own longest side. The rule: u and v are the directions of the largest and the middle second moment of the face's area (exact per triangle, so the mesh does not change them), u's largest component positive, v turned so that u × v points out of the face; a face about as wide as long (the middle moment more than 0.9 of the largest) takes the longest of X, Y and Z seen in its plane (X first); a point p is at (p · u, p · v) mm, then turned by `rotation` and divided by `size` as in the other projections. The application follows the same rule; the USDZ export too.
- **Each body its own part of the images:** separate bodies of one look laid along the grain would show the same part of its images, so boards side by side would read as one. Each placed body adds an offset of its own to its points' grain coordinates: up to 10 m along u and along v, from its key, the body's uid with `@` and the path of the occurrence that places it (`F3.b0`, `F3.b0@O1/O4`), by 64-bit FNV-1a mixed by MurmurHash3's final step (the low 32 bits along u, the high along v). The offset depends on nothing else, so a body keeps its part when it is drawn again, moved or the design reopened; all its faces and all maps of the set take the same offset (faces in one plane still continue each other's image), and the repeat size, rotation and grain directions stay as the appearance gives them. The shaded view, the rendered view, the web and glTF exports and the USDZ export (each placement its own texture coordinates) use the same offset.
- **The colour:** each base colour image's mean in linear light is the appearance's colour, which is the shaded view's colour without a texture, the colour of exports and drawings, and `display_color`.
- **In designs:** a library appearance is never saved in a design, so a design that uses one of these ids shows the textures, its file unchanged; a design's own appearance keeps what it has. A copy (`create_appearance` with `based_on` one of them) takes the set and embeds its three images in the design file, once each.

## Built-in metal finishes

Steel, aluminum, brass and copper have the finishes Polished, Bead Blasted, Milled, Turned and Engine Turned. Polished is plain values. The others have a normal and a roughness map, which the four metals share, and Milled, Turned and Engine Turned a base colour image per metal, its mean in linear light the look's colour.

| Finish | `projection` | `size` (mm) | `roughness` |
|---|---|---|---|
| `polished` | no texture |  | 0.12 (`brass_polished` 0.15) |
| `bead_blasted` | `box` | 20 x 20 | 0.6 |
| `milled` | `grain` | 60 x 60 | 0.32 |
| `turned` | `rings` | 40 x 12 | 0.26 |
| `engine_turned` | `rings` | 16 x 16 | 0.24 |

- **The images** are MitCad's own: the model makes them from noise with fixed seeds when it first builds the library, as small PNG images, so no files are shipped for them. They are listed as embedded images, `path` `<id>-color.png`, `<finish>-normal.png` and `<finish>-roughness.png`, `source` `{"id": "mitcad", "asset": "<id>", "license": "MIT"}`; a design that uses one saves its id only, as with the woods.
- **Around an axis** (`rings`): the image's width runs round the axis, its height along a cylinder's side and outward from the middle on a flat end. The axis' direction is the body's grain direction, else its Z axis. A direction names no place, so each face finds its middle: a round face the point its normals pass by, a face that faces along the axis the middle of its area, or that of a round face within a tenth of its reach. A face that is neither takes the image straight, across the axis. u is the angle times the face's largest radius, changed so that whole repeats go round; v is the way along the face's outline in mm. The triangles are halved where a straight line between their corners would miss the rings by more than a two hundredth of the image. The application follows the same rule, as do the USDZ export and `print_textures`. No grain offset is added.
- **Offered by the materials:** a built-in or a dataset material whose look is one of a metal's looks lists the metal's others in its `appearances`, its default unchanged.

## Face colours as filament painting

A body whose faces carry colours of their own (Print Regions' paint mode, any face appearance) and that is sent as a print project (`export` of a 3MF with `dialect`, the body with a material or anything else chosen, [delivery](../topics/print-jobs-geometry-only-or-a-print-project.md)) prints in several filaments without being split ([Faces coloured on their own in 3MF files](../topics/import-and-export.md#faces-coloured-on-their-own-in-3mf-files), [Print Regions](../topics/print-regions-print_regions.md)):

- **Slots.** Each distinct face colour (to the byte, for the Bambu family also its alpha when it is [kept with one](../topics/translucent-filament-colours.md); in the order the body's triangles first use them; with a face's own filament material, each colour and material, [Filament materials of single faces](../topics/appearances-that-follow-a-features-faces.md#filament-materials-of-single-faces)) gets a filament slot: the body's (or the face's own) material in the face's colour (its `filament_colour`; the appearance the face has), as a body of that material and appearance prints, so the project's filament lists and the purge table take it as any slot. A slot of the same material in the same colour is shared (another body's painted face, a split's piece of that material and colour). The slots follow the parts' own; the parts keep theirs (`extruder` in the project's object settings). A face in the body's own colour adds none, and its triangles stay unpainted on the body's slot.
- **Painting.** Each triangle of such a face carries the slicer's code of a whole triangle in its slot (state = slot, 1 the first): the Bambu Studio family (`bambu_studio`, `orcaslicer`, `qidi_studio`) as `paint_color`, PrusaSlicer (`prusaslicer`) as `slic3rpe:mmu_segmentation`, beside the triangle's core colour (`pid`, `p1`), which stays for slicers that read those, and beside the support painting of [Support Regions](../topics/support-regions-support_regions.md) on the same triangle. The code is the slicers' text for a triangle painted whole, not divided into smaller ones, the one Support Regions writes (Bambu Studio and OrcaSlicer read `paint_color` from every triangle of a model part): slot 1 is `4`, 2 `8`, 3 `0C`, 4 `1C`, up to slot 16. A face colour whose slot comes after 16 (more filaments than the slicers paint) stays unpainted on the body's slot, and `warnings` says so.
- **The answer.** `filaments` lists each part's slot, then the painted slots no part has (a body painted blue and red: `[1, 2, 3]`, the body's, blue, red); each painted part's entry of `printed` has `painted`, its faces' slots in their order. The warning that the printer has fewer filament slots than the parts print with counts the painted slots.
- **Geometry only.** A body without a material (nothing chosen) goes as geometry only, its core colours on its triangles and no painting; `warnings` says that the faces print in one filament and that a material for the body sends a print project that prints each colour with a filament of its own.
- **Not painted:** Cura's dialect (its extruders per part), a plain 3MF (no dialect), bodies without face colours, split-mode Print Regions (bodies of their own, each its slot) and OBJ.

The slicers' reading of the codes is not checked by MitCad's tests (no slicer runs here).
