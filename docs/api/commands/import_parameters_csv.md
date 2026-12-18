# `import_parameters_csv`

Imports parameters from CSV text.

A command of [Parameters as CSV](../topics/parameters-as-csv.md). Run as `{"cmd": "import_parameters_csv", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `csv` | string |  |  | yes | The CSV text: MitCad's table (name,kind,unit,expression,value,comment,favorite,min,max,step,strict; name and expression needed) or the .f3d application's parameter table |

## Example

```json
{
  "cmd": "import_parameters_csv",
  "csv": "name,unit,expression\r\nw,mm,40 mm\r\n"
}
```

## Result

what it did (as the parameters_csv_preview query), moves.

what it did, as the preview; one undo step `Import Parameters`, none when nothing changes

## Also described in

- [Configurations: options, rows and rules › The cascade](../topics/configurations-options-rows-and-rules.md#the-cascade)
