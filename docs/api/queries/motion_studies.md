# `motion_studies`

Lists the motion studies with their steps and keys.

A query of [Motion studies and contact sets](../topics/motion-studies-and-contact-sets.md). Asked as `{"query": "motion_studies", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "motion_studies"
}
```

## Result

each study's `name`, `steps`, `keys` (`joint`, `joint_name`, `motion`, `points`; `occurrence` and `occurrence_name` of a key for a flexible occurrence)

## In the reference

Both are definition state, not timeline features: saved in the design file (`motion_studies`, `contact_sets`, left out when there are none), changed by undoable commands that recompute nothing, deleted with what they name (a study's keys of a joint that is deleted or no longer has the motion; a set's occurrences that are gone), and moved with an occurrence that moves to another parent.

## Also described in

- [A linked design's part frames and study keys of flexible occurrences](../topics/a-linked-designs-part-frames-and-study-keys-of-flexible-occurrences.md)
- [Motion studies and contact sets](../topics/motion-studies-and-contact-sets.md)
