# `policy`

Gives a component's design policy, its settings and preset, and for each setting the items that break it; it can report as if another policy were set.

A query of [Design policy](../topics/design-policy.md). Asked as `{"query": "policy", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` |  |  |  | no | (default: the active one), `preset` and `policy` (optional: report as if set) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "component": "C2",
  "preset": "part",
  "query": "policy"
}
```

## Result

`component`, `name`, `active`, `policy` (the nine settings and `preset`: `hybrid`, `part`, `assembly` or null), `settings`: per setting in the order above `setting`, `allowed`, `count`, `items` (each `type`: `sketch`, `feature` or `occurrence`, `uid`, `name`, `component`, `component_name`, `others`: `uid`, `name` of the owners on the other side); `refusals`: for each blocked containment setting the reason a new object is refused; `presets`: `hybrid`, `part`, `assembly`, each `preset` and `conflicts`, the blocked settings of that preset the owner's present objects would break, each `setting` and `count` (empty: the preset fits the owner as it is)

## Refusals and errors

- `component`, `name`, `active`, `policy` (the nine settings and `preset`: `hybrid`, `part`, `assembly` or null), `settings`: per setting in the order above `setting`, `allowed`, `count`, `items` (each `type`: `sketch`, `feature` or `occurrence`, `uid`, `name`, `component`, `component_name`, `others`: `uid`, `name` of the owners on the other side); `refusals`: for each blocked containment setting the reason a new object is refused; `presets`: `hybrid`, `part`, `assembly`, each `preset` and `conflicts`, the blocked settings of that preset the owner's present objects would break, each `setting` and `count` (empty: the preset fits the owner as it is)

## In the reference

**New designs** (the bridge's `new_design_document`, File > New, MCP's `document_create` and the live `document_new`, a project's `new_design`) start with the root and an empty component `Component1`, active, both with the general defaults: the first sketch or feature goes into Component1, Component1 takes components, and a component's sketches may lie on Component1's faces. Component1 is named as any new component is (`Component1`, `Component2`, …); a design file keeps the name it stores (`Part1` in older designs). Neither policy is stored, as they are the defaults. They are in millimetres unless made in another unit ([New designs in other units](../topics/new-designs-in-other-units.md)). That is the Hybrid preset's start; the Assembly and Component presets start otherwise ([Design presets of new and closed designs](../topics/design-policy.md#design-presets-of-new-and-closed-designs)). Components get the general defaults when made (`create_component` takes `policy`, a preset name or settings; the application's New Component, the command and the browser's, gives none); copies (Paste New, Make Unique, an unlinked insert) keep their source's policy and an inserted design brings its root's; a new component that Move Features into a Component makes keeps the link settings of the owner the features came from, with containment allowed.

**Linked designs.** A linked component follows its design's policy, with every setting: the policy of the design's root, or of its one component when the link stands for that ([A design of one component inserted as that component](../topics/inserting-designs-as-components.md#a-design-of-one-component-inserted-as-that-component)), whatever the link is (plain, with its components, with options, chosen parts, an envelope, sketches and construction geometry only, a library part). It takes it when it is inserted and whenever its changed file is read: Update Link, Update All Links, opening the holding design, Edit in Place taken back, Choose Linked Parts, Show as Envelope; a library part when it is taken to another version. A change of the policy alone in the design is a change of its file: Update Link takes it as one undo step. A policy set on the linked component here (`set_policy`) stays until then, when the design's takes its place. A linked component of the design itself brings the policy it has there: when A links B and B links C, C's changed policy reaches A once B is updated and saved. A link saved before it followed the policy (no `policy` in its `link` in the design file) takes its unchanged design's once, at the next opening or Update Link, with the line `<component> takes the design policy of <file>`. A linked circuit board's file has no policy: its component keeps its own.

**Designs opened.** A stored policy (`root_policy`, a component's `policy`: written whenever it differs from the general defaults, so every `part` and `assembly` and every changed setting) keeps its values. An owner without a stored policy reads the general defaults, everything allowed, also in a design file written when other defaults held: such a design's root and first component keep the presets stored with them, and an attachment that broke those defaults (`attach_to_others` and `attachments_from_others` false) is no violation. Nothing is recomputed, moved or detached when a design is opened; the policy governs new actions only.

Violations list each object once per setting: for containment the objects directly in the owner (not the whole subtree), for attachments and references the consumer sketch or feature (not each projected edge), with the owners on the other side. The `components` query includes each component's `policy`, and the design file stores `root_policy` and a component's `policy` when they are not the general defaults (missing settings are their general default, true; a stored policy has every setting, except in an older file the two first-sketch settings, which then read as on). The application leaves denied geometry out of sketch-plane picking and its hover highlight (app/COMMANDS.md, "Design policy"). `set_policy` is an MCP model command and the three queries are MCP read-only queries.

## Also described in

- [Queries](../topics/queries.md)
- [Design policy](../topics/design-policy.md)
- [Design policy › Design presets of new and closed designs](../topics/design-policy.md#design-presets-of-new-and-closed-designs)
- [Design policy › A project's design policy and own presets](../topics/design-policy.md#a-projects-design-policy-and-own-presets)
- [Drawing Only designs](../topics/drawing-only-designs.md)
- [Feature definitions › Patterns › pattern_at_points](../topics/feature-definitions.md#pattern_at_points)
- [Components and occurrences › Component commands and queries](../topics/components-and-occurrences.md#component-commands-and-queries)
- [Movement levels of components](../topics/movement-levels-of-components.md)
- [Materials › Material targets](../topics/materials.md#material-targets)
