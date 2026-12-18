# `policy`

Gives a component's design policy, its settings and preset, and for each setting the items that break it; it can report as if another policy were set.

A query of [Design policy](../topics/design-policy.md). Asked as `{"query": "policy", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` |  |  |  | no | (default: the active one), `preset` and `policy` (optional: report as if set) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`component`, `name`, `active`, `policy` (the nine settings and `preset`: `hybrid`, `part`, `assembly` or null), `settings`: per setting in the order above `setting`, `allowed`, `count`, `items` (each `type`: `sketch`, `feature` or `occurrence`, `uid`, `name`, `component`, `component_name`, `others`: `uid`, `name` of the owners on the other side); `refusals`: for each blocked containment setting the reason a new object is refused; `presets`: `hybrid`, `part`, `assembly`, each `preset` and `conflicts`, the blocked settings of that preset the owner's present objects would break, each `setting` and `count` (empty: the preset fits the owner as it is)

## Refusals and errors

- `component`, `name`, `active`, `policy` (the nine settings and `preset`: `hybrid`, `part`, `assembly` or null), `settings`: per setting in the order above `setting`, `allowed`, `count`, `items` (each `type`: `sketch`, `feature` or `occurrence`, `uid`, `name`, `component`, `component_name`, `others`: `uid`, `name` of the owners on the other side); `refusals`: for each blocked containment setting the reason a new object is refused; `presets`: `hybrid`, `part`, `assembly`, each `preset` and `conflicts`, the blocked settings of that preset the owner's present objects would break, each `setting` and `count` (empty: the preset fits the owner as it is)

## In the reference

**New designs** (the bridge's `new_design_document`, File > New, MCP's `document_create` and the live `document_new`, a project's `new_design`) start with the root and an empty component `Component1`, active, both with the general defaults: the first sketch or feature goes into Component1, Component1 takes components, and a component's sketches may lie on Component1's faces. Component1 is named as any new component is (`Component1`, `Component2`, …): designs made before keep their `Part1`, as the name is stored in the file. Neither policy is stored, as they are the defaults. They are in millimetres unless made in another unit ([New designs in other units](../topics/new-designs-in-other-units.md)). That is the Hybrid preset's start; the Assembly and Component presets start otherwise (Design presets of new and closed designs). Components get the general defaults when made (`create_component` takes `policy`, a preset name or settings; the application's New Component, the command and the browser's, gives none); copies (Paste New, Make Unique, an unlinked insert) keep their source's policy and an inserted design brings its root's; a new component that Move Features into a Component makes keeps the link settings of the owner the features came from, with containment allowed.

**Existing designs**. The file format did not change. A stored policy (`root_policy`, a component's `policy`: written whenever it differed from the general defaults of its time, so every `part` and `assembly` and every changed setting) keeps its values. Nothing is recomputed, moved or detached when a design is opened; the policy governs new actions only.

Violations list each object once per setting: for containment the objects directly in the owner (not the whole subtree), for attachments and references the consumer sketch or feature (not each projected edge), with the owners on the other side. The application leaves denied geometry out of sketch-plane picking and its hover highlight (app/COMMANDS.md, "Design policy"). `set_policy` is an MCP model command and the three queries are MCP read-only queries.

## Also described in

- [Feature definitions › pattern_at_points](../topics/feature-definitions.md#pattern_at_points)
- [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries)
- [A project's design policy and own presets](../topics/a-projects-design-policy-and-own-presets.md)
- [Material targets](../topics/material-targets.md)
- [Design presets of new and closed designs](../topics/design-presets-of-new-and-closed-designs.md)
- [Design policy](../topics/design-policy.md)
