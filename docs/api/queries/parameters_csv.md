# `parameters_csv`

Gives the parameters as a CSV table: all of them, or only those of the kinds asked for, such as the user parameters.

A query of [Parameter commands and queries › Parameters as CSV](../topics/parameter-commands-and-queries.md#parameters-as-csv). Asked as `{"query": "parameters_csv", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `kinds` |  |  |  | no | (optional: a list of `user`, `model`, `reference` and `linked`; only the parameters of these kinds, all when left out) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "kinds": [
    "user"
  ],
  "query": "parameters_csv"
}
```

## Result

`csv`: MitCad's table of the parameters, `parameters`: the number of rows written; with `kinds` also `use_left_out`: how many of the written parameters use, in their expression or limits, a parameter the table leaves out

## In the reference

To take the shared values of one design to another without the parameters of its features, export the user parameters alone:

```json
{"query": "parameters_csv", "kinds": ["user"]}
```

The header, the columns and the rows are those of the whole table, so the import reads the text as any other. A parameter counted in `use_left_out` uses a name the other design may lack (the import then takes its `value`) or have as its own parameter (the import then uses that one).

## Also described in

- [Parameter commands and queries › Parameters as CSV](../topics/parameter-commands-and-queries.md#parameters-as-csv)
