# `drafting_purge`

Removes what nothing in a drawing uses, round after round (a block only an unused block held, then its layers and styles), as one undo step: layers, line types, text, dimension, multiline, multileader and table styles, blocks, empty groups; zero-length geometry and empty texts of the spaces only when asked. Never layer 0, Defpoints, Continuous, the Standard styles, current entries, external references, layers sheets' model space views freeze.

A command of [2D drafting › Purge, audit and overkill › `drafting_purge`](../topics/2d-drafting.md#drafting_purge). Run as `{"cmd": "drafting_purge", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `kinds` | array of one of `layers`, `linetypes`, `text_styles`, `dim_styles`, `blocks`, `mline_styles`, `mleader_styles`, `table_styles`, `groups`, `zero_length`, `empty_texts` |  |  | no | What to purge; left out, every named kind (not zero_length or empty_texts) |
| `names` | array of string |  |  | no | The names to purge, * and ? wildcards in any case; left out, every name |

## Example

```json
{
  "cmd": "drafting_purge",
  "drawing": "D1"
}
```

```json
{
  "cmd": "drafting_purge",
  "drawing": "D1",
  "kinds": [
    "layers"
  ],
  "names": [
    "Old*"
  ]
}
```

## Result

drawing, count, removed (by kind, each entry's handle and name).

## Refusals and errors

- An empty list is refused.

## In the reference

```json
{"cmd": "drafting_purge", "drawing": "D1", "kinds": ["layers", "blocks"], "names": ["Old*"]}
```

- Removes what nothing in the drawing uses, round after round until nothing more goes: a block only an unused block held goes, then the layers, line types and styles its entities used.
- `kinds` (optional): `layers`, `linetypes`, `text_styles`, `dim_styles`, `blocks`, `mline_styles`, `mleader_styles`, `table_styles`, `groups` (a group none of whose entities is left), `zero_length` (lines, polylines, circles, arcs, ellipses and splines without extent) and `empty_texts` (texts and multiline texts with nothing to show); the last two only from the spaces, never from blocks. Left out: every named kind, not the last two. An empty list is refused.
- `names` (optional): the names to purge, `*` and `?` wildcards, in any case; left out (or `*`): every name. Entities have no name: the names leave `zero_length` and `empty_texts` alone.
- An entry is used when an entity of a space or a block names it, when an entry that stays names it (a layer's line type, a style's text style or arrow block), when it is current, when data kept as the file has it points at it (objects and entities not read, other programs' extended data, header and dictionary variables) or when a sheet's model space view freezes the layer. A dimension style's child (`ISO-25$2`) goes and stays with its parent.
- Never purged: layer 0 and `Defpoints`, `Continuous`, `ByLayer` and `ByBlock`, the styles named `Standard`, the model and paper space blocks, external references, the block being edited.
- Constraints on the entities erased go with them. Answer: `drawing`, `count`, `removed` (by kind, each entry's `handle` and `name`; an entity's name is empty). Undo label `Purge Drawing1`.

## Also described in

- [2D drafting › Purge, audit and overkill › `drafting_purgeable`](../topics/2d-drafting.md#drafting_purgeable)
