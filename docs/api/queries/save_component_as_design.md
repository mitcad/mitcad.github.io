# `save_component_as_design`

Tells whether a component can be saved as a design of its own, what it refers to, and why it cannot when it cannot.

A query of [Saving a component as a design](../topics/saving-a-component-as-a-design.md). Asked as `{"query": "save_component_as_design", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "component": "C2",
  "query": "save_component_as_design"
}
```

## Result

`component`, `name`, `references`, `blocked` (why it cannot be saved, or null)

## Also described in

- [Properties › Values that refer to other values](../topics/properties.md#values-that-refer-to-other-values)
- [Parameters and properties in drawings › Parameters in drawings' texts](../topics/parameters-and-properties-in-drawings.md#parameters-in-drawings-texts)
- [Geometry of other components › Sketch profiles of another component › Profile links through copies, moves, saves and replacements](../topics/geometry-of-other-components.md#profile-links-through-copies-moves-saves-and-replacements)
- [Directions of a moved body](../topics/directions-of-a-moved-body.md)
- [Component links in copies and moves](../topics/component-links-in-copies-and-moves.md)
- [Saving a component as a design](../topics/saving-a-component-as-a-design.md)
- [Component libraries › Materials of inserted components](../topics/component-libraries.md#materials-of-inserted-components)
- [Simulation studies in copies and moves](../topics/simulation-studies-in-copies-and-moves.md)
