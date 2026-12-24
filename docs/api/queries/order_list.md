# `order_list`

Gives the Bill of Materials as one supplier's order: a line per article with its pieces summed, the parts that wait for a choice between several articles, the lines that wait for their packs when the supplier's part numbers mean packs, and the parts to buy that the supplier does not sell.

A query of [Order lists](../topics/order-lists.md). Asked as `{"query": "order_list", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `supplier` |  |  |  |  | (an id or a name of a supplier; left out: of `shops` the one that sells the most of the parts, else of all) |
| `shops` |  |  |  |  | (the ids of the suppliers bought from) |
| `region` |  |  |  |  | (`FI`: the articles and links of that region; left out: every article, no links) |
| `packs` |  |  |  |  | (`[{"part_number", "packs", "pieces"}]`: the packs to order of a supplier whose part numbers mean packs, below) |
| `pack_suppliers` |  |  |  |  | (ids or names of further suppliers whose part numbers mean packs, for one that MitCad's list does not have) |
| `kind` |  |  |  |  |  |
| `bom_structure` |  |  |  |  | `view` as `parts_list` has them |
| `form` |  |  |  |  | (the id of one of the answer's `forms`) and `file_name` (without a type; `order` when empty) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
[
  {
    "query": "order_list",
    "region": "FI",
    "supplier": "wurth"
  },
  {
    "cmd": "set_property",
    "key": "wurth",
    "owner": "C5",
    "set": "Order Articles",
    "value": "0096 6 20"
  },
  {
    "pack_suppliers": [
      "Acme"
    ],
    "packs": [
      {
        "packs": 3,
        "part_number": "R-4",
        "pieces": 25
      }
    ],
    "query": "order_list",
    "supplier": "Acme"
  }
]
```

## Result

`supplier` (`id`, `name`, `parts`: how many of the parts it sells, `numbers_are_packs`; null when no supplier sells any), `region`, `suppliers` (those to choose from, the most parts first), `lines`, `unresolved`, `left_out`, `totals` (`lines`, `pieces`, `unresolved`, `left_out`), `forms` (`id`, `name`, `extension`), with `form` also `files` (`name`, `text`)

## Refusals and errors

- A supplier that sells none of the parts and names none of them, a region that is no code and a form the supplier does not have are refused in words.

## In the reference

```json
[{"query": "order_list", "supplier": "wurth", "region": "FI"},
 {"cmd": "set_property", "owner": "C5", "set": "Order Articles", "key": "wurth", "value": "0096 6 20"},
 {"query": "order_list", "supplier": "Acme", "pack_suppliers": ["Acme"],
  "packs": [{"part_number": "R-4", "packs": 3, "pieces": 25}]}]
```

A supplier that sells none of the parts and names none of them, a region that is no code and a form the supplier does not have are refused in words.

**Rows of several designs.** `parts_list` with `order` (true) adds `order_parts` to each row: the parts it stands for with their quantities in the whole design, their articles and choices, whatever the view and `group_identical`. The library command `order_list` (`library_command`) takes such `rows`, each with its `design` (a name) and `design_path` when they come from several designs, with `supplier`, `shops`, `region`, `packs`, `pack_suppliers`, `form` and `file_name`, and answers as the query; a `choice` then has its `design_path`, and `parts` and `unresolved` their `design`. The Bill of Materials window makes its list this way from the rows it shows.

## Also described in

- [Order lists](../topics/order-lists.md)
