# `instances`

Lists the bodies as the design places them: each body once for every occurrence that places it, with its occurrence path and transform.

A query of [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries). Asked as `{"query": "instances", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `properties` | boolean |  | `false` | no | (default false) |
| `hidden` | boolean |  | `false` | no | (default false: hidden placements are left out) |
| `shown` | boolean |  | `false` | no | (default false: only the placements the view shows, visible and, while something is isolated, in the isolation; not with `hidden`) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "properties": true,
  "query": "instances"
}
```

## Result

the bodies as placed: `path` (occurrence uids), `occurrence` (path name, empty for the root's), `component`, `component_name`, `body`, `name`, `visible`, `transform` (4x4); a piece of a machined occurrence also `machined_from` ([Assembly cuts](../topics/assembly-cuts.md)); with `properties` the placed body's `volume`, `area`, `center`, `bbox` (`min`, `max`)

## Also described in

- [Queries](../topics/queries.md)
- [Preview](../topics/preview.md)
- [Sketch commands › Sketch blocks](../topics/sketch-commands.md#sketch-blocks)
- [Sketch queries](../topics/sketch-queries.md)
- [Where a sketch edit shows the components](../topics/where-a-sketch-edit-shows-the-components.md)
- [Body geometry in a sketch's plane](../topics/body-geometry-in-a-sketchs-plane.md)
- [Physical Properties › How volumes and areas are computed](../topics/physical-properties.md#how-volumes-and-areas-are-computed)
- [Feature definitions › Patterns › pattern_at_points](../topics/feature-definitions.md#pattern_at_points)
- [Wing Structure: ribs and spars made to a wing › Bodies, components and materials](../topics/wing-structure-ribs-and-spars-made-to-a-wing.md#bodies-components-and-materials)
- [Components and occurrences](../topics/components-and-occurrences.md)
- [Folders and order of occurrences › The order of occurrences among their siblings](../topics/folders-and-order-of-occurrences.md#the-order-of-occurrences-among-their-siblings)
- [Assembly cuts](../topics/assembly-cuts.md)
- [Flexible subassemblies › Where the occurrences inside a flexible occurrence are](../topics/flexible-subassemblies.md#where-the-occurrences-inside-a-flexible-occurrence-are)
- [Annotations › `annotations`](../topics/annotations.md#annotations-1)
- [Import and export › STEP assemblies as components](../topics/import-and-export.md#step-assemblies-as-components)
- [Import and export › Design files of other formats as components](../topics/import-and-export.md#design-files-of-other-formats-as-components)
- [Import and export › Export of the visible bodies](../topics/import-and-export.md#export-of-the-visible-bodies)
- [Import and export › IFC import](../topics/import-and-export.md#ifc-import)
- [Visibility and display › View › Show of the whole design](../topics/visibility-and-display.md#view--show-of-the-whole-design)
- [Visibility and display › The eyes of a component's folders](../topics/visibility-and-display.md#the-eyes-of-a-components-folders)
