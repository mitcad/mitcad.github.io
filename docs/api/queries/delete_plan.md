# `delete_plan`

Tells what deleting several features takes before anything changes: those that can go, the features and CAM users that go or lose their picks with them, and those that stay because they, or a feature that uses them, belong to a linked design.

A query of [What deleting several features takes](../topics/what-deleting-several-features-takes.md). Asked as `{"query": "delete_plan", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "delete_plan",
  "uids": [
    "F5",
    "F7",
    "F8"
  ]
}
```

## Refusals and errors

- `uids`: the features, in any order; one that does not exist is refused.
- `delete_feature` follows the same rule for the feature it is given and refuses one that is protected.

## In the reference

`delete_plan` tells what deleting a selection of features with their dependents takes, before anything changes. A feature of a linked component, of a component inside a design linked with its components, or of the assembly around a design edited in place cannot be deleted in this design, and neither can a feature that one of those uses.

```json
{"query": "delete_plan", "uids": ["F5", "F7", "F8"]}
→ {"delete": [{"uid": "F7", "name": "First"}, {"uid": "F8", "name": "Second"}],
   "dependents": [{"uid": "F9", "name": "Extrude1"}],
   "keep": [{"uid": "F5", "name": "Outline",
             "blocked_by": {"uid": "F5", "name": "Outline"},
             "component": "C4", "component_name": "common",
             "reason": "linked", "link": "common.mitcad"}]}
```

- `uids`: the features, in any order; one that does not exist is refused.
- `delete`: those that can go, and `dependents`: the features not listed in `uids` that go with them, each once. What only a kept feature would take along is not among them.
- `keep`: those that stay. `blocked_by` is the feature that holds it: itself, or the first in the timeline of the features that would have to go with it. `component` is the component of `blocked_by`, and `reason` why its features cannot change here: `linked` (from the file `link`), `part_of_linked` (a component of the linked design `owner`, `owner_name`, from the file `link`) or `in_place` (the assembly around the design edited in place).
- `cam`: the nests, setups and operations that pick what goes, as the `dependents` query lists them; left out when there is none.

Every list is in timeline order. `delete_feature` follows the same rule for the feature it is given and refuses one that is protected. For features together with components, bodies and Build operations, `delete_set_plan` tells the same and `delete_set` deletes them in one undo step; the application's Delete uses those ([Deleting Build operations](../topics/deleting-build-operations.md)).

## Also described in

- [Deleting Build operations](../topics/deleting-build-operations.md)
