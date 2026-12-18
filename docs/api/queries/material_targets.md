# `material_targets`

Lists the bodies a component owns (hidden ones too) or the bodies given, with each one's material, its binding and, for a linked design's body, what the source gives and any override; says whether they agree and whether linked materials are edited in their source. Nothing changes.

A query of [Material targets](../topics/material-targets.md). Asked as `{"query": "material_targets", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` |  |  |  |  | (a uid) or `bodies` (uids) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "component": "C2",
  "query": "material_targets"
}
```

## Result

Answer: `{component, default, source_edits, bodies, shared, mixed, bindings, overrides, source_link}`

## In the reference

The application's Material menus of a component assign the component's bodies with it, ask first when they differ, and send a linked design's materials to its source under the Assembly policy ("Material on a component's bodies"). Nothing changes.

```json
{"query": "material_targets", "component": "C2"}
```

## Also described in

- [Material targets](../topics/material-targets.md)
