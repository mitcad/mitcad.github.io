# `drafting_blocks`

Lists a drawing's 2D drafting blocks: each one's name, handle, base point, description, entity count, attribute definitions (tag, prompt, default, invisible, constant) and the blocks it holds references of, and the block being edited in place, if any.

A query of [2D drafting › Blocks › `drafting_blocks`](../topics/2d-drafting.md#drafting_blocks). Asked as `{"query": "drafting_blocks", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "drawing": "D1",
  "query": "drafting_blocks"
}
```

## In the reference

```json
{"query": "drafting_blocks", "drawing": "D1"}
```

- Each block (anonymous ones, such as dimensions' blocks, with `"anonymous": true`): `name`, `handle`, `base`, `description`, `entities` (how many), `attributes` (`tag`, `prompt`, `default`, `invisible`, `constant`), `values` (how many values its references carry), `blocks` (the names of the blocks it holds references of), `xref`, `insertable` (offered by Insert's chooser: neither anonymous nor an external reference's); `editing`: the block edited in place (`block`, `name`, `reference`, `working`), or null.

## Also described in

- [2D drafting › References clipped, opened and edited › `drafting_edit_xref`](../topics/2d-drafting.md#drafting_edit_xref)
- [2D drafting: a block from a list or a file](../topics/2d-drafting-a-block-from-a-list-or-a-file.md)
