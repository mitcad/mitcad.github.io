# `timeline`

Lists the features in timeline order with their status, errors, warnings and notices, the timeline marker and the groups, and the entries that say when components were made and copied: what the timeline shows.

A query of [Queries](../topics/queries.md). Asked as `{"query": "timeline", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "timeline"
}
```

## Result

`marker`, `entries` and `marker_entries` (when any: when components were made and copied, [When components were made and copied](../topics/when-components-were-made-and-copied.md)), `groups` (when any: `name`, `features` in timeline order, `folded` true for one the timeline shows folded at first, a frame along sketch lines' ([A frame along sketch lines](../topics/a-frame-along-sketch-lines.md))) and `features`: `uid`, `name`, `type`, `suppressed`, `status` (`ok`, `warning`, `error`, `suppressed`, `rolled_back`, `pending` before the first recompute), `error` (only the error of a failed feature; null otherwise), `level` (`error`, `warning`, `info` for an import note alone, or null), `acknowledged` (true for a warning the user acknowledged, left out otherwise; see [Acknowledged warnings](../topics/acknowledged-warnings.md)) and `notices` (when any: the error, the warnings and the import note with their levels; see [Notices](../topics/notices.md)), `import` (what the importer said about it, when it did: a fallback, a partial item, a placeholder; see [The import's outcomes on the timeline](../topics/import-and-export.md#the-imports-outcomes-on-the-timeline)), `component` (when not the root), `made_component` (for a feature that makes a component, a new-component operation or Component from Bodies: that component, which its bodies are in; the timeline marks the feature in its colour; see [Features that follow an operation change](../topics/features-that-follow-an-operation-change.md)), `made_components` (all the components the feature makes, a list also of one; `made_component` is left out when there are several, [New Bodies and New Components](../topics/new-bodies-and-new-components.md)), for a sketch before the marker `dof` (0 when fully constrained) and `project_again` (how many of its linked projections [Project Again](../topics/projections.md#project-again) repairs; left out when none), for a sketch or construction feature `visible` and `visible_set` (its light bulb was set) and `folder` (when [in one](../topics/folders-of-sketches-and-construction.md)), for a feature that uses sketches `sketches` (their uids in timeline order: profiles, paths, guides, curves or points it refers to, also while it is suppressed or after the marker; the browser lists the feature under each), for a [curve feature](../topics/curve-features.md) `curve_feature` (true; left out otherwise)

## Also described in

- [Identities and names › Names after a sketch change](../topics/identities-and-names.md#names-after-a-sketch-change)
- [Bindings: values from expressions](../topics/bindings-values-from-expressions.md)
- [Feature definitions](../topics/feature-definitions.md)
- [Commands](../topics/commands.md)
- [Features that follow an operation change](../topics/features-that-follow-an-operation-change.md)
- [Auto Fix](../topics/auto-fix.md)
- [Errors: message, places and detail](../topics/errors-message-places-and-detail.md)
- [Errors](../topics/errors.md)
- [Notices](../topics/notices.md)
- [Sketch commands › Where a repeated sketch was made](../topics/sketch-commands.md#where-a-repeated-sketch-was-made)
- [Sketch queries › The sketch query](../topics/sketch-queries.md#the-sketch-query)
- [Sketch queries › The sketch query › A sketch's own warnings](../topics/sketch-queries.md#a-sketchs-own-warnings)
- [Feature definitions › reference_faces, reference_edges › Linked and detached references](../topics/feature-definitions.md#linked-and-detached-references)
- [Profiles › Profile references after a sketch change](../topics/profiles.md#profile-references-after-a-sketch-change)
- [Projections › Project Again](../topics/projections.md#project-again)
- [Projections › Project Sketch Again](../topics/projections.md#project-sketch-again)
- [Feature definitions › spatial_sketch › A 3D sketch in the timeline and the browser](../topics/feature-definitions.md#a-3d-sketch-in-the-timeline-and-the-browser)
- [Curve features](../topics/curve-features.md)
- [Feature definitions › Assembly scope for Extrude Cut › Whole bodies of other components in an automatic cut scope](../topics/feature-definitions.md#whole-bodies-of-other-components-in-an-automatic-cut-scope)
- [New Bodies and New Components](../topics/new-bodies-and-new-components.md)
