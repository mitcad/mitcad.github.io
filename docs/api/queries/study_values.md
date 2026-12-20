# `study_values`

Gives the joints' values at a step of a motion study.

A query of [Motion studies and contact sets › Motion study and contact set commands and queries](../topics/motion-studies-and-contact-sets.md#motion-study-and-contact-set-commands-and-queries). Asked as `{"query": "study_values", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `study` |  |  |  |  |  |
| `step` |  |  |  |  | (finite) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "study_values",
  "step": 50,
  "study": "Study1"
}
```

## Result

`study`, `step`, `values` per joint uid and motion at the step; `flexible` per occurrence uid, joint uid and motion

## Also described in

- [Motion study keys for a flexible occurrence](../topics/motion-study-keys-for-a-flexible-occurrence.md)
