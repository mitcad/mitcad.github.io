# `plastic_rule`

A molded part's design values; it changes no body.

A feature definition of type `plastic_rule` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Plastic part features › plastic_rule](../topics/plastic-part-features.md#plastic_rule).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "clearance": 0.1,
    "draft_angle": "2 deg",
    "material": "ABS Plastic",
    "max_thickness": 3.5,
    "min_thickness": 1.2,
    "rule_name": "ABS (1.5mm)",
    "thickness": 1.5,
    "type": "plastic_rule"
  }
}
```

## In the reference

```json
{"type": "plastic_rule", "rule_name": "ABS (1.5mm)", "material": "ABS Plastic",
 "thickness": 1.5, "draft_angle": "2 deg", "clearance": 0.1, "min_thickness": 1.2,
 "max_thickness": 3.5}
```

A molded part's design values; it changes no body. `thickness` is the nominal wall; `nominal_radius` (default half the thickness), `clearance` (0.1 mm), `knife_edge` (1 mm), `reveal_height` (0.5 mm), `thickness_variation` (0.15 times the thickness), `draft_angle` (2 degrees), `min_draft_angle` (0.5 degrees), `min_thickness` and `max_thickness` (no limit without). A boss, rest or groove names one by its uid in `rule`: a left-out `draft_angle` of a boss or rest and a left-out `gap` of a groove are the rule's draft and clearance (a lip names one too, for its side draft; the side draft of a lip or groove and a boss's rib and hole drafts take the rule's draft when their flag asks for it), and the feature warns when its draft is below the rule's `min_draft_angle`, or a wall (a boss's around its hole, a hollow rest's) is outside the rule's thicknesses. A suppressed rule is not used (a warning says so); a failed one fails the features that name it. Refused: a thickness not above 0, negative values, drafts of 85 degrees or more, a smallest thickness above the largest. The Thickness analysis takes its limits from the plastic rules (construction-measure.md, "Thickness analysis").
