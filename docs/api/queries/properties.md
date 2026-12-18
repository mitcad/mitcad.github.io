# `properties`

Gives the physical properties of bodies or components: volume, area, mass, center of mass and moments of inertia, from their materials' densities or from densities given.

A query of [Queries › Analysis queries](../topics/queries.md#analysis-queries). Asked as `{"query": "properties", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  | `all` | no | (default all) |
| `components` |  |  |  |  | ([Physical Properties' extent](../topics/queries.md#physical-properties-extent)) |
| `density` |  |  |  |  |  |
| `densities` | value | g/cm³ |  |  | {uid: g/cm³} |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`bodies`, one entry per placement of a body ([placed bodies](../topics/queries.md#physical-properties-extent)): `uid`, `name`, `occurrence` (a body of a component), `material`, `density`, `no_material`: true when no material is set for it anywhere (the built-in default gives `material`, `density` and `mass`), `component`, `component_name` and `component_bodies` (the body's component, its name and its own body count; not for the root's bodies), `path` (the occurrence path by uids, `O1/O4`; not for the root's bodies), `part` (a placed part's body: its definition with the values and the body's index as text, the same for equal parts), `volume`, `area`, `mass`, `center_of_mass` (design coordinates), `inertia` (3 × 3, at the centre of mass, along the design's axes), `principal_moments`, `principal_axes`, `bbox` {`min`, `max`, `size`} along the design's axes, `faces`, `edges`, `vertices`; `total`: `volume`, `area`, `mass`, `center_of_mass`, `inertia`, `bbox`, `faces`, `edges`, `vertices`; with `components` also `components`: `uid`, `name`, `occurrence`

## Also described in

- [Queries](../topics/queries.md)
- [Queries › Analysis queries](../topics/queries.md#analysis-queries)
- [Queries › Physical Properties' extent](../topics/queries.md#physical-properties-extent)
- [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries)
- [Import and export › .rvt import](../topics/import-and-export.md#rvt-import)
- [Property value formats](../topics/property-value-formats.md)
- [An assembly's Volume, Area and Mass as totals of its components](../topics/an-assemblys-volume-area-and-mass-as-totals-of-its-components.md)
- [Decimals of physical properties](../topics/decimals-of-physical-properties.md)
- [Bill of Materials editing](../topics/bill-of-materials-editing.md)
- [Import Template…: a drawing template read from a file](../topics/import-template-a-drawing-template-read-from-a-file.md)
- [Title block fields: align, label height, template properties](../topics/title-block-fields-align-label-height-template-properties.md)
- [Component libraries › Library parts](../topics/component-libraries.md#library-parts)
- [Properties](../topics/properties.md)
- [Materials](../topics/materials.md)
- [Tables on drawing views](../topics/tables-on-drawing-views.md)
- [Center of Mass](../topics/center-of-mass.md)
- [Read-only BOM grouping](../topics/read-only-bom-grouping.md)
- [How volumes and areas are computed](../topics/how-volumes-and-areas-are-computed.md)
- [Material properties](../topics/material-properties.md)
- [Bill of Materials kinds and the Sheet Metal list](../topics/bill-of-materials-kinds-and-the-sheet-metal-list.md)
