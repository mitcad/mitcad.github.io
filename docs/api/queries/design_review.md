# `design_review`

Reviews the design against modeling and printing rules and lists the findings with their levels, messages and advice.

A query of [Design review](../topics/design-review.md). Asked as `{"query": "design_review", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `scope` |  |  |  | no | (`all` by default, a component uid or name, or an array of feature uids) |
| `checks` |  |  |  |  | (rule ids; all when omitted, none for an empty array) |
| `print` |  |  |  | no | (`auto` by default, `true`, `false`) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "print": false,
  "query": "design_review"
}
```

```json
{
  "checks": [
    "failed-feature",
    "fixed-placement"
  ],
  "query": "design_review",
  "scope": "C2"
}
```

```json
{
  "checks": [
    "sketch-underconstrained",
    "fixed-placement",
    "volatile-parent"
  ],
  "print": false,
  "query": "design_review",
  "scope": [
    "F2",
    "F5"
  ]
}
```

## Result

`findings`: `rule`, `level` (`error`, `warning`, `info`, the Notice levels), `target` (feature uid, body uid, plate id or user parameter name), `message`, `advice`, `guide` (`topic`, `anchor`); `errors` (print checks that could not run: `rule`, `target`, `message`); `print` (`enabled`, `bodies`, `contexts`, `default_nozzle_diameter`, `default_layer_height`)

## Refusals and errors

- Unknown components, feature uids and check ids are refused.

## In the reference

A read-only review of the current design (`design_review`). It returns modeling guidance from the existing definitions and computed results; it does not repair references, change geometry, recompute or add an undo step. The ordinary non-print checks do not request meshes.

Examples through the model query tool:

```json
{"query": "design_review", "print": false}
{"query": "design_review", "scope": "C2", "checks": ["failed-feature", "fixed-placement"]}
{"query": "design_review", "scope": ["F2", "F5"], "checks": ["sketch-underconstrained", "fixed-placement", "volatile-parent"], "print": false}
```

A component scope selects features owned by that component; `C0` selects only the root's own features, while `all` selects the whole design. A feature array selects exactly those features, each once; an empty array selects none. Unknown components, feature uids and check ids are refused. User parameters are global, so `unused-parameter` runs only with scope `all`. Geometry and sketch guidance is for unsuppressed features before the timeline marker; names and grouping also describe rolled-back and suppressed definitions.

## Also described in

- [Feature definitions](../topics/feature-definitions.md)
- [Design review](../topics/design-review.md)
- [Modeling hints in MCP command results](../topics/modeling-hints-in-mcp-command-results.md)
