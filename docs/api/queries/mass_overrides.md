# `mass_overrides`

Lists the design's mass property overrides: each body, component or occurrence with its measured mass and, where given, its center of mass and moments of inertia in its own coordinates.

A query of [Mass property overrides](../topics/mass-property-overrides.md). Asked as `{"query": "mass_overrides", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "mass_overrides"
}
```

## Result

`overrides`: `[{"target", "stored"}]`, bodies first, then bodies at a placement, components and occurrences; with any, `inherited`: `[{"target", "stored", "from"}]`, what linked designs give targets without an override here (`from`: the linked component, `component` and `name`; `target.bodies` when it stands for some of the component's bodies only)

## In the reference

- **Linked designs.** The overrides of a linked design count here, at any depth: its own and those that the designs it links give it. They stand for the body, component or occurrence here that the link made for theirs, and the linked component takes those of the one component its design stands for. An override of this design for the same target counts before them, and `restore_mass_properties` takes only that one away: the linked design's counts again, as it is now. They are never written into `mass_overrides` of this design. A design linked without its components (a library part, a part with options) has the override of a component inside it for the bodies that came in through that component: `target` is the linked component with these `bodies`. Given centers and moments lie where the linked design places them. An override of a component counts only where the whole component came in (`parts`), and one part of a library design of several parts takes only its bodies'. The link takes them at insert and with each changed file ([Materials of inserted components](../topics/component-libraries.md#materials-of-inserted-components)).
- **Copies without the link.** `paste_new`, `paste_components` and `insert_component` or a library insert with `link` false make components without a link. What a link gave them is written into `mass_overrides` as the copy's own, this design's own override of the same target first. The override of a component that came in flat is then the component's when the component holds no other bodies, else the body's when it stands for one; one of several of its bodies is left out, and `link_messages` says so. The same is done when the linked component is deleted and components of its design stay placed, shared by a `paste_new` of it.
- **Kept.** Saved with the design (`mass_overrides`), undone and redone, untouched by edits of the geometry and the materials; an override goes with its body's feature, its component or its occurrence. Restore takes the current geometry and material. What the links took is saved beside it (`linked_masses`, by the linked component).

## Also described in

- [Mass property overrides](../topics/mass-property-overrides.md)
