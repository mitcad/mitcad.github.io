# `contact_sets`

Lists the contact sets with their occurrences and whether each is suppressed.

A query of [Motion studies and contact sets](../topics/motion-studies-and-contact-sets.md). Asked as `{"query": "contact_sets", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "contact_sets"
}
```

## Result

each set's `name`, `occurrences` (`path`, `name`), `suppressed`

## In the reference

Both are definition state, not timeline features: saved in the design file (`motion_studies`, `contact_sets`, left out when there are none), changed by undoable commands that recompute nothing, deleted with what they name (a study's keys of a joint that is deleted or no longer has the motion; a set's occurrences that are gone), and moved with an occurrence that moves to another parent.

## Also described in

- [Motion studies and contact sets](../topics/motion-studies-and-contact-sets.md)
