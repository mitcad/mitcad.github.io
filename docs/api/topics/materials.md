# Materials

What bodies are made of. A material is an object:

| Field | Meaning |
|---|---|
| `id` | letters, digits, `_`, `-`, and `/` between parts (`<vendor>/<product>`) |
| `name` | unique among the materials the design shows |
| `density` | g/cm³ |
| `appearance`, `appearances` | the default appearance a body gets with it (an id of the [appearances](../topics/appearances.md)) and the others it offers, in order ([A body's appearance and its material](../topics/materials.md#a-bodys-appearance-and-its-material)) |
| `class` | `metal`, `plastic`, `fdm_plastic`, `resin`, `wood` or `other` ([Material classes](../topics/materials.md#material-classes)) |
| `filament` | values of the `Print Filament` set of the [print key map](../topics/print-settings-key-map.md) by key: `filament_type`, `temperature`, `bed_temperature`, …; no `filament_colour`, which is its appearance's ([A filament's colour is its appearance](../topics/a-filaments-colour-is-its-appearance.md)); the density is the material's own, not a `filament_density`. A key that names a slicer's own preset, `filament_settings_id`, holds `{"<slicer id>": "<name>", ...}`: the slicer's filament preset the material is based on, which a 3MF export writes as the filament's preset and as the preset it inherits from (in `inherits_group` for the Bambu Studio family, in PrusaSlicer's `inherits_cummulative`; an imported user preset inherits from its system preset instead, [A user preset's system preset](../topics/a-user-presets-system-preset.md)); a material without one is written under its own name, inheriting from nothing |
| `slicer` | a slicer's filament settings the key map does not have, by slicer id: its keys as text, written back only to that slicer ([Print profiles](../topics/print-profiles.md)) |
| `variants` | `[{"printer", "nozzle", "filament", "slicer"}]`: its values for other printers and nozzles, each only what differs from the material's own ([A filament's variants](../topics/a-filaments-variants.md)) |
| `properties`, `reference` | mechanical and thermal values and where they came from ([Material properties](../topics/material-properties.md)) |
| `sheet_process` | `metal`, `board` or `laser_sheet`: how a sheet of it is cut ([Sheet process profiles](../topics/sheet-process-profiles.md)) |
| `machining` | `{"group", "numbers"}`: how it is machined ([What a material cuts like](../topics/what-a-material-cuts-like.md)); left out: it has no cutting values |
| `based_on` | the material it was made from |
| `version`, `origin` | its version in its library, and `{"library", "id", "version"}`: where the design's copy came from (a library's or an import's; [Print profiles](../topics/print-profiles.md)) |

