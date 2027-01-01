# `cam_setup_sheet_labels`

Lists the setup sheet's words in English, for translating them into the labels of a setup sheet, without changing the design.

A query of [CAM: setups, operations and machines › CAM setup and operation queries](../topics/cam-setups-operations-and-machines.md#cam-setup-and-operation-queries). Asked as `{"query": "cam_setup_sheet_labels", …}`.

## Fields

none

## Example

```json
{
  "query": "cam_setup_sheet_labels"
}
```

## Result

`{labels}`: the setup sheet's words in English, each a message the application translates as it does the model's, to send back as `cam_setup_sheet`'s `labels` ([setup sheet](../topics/cam-the-setup-sheet.md)); the Sanity Check's words too

## Also described in

- [CAM: the Sanity Check](../topics/cam-the-sanity-check.md)
