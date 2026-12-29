# `wing_sections`

Gives a wing's definition with a section added, inserted, split, removed, copied, renamed or moved, or its airfoil copied or reset, every untouched value kept as it was given. Nothing changes: add_feature and edit_feature take the answer's definition.

A query of [Wing: a solid panel from two airfoils › A wing of several sections](../topics/wing-a-solid-panel-from-two-airfoils.md#a-wing-of-several-sections). Asked as `{"query": "wing_sections", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `def` |  |  |  |  | (a definition not made yet, with its expressions) or `uid`, and the fields of `edit_wing_sections` |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "at_ratio": "40 %",
  "op": "split",
  "query": "wing_sections",
  "section": "p1",
  "uid": "F1"
}
```

## Result

Answer: `def`, the definition after the edit, and `section`. What did not change is as it was given. With both, `uid` is the wing that `def` edits. Nothing changes in the design

## In the reference

```json
{"query": "wing_sections", "op": "split", "section": "p1", "at_ratio": "50 %",
 "def": {"type": "wing", "plane": "xy", "span": "Span = 800 mm", "root_chord": "300 mm",
         "root_profile": {"type": "naca_four_digit", "camber_ratio": 0,
                          "camber_position_ratio": 0, "thickness_ratio": "12 %"},
         "operation": "new_body"}}
{"query": "wing_info", "uid": "F1"}
```

`wing_info` answers in mm, mm² and radians:

## Also described in

- [Wing: a solid panel from two airfoils › A wing of several sections](../topics/wing-a-solid-panel-from-two-airfoils.md#a-wing-of-several-sections)
