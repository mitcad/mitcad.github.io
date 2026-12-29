# `properties`

Gives the physical properties of bodies or components: volume, area, mass, center of mass and moments of inertia, from their materials' densities or from densities given.

A query of [Physical Properties](../topics/physical-properties.md). Asked as `{"query": "properties", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  | `all` | no | (default all) |
| `components` |  |  |  |  | ([Placed bodies, boxes and topology](../topics/physical-properties.md#placed-bodies-boxes-and-topology)) |
| `density` |  |  |  |  |  |
| `densities` | value | g/cm³ |  |  | {uid: g/cm³} |
| `temperature` |  |  |  |  | (`C` or `F`, the preferred unit when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "bodies": [
    "F2.b0"
  ],
  "query": "properties"
}
```

## Result

`bodies`, one entry per placement of a body: `uid`, `name`, `occurrence` (a body of a component), `material`, `density`, `no_material`: true when no material is set for it anywhere (the built-in default gives `material`, `density` and `mass`), `component`, `component_name` and `component_bodies` (the body's component, its name and its own body count; not for the root's bodies), `path` (the occurrence path by uids, `O1/O4`; not for the root's bodies), `part` (a placed part's body: its definition with the values and the body's index as text, the same for equal parts), `volume`, `area`, `mass`, `center_of_mass` (design coordinates), `inertia` (3 × 3, at the centre of mass, along the design's axes), `principal_moments`, `principal_axes`, `bbox` {`min`, `max`, `size`} along the design's axes, `faces`, `edges`, `vertices`, `material_properties` and `material_properties_by_units` (a body with a material, [Units, decimals and material values](../topics/physical-properties.md#units-decimals-and-material-values)); `total`: `volume`, `area`, `mass`, `center_of_mass`, `inertia`, `bbox`, `faces`, `edges`, `vertices`; with `components` also `components`: `uid`, `name`, `occurrence`; `units`, and `decimals` and `thousands_separator` when the design sets them

## Also described in

- [Queries](../topics/queries.md)
- [Properties](../topics/properties.md)
- [Properties › Property value formats](../topics/properties.md#property-value-formats)
- [Physical Properties in metric or imperial units](../topics/physical-properties-in-metric-or-imperial-units.md)
- [Measure](../topics/measure.md)
- [Physical Properties › Placed bodies, boxes and topology](../topics/physical-properties.md#placed-bodies-boxes-and-topology)
- [Physical Properties › Units, decimals and material values](../topics/physical-properties.md#units-decimals-and-material-values)
- [Physical Properties › Volume, Area and Mass of a component](../topics/physical-properties.md#volume-area-and-mass-of-a-component)
- [Physical Properties › How volumes and areas are computed](../topics/physical-properties.md#how-volumes-and-areas-are-computed)
- [Center of Mass](../topics/center-of-mass.md)
- [Section Analysis › Section Analysis past every body](../topics/section-analysis.md#section-analysis-past-every-body)
- [Mass property overrides](../topics/mass-property-overrides.md)
- [Wing Structure: ribs and spars made to a wing › Bodies, components and materials](../topics/wing-structure-ribs-and-spars-made-to-a-wing.md#bodies-components-and-materials)
- [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries)
- [Component libraries › The parts list](../topics/component-libraries.md#the-parts-list)
- [Drawings in the design › A sheet's setup](../topics/drawings-in-the-design.md#a-sheets-setup)
- [Drawing templates and revisions › Import Template…: a template read from a file](../topics/drawing-templates-and-revisions.md#import-template-a-template-read-from-a-file)
- [Tables on drawing views](../topics/tables-on-drawing-views.md)
- [Sheets and title blocks › `edit_drawing_sheet`](../topics/sheets-and-title-blocks.md#edit_drawing_sheet)
- [Sheets and title blocks › `edit_drawing_title_block`](../topics/sheets-and-title-blocks.md#edit_drawing_title_block)
