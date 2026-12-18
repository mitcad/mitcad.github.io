# `instances`

Lists the bodies as the design places them: each body once for every occurrence that places it, with its occurrence path and transform.

A query of [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries). Asked as `{"query": "instances", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `properties` |  |  |  |  |  |
| `hidden` | boolean |  | `false` | no | (default false) |
| `shown` | boolean |  | `false` | no | (default false: only the placements the view shows, visible and, while something is isolated, in the isolation, not with `hidden`) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

the bodies as placed: `path` (occurrence uids), `occurrence` (path name, empty for the root's), `component`, `component_name`, `body`, `name`, `visible`, `transform` (4x4); with `properties` the placed body's `volume`, `area`, `center`, `bbox`

## Also described in

- [Commands › Visibility and display › Transparent bodies and occurrences](../topics/commands.md#transparent-bodies-and-occurrences)
- [Queries](../topics/queries.md)
- [Preview](../topics/preview.md)
- [Components and occurrences](../topics/components-and-occurrences.md)
- [Joints › Flexible subassemblies](../topics/joints.md#flexible-subassemblies)
- [Import and export › STEP assemblies as components](../topics/import-and-export.md#step-assemblies-as-components)
- [Import and export › Design files of other formats as components](../topics/import-and-export.md#design-files-of-other-formats-as-components)
- [Import and export › IFC import](../topics/import-and-export.md#ifc-import)
- [Surrounding bodies](../topics/surrounding-bodies.md)
- [Export of the visible bodies](../topics/export-of-the-visible-bodies.md)
- [Annotations scoped to the shown bodies and the edited feature](../topics/annotations-scoped-to-the-shown-bodies-and-the-edited-feature.md)
- [Body geometry in a sketch's plane](../topics/body-geometry-in-a-sketchs-plane.md)
- [How volumes and areas are computed](../topics/how-volumes-and-areas-are-computed.md)
- [The eyes of a component's folders](../topics/the-eyes-of-a-components-folders.md)
- [Sketch blocks](../topics/sketch-blocks.md)
- [The order of occurrences among their siblings](../topics/the-order-of-occurrences-among-their-siblings.md)
- [Assembly cuts](../topics/assembly-cuts.md)
