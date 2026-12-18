# `joint_drag`

Tells where the occurrences would move, and the joints' values, if an occurrence were dragged from a point to a target or toward the pointer's ray, without moving anything.

A query of [Joints › Joint drags](../topics/joints.md#joint-drags). Asked as `{"query": "joint_drag", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `occurrence` |  |  |  |  | (uid, name or path from the root; a path through a flexible occurrence, `Hinge:1/Arm:1`, drags in its parent, for the flexible occurrence alone, [Flexible subassemblies](../topics/flexible-subassemblies.md)) |
| `point` |  |  |  |  | (the grabbed point, in the parent component's coordinates, moving with the occurrence; its origin when left out) |
| `from` |  |  |  |  | (where the contact sets are checked from: the last answer's `reached` of the same drag; `point` when left out), and one of `target` (a point) and `ray` (`origin`, `direction`: the pointer's ray,… |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "occurrence": "Cap:1",
  "point": [
    1,
    0,
    7.584
  ],
  "query": "joint_drag",
  "target": [
    1,
    0,
    7.584
  ]
}
```

```json
{
  "occurrence": "Component2:1",
  "point": [
    100,
    75,
    40
  ],
  "query": "joint_drag",
  "ray": {
    "direction": [
      -0.577,
      0.577,
      -0.577
    ],
    "origin": [
      400,
      -200,
      380
    ]
  }
}
```

```json
{
  "from": [
    28.7,
    35,
    15
  ],
  "occurrence": "Pinion:1",
  "point": [
    30,
    30,
    15
  ],
  "query": "joint_drag",
  "target": [
    26,
    39,
    15
  ]
}
```

## Result

`placements` (the occurrences that would move: `occurrence`, `name`, `transform` rows in the parent component), `values` (per joint uid of the parent component, its motions' values), `design` (each moved path from the root and its 4 x 4 `transform` in the design), `reached` (where the grabbed point was pulled to), `contact` (where a contact set stopped it, as `drive_joint`'s without `fraction`); inside a flexible occurrence also `flexed` (per occurrence moved there: `flexible` (the flexible occurrence), `occurrence`, `name`, `transform`; `within`, the chain of flexible occurrences, outermost first, when nested) and `flexible_values` (per flexible occurrence, per joint uid, its motions' values); changes nothing

## In the reference

- **`joint_drag`** pulls `point` toward `target` while every joint in effect at the marker in the occurrence's parent component holds (driven motions follow like free ones, limits hold), moving the other units as little as possible: as near as the joints let it. For a UI's drag preview: call it per pointer position, then `drag_occurrence` on release. The application's drag previews are `joint_drag` queries run off the UI thread ("Contact-checked drags").

## Also described in

- [Joints › Joint commands and queries](../topics/joints.md#joint-commands-and-queries)
- [Joints › Joint drags](../topics/joints.md#joint-drags)
- [Joints › Joint drags › What a drag keeps](../topics/joints.md#what-a-drag-keeps)
- [Joints › Joint drags › Drags start where the components are shown](../topics/joints.md#drags-start-where-the-components-are-shown)
- [Joints › Joint drags › Drags that follow the pointer](../topics/joints.md#drags-that-follow-the-pointer)
- [Joints › Joint drags › Contact-checked drags](../topics/joints.md#contact-checked-drags)
- [Joints › Joint drags › Return to the rest value on release](../topics/joints.md#return-to-the-rest-value-on-release)
- [Joints › Animate Joint's frames](../topics/joints.md#animate-joints-frames)
- [Assembly constraints › How constraint sets recompute](../topics/assembly-constraints.md#how-constraint-sets-recompute)
- [Flexible subassemblies › Free parts of a flexible occurrence](../topics/flexible-subassemblies.md#free-parts-of-a-flexible-occurrence)
- [Flexible subassemblies › Driving, dragging and animating inside a flexible occurrence](../topics/flexible-subassemblies.md#driving-dragging-and-animating-inside-a-flexible-occurrence)
- [Flexible subassemblies › Placements kept rigid](../topics/flexible-subassemblies.md#placements-kept-rigid)
- [Motion studies and contact sets › Motion studies, contact sets and contact](../topics/motion-studies-and-contact-sets.md#motion-studies-contact-sets-and-contact)
- [BUILD: profile assemblies › Drags and travel limits](../topics/build-profile-assemblies.md#drags-and-travel-limits)
