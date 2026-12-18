# `motion_studies`

Lists the motion studies with their steps and keys.

A query of [Motion studies and contact sets › Motion study and contact set commands and queries](../topics/motion-studies-and-contact-sets.md#motion-study-and-contact-set-commands-and-queries). Asked as `{"query": "motion_studies", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "motion_studies"
}
```

## Result

an array: each study's `name`, `steps`, `keys` (`joint`, `joint_name`, `motion`, `points`; `occurrence` and `occurrence_name` of a key for a flexible occurrence)

## Also described in

- [Motion studies and contact sets](../topics/motion-studies-and-contact-sets.md)
- [Motion study keys for a flexible occurrence](../topics/motion-study-keys-for-a-flexible-occurrence.md)
