# `drafting_layers`

Lists a drawing's 2D drafting layers with their colors, line types, line weights, transparency, states and entity counts, the current layer, the saved layer states, the loaded and loadable line types, the standard line weights and the line display; for a viewport also its own frozen layers.

A query of [2D drafting › Layers, line types and the Properties palette › `drafting_layers`](../topics/2d-drafting.md#drafting_layers). Asked as `{"query": "drafting_layers", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "query": "drafting_layers",
  "view": 3
}
```

## In the reference

```json
{"query": "drafting_layers", "drawing": "D1", "view": 3}
```

- `layers` (layer `0` first, then by name): `handle`, `name`, `color`, `color_name` (`Red` … `White`, `Color 30`, `#rrggbb`), `rgb`, `linetype` (its name), `lineweight`, `lineweight_name` (`0.35 mm`, `Default`), `on`, `frozen`, `locked`, `plot`, `description`, `current`; with `view` (a model space viewport) also `viewport_frozen`.
- `current` (its name), `isolated`, `previous` (Layer Previous steps), `linetypes` (`handle`, `name`, `description`, `pattern`, `elements`: a complex line type's shapes and texts), `library` (the library's names not loaded), `lineweights` (-3 and the 24 standard weights), `ltscale`, `celtscale`, `lineweights_shown`.

## Also described in

- [2D drafting › Layers, line types and the Properties palette › `drafting_load_linetype`](../topics/2d-drafting.md#drafting_load_linetype)
- [2D drafting: defaults of new entities](../topics/2d-drafting-defaults-of-new-entities.md)