| Command | Fields | Result |
|---|---|---|
| `create_material` | `id` (the next free `custom<n>` when left out), `name` (`Material 1`, `Material 2`, ... when left out, never `New …`; a copy `<its source's name> (copy)`, `(copy 2)`, ..., a copy of a copy counted on from its source's name; free among the design's and the libraries' names), `density`, `appearance`, `appearances`, `filament`, `slicer`, `variants`, `class` (stored on the material, but `plastic` for `fdm_plastic` when the material has print settings, which make it an FDM plastic anyway; left out, a copy keeps its source's class and a new one is stored as worked out, see `library_items`; a new `wood` one without `appearance` or `appearances` gets the class's look, `wood_oak`), `sheet_process`, `based_on` (a material whose fields it starts from, by id, or a library's item `{library, id}`: Duplicate, with the appearances it carries; 1 g/cm³ and nothing else without it), `version`, `origin`, `machining`, `properties`, `reference`, `dataset` (an entry of the [material dataset](../topics/material-properties.md); not with `based_on`), `library` (`user` or `project`: made as a new item file of that library, [Items where they live](../topics/print-profiles.md)), `project` | `id`; undo step `Create Material Acme PETG` (with a library item's appearances, one step). With `library`: `id`, `library`, `version` (1), `path`, the file's undo step; `version` and `origin` refused |
| `edit_material` | `id`, and the fields that change: `name`, `density`, `appearance` (null: none), `appearances`, `filament` (its keys are set, a key with null removed), `slicer` (a slicer's own keys by slicer id, a key with null removed), `variants` (every variant, in the place of those it has), `variant` (one: `{"printer", "nozzle", "filament"}` sets its values, a key with null removed, and makes it when the material has none of that printer and nozzle; `{"printer", "nozzle", "remove": true}` removes it), `class`, `sheet_process` (null takes it away), `version`, `origin`, `machining`, `properties`, `reference`; `library`, `project` (that library's item: the change applied key by key on its newest version and the design's copies) | undo step `Edit Material Acme PETG` unless nothing changes; a built-in one is refused (`create_material` with `based_on`, or with its id, makes one the design can change); `dataset` is refused. With `library`: `version` (the library's new one; the old one when nothing changed), `path`, one undo step for the file and the design's copies; `version` and `origin` refused |
| `delete_material` | `id`; `library`, `project` (that library's item file) | `bodies` and `components` that named it: they use the built-in of the same id when the deleted one took its place, else none of their own; its hand-set purge volumes go with it ([Purge volumes](../topics/purge-volumes.md)); undo step `Delete Material Acme PETG`. With `library`: `path` (removed), `kept` (the design's copies that stay, its own unsaved items from then on: those bodies or components use), `removed` (unused copies taken out); one undo step with the file |
| `set_component_material` | `component` (uid, `C0` the root, or name), `material` (an id, or null: none of its own), `appearance_id` (one of the material's appearances for the component's bodies without one of their own; left out: the material's default; refused without a material), `library` (`base`, `user`, `project`: `material` is that library's item), `project` | `{}`; undo step `Set Default Material of Arm` unless nothing changes; a library's item is copied in first (or the design's copy of it reused) in the same step |
| `set_body_material` | `uid`, `material` (a built-in id below or one of the design's materials; with `library` that library's item; null: none of its own), `appearance` (`replace`: the material's appearance becomes the body's; `keep`: the body keeps its own; left out: replace unless the body's appearance was set by hand), or `appearance_id` (instead of `appearance`, refused together: the appearance for the body, one the material offers or one that joins its list), `library` (`base`, `user`, `project`), `project`, or `expression` (a text: a material id, else the name of one material; [Bindings](../topics/bindings-values-from-expressions.md)) | `{}`; undo step `Set Material of Body1` (material, appearance and the material's grown list together; a library's item copied in, or the design's copy of it reused, in the same step); nothing recomputed; the body must exist at the marker |

