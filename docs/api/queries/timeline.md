# `timeline`

Lists the features in timeline order with their status, errors, warnings and notices, the timeline marker and the groups: what the timeline shows.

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

`marker`, `groups` (when any: `name`, `features` in timeline order) and `features`: `uid`, `name`, `type`, `suppressed`, `status` (`ok`, `warning`, `error`, `suppressed`, `rolled_back`, `pending` before the first recompute), `error` (only the error of a failed feature, null otherwise), `level` (`error`, `warning`, `info` for an import note alone, or null), `acknowledged` (true for a warning the user acknowledged, left out otherwise; see [Acknowledged warnings](../topics/commands.md#acknowledged-warnings)) and `notices` (when any: the error, the warnings and the import note with their levels; see Notices), `import` (what the importer said about it, when it did: a fallback, a partial item, a placeholder; see [The import's outcomes on the timeline](../topics/import-and-export.md#the-imports-outcomes-on-the-timeline)), `component` (when not the root), `made_component` (for a feature that makes a component, a new-component operation or Component from Bodies: that component, which its bodies are in; the timeline marks the feature in its colour; see Features that follow an operation change), for a sketch before the marker `dof` (0 when fully constrained) and `project_again` (how many of its linked projections [Project Again](../topics/sketch-commands.md#project-again) repairs; left out when none), for a sketch or construction feature `visible` and `visible_set` (its light bulb was set), for a feature that uses sketches `sketches` (their uids in timeline order: profiles, paths, guides, curves or points it refers to, also while it is suppressed or after the marker; the browser lists the feature under each)

## Also described in

- [Identities and names › Faces, edges and vertices a sketch change renamed](../topics/identities-and-names.md#faces-edges-and-vertices-a-sketch-change-renamed)
- [Feature definitions](../topics/feature-definitions.md)
- [Feature definitions › Profile references after a sketch change](../topics/feature-definitions.md#profile-references-after-a-sketch-change)
- [Commands](../topics/commands.md)
- [Commands › Visibility and display › Acknowledged warnings](../topics/commands.md#acknowledged-warnings)
- [Commands › Visibility and display › A sketch that stays shown when a feature uses it](../topics/commands.md#a-sketch-that-stays-shown-when-a-feature-uses-it)
- [Sketch commands](../topics/sketch-commands.md)
- [Sketch commands › Project Again](../topics/sketch-commands.md#project-again)
- [Import and export › The import's outcomes on the timeline](../topics/import-and-export.md#the-imports-outcomes-on-the-timeline)
- [Reference Faces and Reference Edges](../topics/reference-faces-and-reference-edges.md)
- [Geometry links between components in the timeline](../topics/geometry-links-between-components-in-the-timeline.md)
- [A sketch's own warnings in the sketch query](../topics/a-sketchs-own-warnings-in-the-sketch-query.md)
- [Whole bodies of other components in an automatic cut scope](../topics/whole-bodies-of-other-components-in-an-automatic-cut-scope.md)
- [Where a sketch of a component placed several times was made](../topics/where-a-sketch-of-a-component-placed-several-times-was-made.md)
- [Project Sketch Again: a whole sketch projected brought up to date](../topics/project-sketch-again-a-whole-sketch-projected-brought-up-to-date.md)
- [Errors: message, places and detail](../topics/errors-message-places-and-detail.md)
- [Errors](../topics/errors.md)
- [Bindings: values from expressions](../topics/bindings-values-from-expressions.md)
- [Notices](../topics/notices.md)
- [Auto Fix](../topics/auto-fix.md)
