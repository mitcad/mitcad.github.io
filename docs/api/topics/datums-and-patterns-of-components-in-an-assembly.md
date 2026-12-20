# Datums and patterns of components in an assembly

An owner with the `assembly` preset ([Design policy](../topics/design-policy.md)) holds components only, but an assembly also needs a layout of its own: datums to place and turn its components on, and repeats of them. Its containment allows:

- **Construction planes, axes and points** in the assembly itself. They may reference other components' geometry (`links`, `datum_links`, as any construction feature, [Geometry of other components](../topics/geometry-of-other-components.md)), governed by the reference settings, which the `assembly` preset allows.
- **Patterns and mirrors of components**: Rectangular, Circular and Path Pattern and Mirror with `objects` `components` ([Components in the patterns and Mirror](../topics/feature-definitions.md#patterns-of-components)), and Pattern at Points of components. They may use the assembly's own axes and planes (`"axis": "F4"` of a construction axis of the same owner) as well as the origin's and other occurrences'.
- A design whose root or a sub-assembly has the `assembly` preset is therefore linked with its components or with chosen parts (the flat form) into a holder that has the preset too, and read again by Update Link, without a violation.

Every other feature in such an owner is a modelling feature and refused (`features`). A construction feature counts for an owner's first sketch (`starts_owner`).

## Release a copy from its pattern

```json
{"cmd": "release_pattern_copy", "occurrence": "O7"}
```

| Command | Fields | Result |
|---|---|---|
| `release_pattern_copy` | `occurrence` (uid, name such as `Bolt:3`, or path from the root `O1/O7`): a copy a pattern made | `occurrence`, `name`, `pattern` (the feature it was released from) |

One copy of a Rectangular, Circular or Path Pattern, a Mirror or a Pattern at Points of components becomes an ordinary occurrence where it is placed:

- **Placement.** The occurrence's `pattern` is cleared and its `transform` is the placement the pattern gave it, so nothing moves.
- **`released`.** The feature lists it in `released`, `[{"source": "O1", "step": [1, 1, 0]}]` for a Rectangular, Circular or Path Pattern or a Mirror (the source and the step of the copy, so that changing the quantities, spacing or direction leaves out the same copy) and `[{"source": "O1", "target": {"point": {…}}}]` for a Pattern at Points (its source and its target; Pattern at Points keys its copies by target, so it has a list of its own and no steps). The pattern does not make it, whatever its quantities become, and the occurrence is never deleted with the pattern's other copies. An entry whose source is not among the pattern's objects, or whose target is not among a Pattern at Points' targets, is dropped at the next edit.
- **Editing the pattern.** An `edit_feature` whose definition leaves out `released` (or gives it empty) keeps the list (the edit panels never send it); one that gives entries replaces it.
- **Undo.** One undo step, `Release <copy> from <pattern>`. Undo gives the copy back to the pattern at its place in it.
- **Refused**, with the reason in words: an occurrence no pattern made (`… is not a copy made by a pattern; only a pattern's copy is released`), a copy that is not placed at the marker (its pattern failed or is suppressed, or the timeline marker is before it), one of a component that cannot be changed (a linked design's).

The released occurrence is moved, jointed, made unique, reparented and deleted like any other; `delete_occurrence` refuses a copy the pattern owns, except a Mirror of components' copy that is an occurrence of its mirrored component: that deletes the mirrored component for good and keeps the copy, an occurrence of the source again ([Mirrored components of asymmetric components](../topics/splits.md#mirrored-components-of-asymmetric-components)). **Joints on a copy the pattern owns** are allowed and win: a joint comes after the pattern in the timeline, so it moves that copy for as long as it holds, and the pattern places it again when the joint goes. Release a copy to give it a life of its own: to delete it, to make it unique or reparent it, or to keep it where a joint put it when the pattern changes.

The `components` query names the pattern of each copy a pattern made: an occurrence row has `pattern` (the feature's uid) only then; the Browser offers Release from Pattern on such a row (app/COMMANDS.md, "Release from Pattern and Freeze in Place").

## Freeze a datum in place

```json
{"cmd": "freeze_datum", "feature": "F4"}
```

| Command | Fields | Result |
|---|---|---|
| `freeze_datum` | `feature`: a construction plane, axis or point that references other components' geometry | `feature` |

The datum is fixed at its present place and keeps no reference to the other components: its definition becomes `fixed` there (a plane's origin and axes, an axis's origin and direction, a point's position), `flip` cleared, its `links` and `datum_links` gone, as Save Component as Design freezes what a component refers to outside it (`freeze_features` of the one feature). It then stays when the referenced component is deleted, and the patterns and joints on it keep their places.

- **Undo.** One undo step, `Freeze <name> in Place`.
- **Refused:** another feature (`… is not a construction plane, axis or point; only those are frozen in place`), one without such references (`… references no other component's geometry; it is fixed already`), one after the timeline marker, and one without a result here.
- **Any owner.** Any owner's construction features are frozen this way, not only an assembly's.

## Editing a sub-assembly of a linked design in place

A component inside a design linked with its components ([A whole design linked with its components](../topics/a-whole-design-linked-with-its-components.md)), a sub-assembly of it or another of its components, is edited in place through that design (Edit in Place): `begin_edit_in_place` with that component opens the linked design's own file, shows the assembly around the linked design, and makes the design's own component it stands for active; its answer names it in `active`. `finish_edit_in_place` with the same component lets the linked design take the edit as a whole, one undo step of the holder as for the design itself. A component the linked design does not have (`gone` in its tree) is refused: `<name> is no longer in the design of <design>; Update Link reads it again`. The application offers Edit in Place on such a component's Browser row.

### Projections with keep_source from a design edited in place

This concerns `sketch.project` with `keep_source` ([Projection Link of projected geometry](../topics/projections.md#projection-link-of-projected-geometry-and-what-a-projection-reused)) while a design is edited in place (`begin_edit_in_place`):

- **A pick of the assembly** around the design (its `occurrence` in the occurrence that shows the assembly) without `assembly_link` is fixed where it is and remembers no source: no record goes to the sketch's `unlinked_projections`, as the design, which opens on its own, has no such source to follow later.
- **A pick of the design's own geometry** keeps its source.
- **The application's** per-pick Project sends `keep_source` with Preferences › Sketch's *Link projected geometry by default* off.

## Where repeats belong

- **Identical copies of one definition** are a **component pattern** in any design: Rectangular, Circular, Path Pattern, Mirror or Pattern at Points with `objects` `components`. Every copy is an occurrence of the same component, so an edit of the component changes them all, and one copy that must differ is released ([Release a copy from its pattern](../topics/datums-and-patterns-of-components-in-an-assembly.md#release-a-copy-from-its-pattern)) and then made unique.
- **Members that may differ per place** (studs cut to a slope, boards whose last one is ripped to fit, joists of different lengths) are a **BUILD spacing set** ([Spacing sets](../topics/build-timber-construction.md#spacing-sets)): separate components of their own, made on the BUILD tab, each with its own length and cuts.
- BUILD never makes component patterns, and a component pattern never makes BUILD members. Spacing in a plain assembly (no BUILD members) is a component pattern with `distance_type` `extent` (or `spacing`) over the distance to fill.
- **Assembly datums and skeleton designs.** A skeleton design ([Designs without bodies linked for their sketches and construction geometry](../topics/bodies.md#designs-without-bodies-linked-for-their-sketches-and-construction-geometry)) is the shared layout of several designs: linked, its sketches and datums are read-only features of the linked component that follow its file. An assembly's own datums are the layout of that one assembly: made and edited in it, on its origin, on other components' geometry or on a skeleton's linked features (a datum on a skeleton's plane is a `datum_links` reference like any other, and Freeze in Place fixes it where it is when the skeleton should not drive it any further). Use a skeleton when the layout is shared or drives components' geometry, assembly datums when only this assembly's placements need it.

## Code and tests of an assembly's datums and patterns
