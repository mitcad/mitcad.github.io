# `symbol.copy`

Copies symbols from a library into This Design or My Library.

A command of [The Symbol Library](../topics/the-symbol-library.md). Run as `{"cmd": "symbol.copy", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `from` | one of `design`, `my`, `mitcad` |  |  | yes | This Design's library (design), My Library (my) or MitCad's (mitcad) |
| `ids` | array of string |  |  | yes | The symbols' ids, as the symbols query lists them |
| `to` | one of `design`, `my` |  |  | yes | This Design's library (design) or My Library (my) |
| `clash` | one of `refuse`, `replace`, `keep_both`, `skip` |  |  | no | What becomes of a symbol whose name the library has: refused (the default), it replaces the library's, it gets a free name, or it is left out |

## Example

```json
{
  "cmd": "symbol.copy",
  "from": "design",
  "ids": [
    "a1b2"
  ],
  "to": "my"
}
```

## Result

added, replaced, skipped.

Does: Copies them into This Design or My Library

## In the reference

Results: `symbol.add` gives `library`, `id`, `version`, `name`, `group`, `words`, `size`, `base`, `replaced` and `left_out`; `symbol.place` in a drawing `drawing`, `handle`, `block`, `view_scale` (the scale of the view beside it on a sheet, at which a True Size symbol is drawn) and `symbol`, in a sketch the sketch edit's with `block`, `instance`, `left_out` and `symbol`; `symbol.update` `updated` (false when it was up to date) and `symbol`, in a sketch also `lost` (constraints and dimensions on geometry the new form no longer has) and `left_out`; `symbol.edit` `symbols`; `symbol.delete` `deleted`; `symbol.copy` and `symbol.import` `added`, `replaced` and `skipped`; `symbol.export` `exported` and `path`.

## Also described in

- [The Symbol Library](../topics/the-symbol-library.md)
