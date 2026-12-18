# `printed_fit_parameters`

Lists the parameters that hold the clearances of printed fits, with their values and the features and fields that use them.

A query of [Printed fit parameters](../topics/printed-fit-parameters.md). Asked as `{"query": "printed_fit_parameters", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "printed_fit_parameters"
}
```

## Result

the table above as an array, one entry per parameter: `name`, `field`, `features`, `value` (millimetres), `unit` and `comment`. It changes nothing in the document

## In the reference

```json
{"query": "printed_fit_parameters"}
```

The panel's `evaluate` query can pass `"printed_fits":true` to evaluate not-yet-created fit names against a temporary parameter copy. Without that opt-in, unknown names remain errors. Definition-based `gear_values`, `pulley_values` and `bearing_values` also understand these prospective defaults; none of these queries changes the document.

## Also described in

- [Printed fit parameters](../topics/printed-fit-parameters.md)
