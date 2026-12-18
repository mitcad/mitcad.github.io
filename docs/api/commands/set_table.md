# `set_table`

Creates or replaces a table that expressions look values up in (Table.Column, XLOOKUP).

A command of [Tables](../topics/tables.md). Run as `{"cmd": "set_table", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The table's name, by the parameter name rules |
| `table` | object |  |  | yes | Its content |

## Example

```json
{
  "cmd": "set_table",
  "name": "Screws",
  "table": {
    "columns": [
      {
        "name": "Size",
        "unit": "Text"
      },
      {
        "name": "dk",
        "unit": "mm"
      }
    ],
    "rows": [
      [
        "M5",
        8.5
      ],
      [
        "M6",
        10
      ]
    ]
  }
}
```

## Result

changed (the parameters whose values changed), moves.

`changed`: the parameters whose values changed; `moves`: the configuration options it moved ([Configurations and tables](../topics/configurations-and-tables.md)); creates the table or replaces it; one undo step `Edit Table <name>`, none for the same table

## Refusals and errors

- When one of them would fail (a key no longer found, a column of another kind) the command is refused with that parameter and its error, and nothing changes; a column a parameter uses cannot be left out (`column Screws.dk is used by HeadDia`).

## In the reference

A design keeps named tables of data (screw sizes, standard dimensions) that parameter expressions look values up in with `Table.Column` and the lookup functions `XLOOKUP`, `MATCH` and `INDEX` (the design is docs/table-lookups.md):

- **Edits re-evaluate.** `set_table` re-evaluates every parameter that uses the table, and the parameters that depend on them, in one step. When one of them would fail (a key no longer found, a column of another kind) the command is refused with that parameter and its error, and nothing changes; a column a parameter uses cannot be left out (`column Screws.dk is used by HeadDia`). The features then recompute by the usual rule: only those whose parameters changed value, so an edit that changes no used value recomputes nothing.

## Also described in

- [Configurations and tables](../topics/configurations-and-tables.md)
- [Tables](../topics/tables.md)
- [Tables as CSV](../topics/tables-as-csv.md)