| Query | Fields | Result |
|---|---|---|
| `materials` |  | the built-in materials the design does not replace, in their order, then the design's: the fields above, `built_in`, `replaces_built_in` (a design's material with a built-in's id), `class` (its own or worked out, as in `library_items`), `class_fixed` (true when print settings make it an FDM plastic), `display_color` (its appearance's), `appearances` (every one it offers, its default first; the default alone without a list, none without an appearance), `bodies` (uids of bodies that name it), `components` (whose default it is) and `component_appearances` (`{"C2": "plastic_black"}`: the components that chose one of its appearances) |
| `body_material` | `body`, `occurrence` (the path that places it, `O1/O4` or names) | the material's fields and `source`: `body` (with `made_from`, the body whose material it is, when the body takes the material of the body it was made from), `component` (with `component`, whose default it is) or `default` (the built-in default's fields, steel, which stands for a density only: the body has no material; with `print_material`, `id` and `name` of what a slicer gets meanwhile: the print default `pla`); `appearance_set_by_hand`; for a material with variants `variant` (as `print_settings`' `filament` gives it, null: the base) |
| `material_conflicts` | `bodies`, `material` (null: their components' default) | `bodies`: `{uid, name, appearance}` of those whose appearance was set by hand and would change: the new material does not offer it |

- **The design's materials** are kept in the design file. One with a built-in's id takes that built-in's place in the design (a library's copy of `pla` with its filament values); deleting it brings the built-in back.
- **The design file** keeps the design's materials as `"materials": [{"id", "name", "density", "appearance", "appearances", "filament", "slicer", "variants", "based_on", "class", "version", "origin", …}]` (fields left out when not set) and the components' defaults as `"component_materials": [{"component", "material", "appearance"}]`, both left out when there are none (a file without them has none); a body's `"material"` may name either. Copies of components into another design bring the materials their bodies and components name (a different one of the same id gets another id, `<id>_1`) and the components' defaults; a BUILD part brings a material of its library design. The comparison of versions lists the design's materials by id and a component's default material with the component.
- **Libraries:** the commands with `library` read and write folders (class file IO); the base library (`mitcad`) is read-only. Through MCP they run only when the user allows agents the print libraries ([Print profiles](../topics/print-profiles.md), *Items where they live*).
- The commands are undo steps that recompute nothing.

## Built-in materials

| Id | Name | Density (g/cm³) | Appearance |
|---|---|---|---|
| `steel` |  | 7.85 | `steel_satin` |
| `stainless_steel` |  |  | `steel_polished` |
| `cast_iron` |  |  | `cast_iron` |
| `aluminum` |  |  | `aluminum_anodized` |
| `copper` |  |  | `copper` |
| `brass` |  |  | `brass_polished` |
| `titanium` |  | 4.43 | `steel_satin` |
| `abs` |  |  | `plastic_black` |
| `pla` | PLA Plastic |  | `plastic_white` |
| `nylon` |  |  | `plastic_white` |
| `polycarbonate` |  |  | `plastic_clear` |
| `glass` |  |  | `glass_clear` |
| `water` |  |  | none |
| `resin_standard` | Resin - Standard | 1.15 | `resin_grey` |
| `steel_1040` | Steel 1040 | 7.845 | `steel_satin` |
| `steel_4140` | Alloy Steel 4140 | 7.85 | `steel_satin` |
| `stainless_316` | Stainless Steel 316 | 8.0 | `steel_polished` |
| `aluminum_7075` | Aluminum 7075 | 2.81 | `aluminum_anodized` |
| `pom` | POM | 1.41 | `plastic_white` |
| `carbon_fiber` | Carbon Fiber (a laminate) | 1.6 | `plastic_black` |
| `wood_balsa` | Wood - Balsa | 0.16 | `wood_birch` |
| `wood_spruce` | Wood - Spruce | 0.45 | `wood_pine` |

The appearance is the default. The metals whose look is a steel's, `aluminum_anodized`, `brass_polished` or `copper` offer that metal's other looks beside it ([Built-in metal finishes](../topics/appearances.md#built-in-metal-finishes)), so `brass` lists `brass_polished`, `brass_bead_blasted`, `brass_milled`, `brass_turned` and `brass_engine_turned`.

. Each has the `properties` and the `reference` of an entry: `steel` ASTM A36's (`carbonsteel/astm_a36/default`), `stainless_steel` AISI 304's, `cast_iron` gray iron G2500's, `aluminum` 6061-T6's, `titanium` Ti-6Al-4V's (its density too) and the plastics the dataset's printing materials'; `steel_4140`, `stainless_316` and `aluminum_7075` AISI 4140's (annealed), AISI 316's and 7075-T6's; `copper`, `brass`, `glass`, `water`, `resin_standard`, `steel_1040`, `pom`, `carbon_fiber`, `wood_balsa` and `wood_spruce` (typical densities) MitCad's own entries of their ids (values from public sources). A value no source gives is not given (material-files.md, "The built-in materials' values"). The plastics have a `filament_type` (`ABS`, `PLA`, `PA`, `PC`), which makes them FDM plastics. Their ids hold `_`, which no library item's id (a slug of its name) and no design's own (`custom1`) does; a design's own material of one of their names (made from the dataset) opens unchanged and keeps changing under its name, while a new one of such a name is refused as for any built-in one.

## Material classes

`metal`, `plastic` (General Plastic: moulded, cast, machined or sheet plastic; the id `plastic` and its group `plastics`), `fdm_plastic` (FDM Plastic, the filaments), `resin` (the photopolymer resins of resin printers), `wood` (solid wood and wood-based panels) and `other`, listed in that order.

- A material with print settings (`filament` values, `slicer` keys or `variants`) is an FDM plastic whatever class it stores (a filament stores `plastic` or none), worked out when read: the file is not rewritten, and a filament made or edited keeps `plastic`.
- `fdm_plastic` and `resin` are written only when chosen (for a material without print settings, `fdm_plastic`).
- A MitCad that does not know a class value refuses a design or library file with a material of that class.

## What a body is made of

- **The material:** its own material, else the default material of the nearest component up the occurrence path that places it (its own component first), else the root's, else steel. Without a path (a body's mass in `properties`, `print_estimate`, the computed `Material` property) the body's own component and the root count.
- **That last steel is no body's material:** Physical Properties (`properties`), the computed properties, the Center of Mass marker, the parts list's and drawing tables' material columns and a drawing's title block (MATERIAL, MASS) say a body without a material has none (`No material`, or nothing) and give it no mass, nor its component or the total while it has such a body; the marker leaves it out and says how many it left out. Only print analysis gives such a body the print default, `pla` ([Print profiles](../topics/print-profiles.md)).
- **A body made from another body** (a pattern's or a mirror's copy, a split's piece) takes, until it gets one of its own, the material and the appearance of the body it was made from, live ([Material and appearance of new bodies](../topics/bodies.md#material-and-appearance-of-new-bodies)); `set_body_material` with no material and the material's appearance (`replace`, or left out on an appearance not set by hand) on such a body clears its appearance too, so that it takes its source's material and look again.
- **A part placed from a library** is made of its library's material, as it shows its library's appearance: the material the source design's shown bodies all name, else the one the `material` block of its library's `build` block names for the part's row: a timber member's species (`Spruce`, the block's 450 kg/m³ as 0.45 g/cm³, class Wood), a sheet's or metal part's product (`Steel, galvanised`), or both (`Plywood - spruce`). That material is the design's own, its `reference` the library, found again by name and density for every part that names it (a design or built-in material of that name and density is used instead; a block gives no strengths, so not a design material with property values that came from elsewhere, another component's for example); a block with a density only is the built-in material of that density, if one has it. BUILD gives it when it places, connects or edits a part (a member's row changed takes the new row's, a material set by hand stays), and a design opened gives it to every body of a library part without a material of its own. The cut list and the parts list use the same material.
- A linked design's bodies are made of what the source design makes them of ([Materials of inserted components](../topics/component-libraries.md#materials-of-inserted-components)); [Material targets](../topics/materials.md#material-targets) tells which assignments would override it.

## A body's appearance and its material

- **Replace or keep:** setting a body's material sets its appearance to the material's (`appearance: "replace"`), keeps the body's (`"keep"`), or, left out, replaces it unless the body's appearance was set by hand. Replacing keeps the body's appearance when the new material offers it, else gives the material's default. `appearance_id` gives the body one appearance of the material (Material ▸ PLA Basic ▸ Black).
- **Set by hand:** a body's appearance is set by hand when it has one and the material it is made of does not offer it. The `bodies` and `body_material` queries mark such a body `appearance_set_by_hand`; the application asks before replacing one (`material_conflicts`). A component's default material does not change its bodies' appearances.
- **A material's appearances:** a material keeps its default `appearance` and `appearances`, the others it offers in order. `appearances` in `create_material` and `edit_material` is every appearance it offers in order, in the place of its list: the default stays when it is among them, else the first is the default (none for an empty list); each must exist. `appearance` alone makes one of the list the default (the old default staying in the list), or replaces the default with another one; with `appearances` too, it is the default and the list keeps the others. `library_items` gives a material row's `appearances` too.
- **Outside the list:** an appearance a body gets outside the list of the design's material it is made of joins that list, in the same undo step: `set_body_appearance` (the Appearance command; not an `expression`), `set_body_material` and `set_component_material` with an `appearance_id`. A built-in material cannot change in a design: its list stays, and the body's appearance counts as set by hand. The model's own `set_body_appearance` (imports) adds nothing.
- **A component's appearance:** `set_component_material`'s `appearance_id` is the appearance that its bodies without one of their own show and print with; the design file keeps it in the component's `component_materials` entry (`appearance`). A copy of the component (`paste_new`, `make_unique`) keeps the default material and this appearance, also when `paste_new` copies it as its bodies (a linked component, one made from bodies).
- **No colour of its own:** a material keeps no `filament_colour`; a colour given to `create_material` or `edit_material` (or coming from a file, a library item or an import) becomes an appearance of its list (rules: [A filament's colour is its appearance](../topics/a-filaments-colour-is-its-appearance.md)).

## Material targets

The `material_targets` query says what a Material pick on a component, or on some bodies, changes. The application's Material menus of a component assign the component's bodies with it, ask first when they differ, and send a linked design's materials to its source under the Assembly policy ("Material on a component's bodies"). Nothing changes.

| Query | Fields | Answer |
|---|---|---|
| `material_targets` | `component` (a uid) or `bodies` (uids) | `{component, default, source_edits, bodies, shared, mixed, bindings, overrides, source_link}` |

- `component`: the bodies the component owns directly at the marker, in the order of their uids: hidden bodies too, each once however many times the component is placed, never the bodies of its child components, and not a linked design's envelope body. A component with no bodies of its own has none. `bodies`: those bodies, each once (after the component's when both are given).
- `default`: the component's own default material (`set_component_material`), null without one or for `bodies`.
- `source_edits`: the root follows the Assembly preset (`policy`'s `preset` `assembly`): a linked design's materials are edited in that design (Edit in Place, Open Linked Design), not overridden here.
- Each of `bodies`: `uid`, `name`, `component`, `visible`, `material` (what it is made of as the `body_material` query finds it, null when nothing names one: never the built-in default), `material_name`, `source` (`body`, `component` or `default`, as `body_material`'s), `own` (its own assignment, null without), `expression` (its material binding, null without). A body a linked design makes (a component linked from a file, or a component of such a design linked with its components; not a library part) has `linked` (that linked component), `given` and `given_name` (the material the design gives it when the link was last read, null for none) and `override` (a material set on it here, or a binding, that differs from what the design gives: kept by Update Link).
- `shared`: the material every body is made of when they agree (null when none names one or they differ); `mixed`: they differ; `bindings`: how many have a material binding; `overrides`: how many linked bodies override their source; `source_link`: the first linked component among them (null for none).

```json
{"query": "material_targets", "component": "C2"}
```

```json
{"component": "C2", "default": null, "source_edits": false,
 "bodies": [{"uid": "F4.b0", "name": "Body1", "component": "C2", "visible": true,
             "material": "pla", "material_name": "PLA", "source": "body",
             "own": "pla", "expression": null},
            {"uid": "F5.b0", "name": "Body2", "component": "C2", "visible": false,
             "material": "aluminum", "material_name": "Aluminum", "source": "body",
             "own": "aluminum", "expression": "'aluminum'"}],
 "shared": null, "mixed": true, "bindings": 1, "overrides": 0, "source_link": null}
```

A Material pick on such a component is the bodies' `set_body_material` commands as one undo step (the application's `merge_undo`); Undo brings back every earlier assignment and binding. The component's default stays as it was. A drawing of the component names the materials of the bodies its views show in the MATERIAL field and `{material}` (`drawing`'s title fields), so it follows the pick without retyping; a `Material` property stays the field's override.
