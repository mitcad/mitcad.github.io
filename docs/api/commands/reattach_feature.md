# `reattach_feature`

Re-attach: a feature (a joint, a constraint, any feature) whose faces a linked design read again could not find takes the faces proposed for them (the reattach_proposal query), everything else of it kept, one undo step; refused when none of its faces has a proposal.

A command of [Update Link's preview and Re-attach](../topics/update-links-preview-and-re-attach.md). Run as `{"cmd": "reattach_feature", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` | string |  |  | yes | The feature to re-attach |

## Example

```json
{
  "cmd": "reattach_feature",
  "uid": "F12"
}
```

## Result

uid.

puts the proposed faces into the feature's definition, everything else of it (its parameters, offsets, limits) as it was; one undo step `Re-attach <name>`. Refused with nothing changed when none of its faces has a proposal ("Joint1 uses no geometry of a linked design that another was proposed for; pick it again in its panel")

## Refusals and errors

- Refused with nothing changed when none of its faces has a proposal ("Joint1 uses no geometry of a linked design that another was proposed for; pick it again in its panel")
- Re-attach: a feature (a joint, a constraint, any feature) whose faces a linked design read again could not find takes the faces proposed for them (the reattach_proposal query), everything else of it kept, one undo step; refused when none of its faces has a proposal.

## In the reference

**Re-attach.** A face gone with a proposal ([Faces of a linked design followed when it is read again](../topics/faces-of-a-linked-design-followed-when-it-is-read-again.md)) is put into what used it only when asked:

```json
{"query": "reattach_proposal", "pick": {"occurrence": "Brace:1", "geometry": "F3:replaced(F3:import(4))"}}
{"cmd": "reattach_feature", "uid": "F12"}
```

A drawing's annotation takes its new pick through `edit_drawing_annotation`'s `picks`, its format, tolerance, place and texts kept.

## Also described in

- [Update Link's preview and Re-attach](../topics/update-links-preview-and-re-attach.md)
