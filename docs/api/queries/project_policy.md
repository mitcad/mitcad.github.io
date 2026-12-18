# `project_policy`

Gives the design policy of the project the design is in, soft or enforced with its allowed presets, and whether the design's Root matches it. Nothing changes.

A query of [Design policy › A project's design policy and own presets](../topics/design-policy.md#a-projects-design-policy-and-own-presets). Asked as `{"query": "project_policy", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "project_policy"
}
```

## Result

`policy` (the project's design policy with its `summary`, `Assembly, enforced: Assembly or Component` or `Assembly (soft)`, or null), `preset` (the root's: a built-in id, an own preset's name, or null), `preset_label`, `fits` (false only for a root that does not match an enforced policy)

## Refusals and errors

- The `policy` query of the root under a project's policy adds `project_policy`: `enforced`, `default`, `allowed`, `allowed_text`, `fits` and `refusal` (why the settings asked would be refused, or null); each of its `presets` has `project_allowed` and `project_refusal`.

## In the reference

The `policy` query of the root under a project's policy adds `project_policy`: `enforced`, `default`, `allowed`, `allowed_text`, `fits` and `refusal` (why the settings asked would be refused, or null); each of its `presets` has `project_allowed` and `project_refusal`.

## Also described in

- [Queries](../topics/queries.md)
- [Design policy › A project's design policy and own presets](../topics/design-policy.md#a-projects-design-policy-and-own-presets)
