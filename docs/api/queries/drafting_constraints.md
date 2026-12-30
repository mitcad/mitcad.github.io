# `drafting_constraints`

Lists the constraints of a drawing's 2D drafting space (or of the groups of the entities given) with the parts they hold and dimensional ones' names, expressions and values, and how each group stands: degrees of freedom, fully constrained entities, redundant and conflicting constraints.

A query of [2D drafting › Drafting constraints › `drafting_constraints`](../topics/2d-drafting.md#drafting_constraints). Asked as `{"query": "drafting_constraints", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "entities": [
    "2A"
  ],
  "query": "drafting_constraints"
}
```

## In the reference

```json
{"query": "drafting_constraints", "drawing": "D1", "entities": ["2A"]}
```

- The constraints of the space (`sheet`), or of the groups of the `entities` given, and `groups`: `entities`, `constraints`, `dof`, `fully_constrained` (entities), `redundant` and `conflicting` (constraints), `solved`.

## Also described in

- [2D drafting › Drafting constraints › `drafting_add_constraint`](../topics/2d-drafting.md#drafting_add_constraint)
- [2D drafting: Dimension on the Model tab](../topics/2d-drafting-dimension-on-the-model-tab.md)
